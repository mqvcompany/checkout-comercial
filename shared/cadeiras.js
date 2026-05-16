// Hub Check-out Comercial · Outsider School
// Definição oficial das 4 cadeiras comerciais e seus indicadores diários.
// Espelha a estrutura da planilha MQV (mantida idêntica ao Indicadores 2026 - MQV V2).

window.CADEIRAS = [
  {
    id: 'closer',
    label: 'Closer',
    icon: '🎯',
    fields: [
      { id: 'agendamentos',         label: 'Agendamentos',          type: 'number',   icon: '📅' },
      { id: 'comparecimento',       label: 'Comparecimento',        type: 'number',   icon: '✅' },
      { id: 'cancelamentos',        label: 'Cancelamentos',         type: 'number',   icon: '❌' },
      { id: 'reagendamentos',       label: 'Reagendamentos',        type: 'number',   icon: '🔄' },
      { id: 'no_show',              label: 'No Show',               type: 'number',   icon: '⏰' },
      { id: 'vendas',               label: 'Vendas',                type: 'number',   icon: '💰' },
      { id: 'fechamentos_call',     label: 'Fechamentos Call',      type: 'number',   icon: '⚡' },
      { id: 'fechamentos_followup', label: 'Fechamentos Follow-up', type: 'number',   icon: '📲' },
      { id: 'indicacoes',           label: 'Indicações',            type: 'number',   icon: '🤝' },
      { id: 'leads_qualificados',   label: 'Leads Qualificados',    type: 'number',   icon: '⭐' },
      { id: 'reserva',              label: 'Reserva',               type: 'number',   icon: '📌' },
    ]
  },
  {
    id: 'sdr',
    label: 'SDR',
    icon: '📞',
    fields: [
      // Funil Aplicação
      { id: 'leads_aplicacao',         label: 'Leads Aplicação',           type: 'number', icon: '📋', group: 'Aplicação' },
      { id: 'forms_validos_aplicacao', label: 'Forms válidos · Aplicação', type: 'number', icon: '✅', group: 'Aplicação' },
      { id: 'qualificados_aplicacao',  label: 'Qualificados · Aplicação',  type: 'number', icon: '⭐', group: 'Aplicação' },
      { id: 'agendamentos_aplicacao',  label: 'Agendamentos · Aplicação',  type: 'number', icon: '📅', group: 'Aplicação' },
      // Funil Diagnóstico
      { id: 'leads_diagnostico',         label: 'Leads Diagnóstico',           type: 'number', icon: '🩺', group: 'Diagnóstico' },
      { id: 'forms_validos_diagnostico', label: 'Forms válidos · Diagnóstico', type: 'number', icon: '✅', group: 'Diagnóstico' },
      { id: 'qualificados_diagnostico',  label: 'Qualificados · Diagnóstico',  type: 'number', icon: '⭐', group: 'Diagnóstico' },
      // Funil Iscas
      { id: 'leads_iscas',            label: 'Leads Iscas',             type: 'number', icon: '🎣', group: 'Iscas' },
      { id: 'respostas_iscas',        label: 'Respostas · Iscas',       type: 'number', icon: '💬', group: 'Iscas' },
      { id: 'desqualificados_iscas',  label: 'Desqualificados · Iscas', type: 'number', icon: '⛔', group: 'Iscas' },
      { id: 'agendamentos_iscas',     label: 'Agendamentos · Iscas',    type: 'number', icon: '📅', group: 'Iscas' },
      // Funil Produto Entrada
      { id: 'leads_pe',           label: 'Leads Prdt. Entrada',           type: 'number', icon: '🚪', group: 'Produto Entrada' },
      { id: 'desqualificados_pe', label: 'Desqualificados · Prdt. Entrada', type: 'number', icon: '⛔', group: 'Produto Entrada' },
      { id: 'agendamentos_pe',    label: 'Agendamentos · Prdt. Entrada',  type: 'number', icon: '📅', group: 'Produto Entrada' },
      { id: 'followup_pe',        label: 'Follow-up · Prdt. Entrada',     type: 'number', icon: '📲', group: 'Produto Entrada' },
    ]
  },
  {
    id: 'social',
    label: 'Social Seller',
    icon: '💬',
    fields: [
      { id: 'ativacoes',         label: 'Ativações',                type: 'number', icon: '📞' },
      { id: 'mensagens',         label: 'Mensagens enviadas',       type: 'number', icon: '📨' },
      { id: 'conversas',         label: 'Conversas iniciadas',      type: 'number', icon: '💬' },
      { id: 'leads_insta',       label: 'Leads gerados (Insta)',    type: 'number', icon: '📸' },
      { id: 'leads_whats',       label: 'Leads gerados (WhatsApp)', type: 'number', icon: '📱' },
      { id: 'leads_reativados',  label: 'Leads Reativados',         type: 'number', icon: '♻' },
      { id: 'agendamentos',      label: 'Agendamentos',             type: 'number', icon: '📅' },
      { id: 'conteudos',         label: 'Conteúdos publicados',     type: 'number', icon: '📝' },
    ]
  },
  {
    id: 'inside_sales',
    label: 'Inside Sales',
    icon: '☎️',
    fields: [
      { id: 'ativacoes',        label: 'Ativações',             type: 'number',   icon: '📞' },
      { id: 'tentativas',       label: 'Tentativas de contato', type: 'number',   icon: '🔁' },
      { id: 'conversas',        label: 'Conversas iniciadas',   type: 'number',   icon: '💬' },
      { id: 'leads_reativados', label: 'Leads Reativados',      type: 'number',   icon: '♻' },
      { id: 'agendamentos',     label: 'Agendamentos',          type: 'number',   icon: '📅' },
      { id: 'comparecimentos',  label: 'Comparecimentos',       type: 'number',   icon: '✅' },
      { id: 'vendas',           label: 'Vendas',                type: 'number',   icon: '💰' },
      { id: 'valor_vendido',    label: 'Valor Vendido (R$)',    type: 'currency', icon: '💵' },
      { id: 'ticket_medio',     label: 'Ticket Médio (R$)',     type: 'currency', icon: '🎯' },
    ]
  }
];

window.CADEIRAS_BY_ID = Object.fromEntries(window.CADEIRAS.map(c => [c.id, c]));

// Mapeamento de cargo (string como vem em profiles.cargos) → id de cadeira.
// Cobre variações de nomenclatura que o time costuma usar.
window.CARGO_TO_CADEIRA = (function(){
  const norm = s => (s||'').toString().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').trim();
  return function(cargoStr){
    const s = norm(cargoStr);
    if (!s) return null;
    if (s.includes('closer')) return 'closer';
    if (s.includes('sdr') || s.includes('prospec')) return 'sdr';
    if (s.includes('social') && (s.includes('seller') || s.includes('vendedor'))) return 'social';
    if (s.includes('inside')) return 'inside_sales';
    return null;
  };
})();
