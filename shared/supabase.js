// Hub Check-out Comercial · cliente Supabase compartilhado
// Reusa o projeto Outsider Insights (znlcnsdzsrgbtjouhews). anon key é pública por design.

window.SUPA_URL = 'https://znlcnsdzsrgbtjouhews.supabase.co';
window.SUPA_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpubGNuc2R6c3JnYnRqb3VoZXdzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc4OTg5NTMsImV4cCI6MjA5MzQ3NDk1M30.lPjyzegyJXxzaZK_S0WjMwKBvRYHbll59kbAQB_1yYw';

if (window.supabase) {
  window.supa = window.supabase.createClient(window.SUPA_URL, window.SUPA_ANON_KEY, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storage: window.localStorage }
  });
}

// ───────────────────────────────────────────────────────────────────────────
// Auth helpers
// ───────────────────────────────────────────────────────────────────────────
window.Auth = {
  async currentUser() {
    const { data: { user } } = await window.supa.auth.getUser();
    return user || null;
  },

  async profile() {
    const user = await this.currentUser();
    if (!user) return null;
    const { data } = await window.supa
      .from('profiles')
      .select('id, full_name, email, role, cargos, teams')
      .eq('id', user.id)
      .maybeSingle();
    return data ? Object.assign({ id: user.id, email: user.email }, data) : { id: user.id, email: user.email, full_name: user.email, role: null, cargos: [], teams: [] };
  },

  async signIn(email, password) {
    const { data, error } = await window.supa.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  },

  async signOut() {
    await window.supa.auth.signOut();
  },

  isAdmin(profile) {
    if (!profile) return false;
    return profile.role === 'adm' || profile.role === 'admin' || profile.role === 'gestor';
  },

  // Resolve quais cadeiras comerciais o usuário ocupa (1 ou mais).
  cadeirasDoUsuario(profile) {
    if (!profile) return [];
    const cargos = Array.isArray(profile.cargos) ? profile.cargos : (profile.cargo ? [profile.cargo] : []);
    const ids = new Set();
    cargos.forEach(c => {
      const id = window.CARGO_TO_CADEIRA(c);
      if (id) ids.add(id);
    });
    return Array.from(ids);
  }
};

// ───────────────────────────────────────────────────────────────────────────
// Data Access
// ───────────────────────────────────────────────────────────────────────────
window.Checkout = {
  // Salva o dia inteiro como upsert (cargo, data, indicador_id).
  // values = { indicador_id: numero, ... } com TODOS os campos da cadeira (mesmo 0).
  async salvarDia({ user, cargo, data, values, observacao }) {
    const cadeira = window.CADEIRAS_BY_ID[cargo];
    if (!cadeira) throw new Error('Cadeira inválida: ' + cargo);

    const rows = cadeira.fields.map(f => ({
      user_id: user.id,
      user_name: user.full_name || user.email,
      user_email: user.email,
      cargo,
      indicador_id: f.id,
      indicador_label: f.label,
      indicador_group: f.group || null,
      valor: Number(values[f.id] || 0),
      data
    }));

    const { error } = await window.supa
      .from('checkout_comercial_lancamentos')
      .upsert(rows, { onConflict: 'user_id,data,cargo,indicador_id' });
    if (error) throw error;

    if (typeof observacao === 'string') {
      if (observacao.trim()) {
        const { error: e2 } = await window.supa
          .from('checkout_comercial_observacoes')
          .upsert({ user_id: user.id, user_name: user.full_name || user.email, cargo, data, texto: observacao.trim() }, { onConflict: 'user_id,cargo,data' });
        if (e2) throw e2;
      } else {
        // limpa observação se vazia
        await window.supa.from('checkout_comercial_observacoes')
          .delete().eq('user_id', user.id).eq('cargo', cargo).eq('data', data);
      }
    }
    return rows.length;
  },

  async lerDia({ userId, cargo, data }) {
    const { data: rows, error } = await window.supa
      .from('checkout_comercial_lancamentos')
      .select('indicador_id, valor')
      .eq('user_id', userId).eq('cargo', cargo).eq('data', data);
    if (error) throw error;
    const map = {};
    (rows || []).forEach(r => { map[r.indicador_id] = Number(r.valor); });

    const { data: obs } = await window.supa
      .from('checkout_comercial_observacoes')
      .select('texto').eq('user_id', userId).eq('cargo', cargo).eq('data', data).maybeSingle();

    return { values: map, observacao: obs?.texto || '' };
  },

  async historicoUsuario({ userId, cargo, dataInicio, dataFim }) {
    const { data: rows, error } = await window.supa
      .from('checkout_comercial_lancamentos')
      .select('data, indicador_id, indicador_label, valor')
      .eq('user_id', userId).eq('cargo', cargo)
      .gte('data', dataInicio).lte('data', dataFim)
      .order('data', { ascending: false });
    if (error) throw error;
    return rows || [];
  },

  async todosLancamentos({ cargo, dataInicio, dataFim }) {
    let q = window.supa
      .from('checkout_comercial_lancamentos')
      .select('user_id, user_name, user_email, cargo, indicador_id, indicador_label, indicador_group, valor, data')
      .gte('data', dataInicio).lte('data', dataFim);
    if (cargo) q = q.eq('cargo', cargo);
    const { data, error } = await q;
    if (error) throw error;
    return data || [];
  },

  async metas({ cargo }) {
    let q = window.supa.from('checkout_comercial_metas').select('*').order('vigencia_inicio', { ascending: false });
    if (cargo) q = q.eq('cargo', cargo);
    const { data, error } = await q;
    if (error) throw error;
    return data || [];
  },

  async salvarMeta(meta) {
    const { error } = await window.supa.from('checkout_comercial_metas').upsert(meta).select();
    if (error) throw error;
  }
};

// ───────────────────────────────────────────────────────────────────────────
// Utilitários
// ───────────────────────────────────────────────────────────────────────────
window.fmt = {
  hoje() {
    const d = new Date();
    return d.toISOString().slice(0, 10);
  },
  diasAtras(n) {
    const d = new Date();
    d.setDate(d.getDate() - n);
    return d.toISOString().slice(0, 10);
  },
  inicioMes() {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1).toISOString().slice(0, 10);
  },
  fimMes() {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth() + 1, 0).toISOString().slice(0, 10);
  },
  inicioSemana() {
    const d = new Date();
    const dow = (d.getDay() + 6) % 7; // segunda = 0
    d.setDate(d.getDate() - dow);
    return d.toISOString().slice(0, 10);
  },
  brData(s) {
    if (!s) return '';
    const [y, m, d] = s.split('-');
    return `${d}/${m}/${y}`;
  },
  brNumero(n, casas = 0) {
    return Number(n || 0).toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
  },
  brMoeda(n) {
    return 'R$ ' + Number(n || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
};
