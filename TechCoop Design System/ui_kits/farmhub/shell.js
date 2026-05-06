// Renders shared sidebar markup into aside.sidebar.
// data-active attribute picks the active item.
(function(){
  const items = [
    {id:"dashboard", label:"Dashboard", href:"individual-dashboard.html", icon:'<rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/>', children:[
      {id:"individual", label:"Individual", href:"individual-dashboard.html"},
      {id:"bu", label:"BU", href:"#"},
    ]},
    {id:"customer", label:"Customer", href:"customer-details.html", icon:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>', children:[
      {id:"customers", label:"Customers", href:"customer-details.html"},
      {id:"leads", label:"Leads", href:"#"},
    ]},
    {id:"sale-order", label:"Sales Order", href:"sale-order.html", icon:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>'},
    {id:"collections", label:"Collections", href:"collections.html", icon:'<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>'},
    {id:"activity", label:"Activity", href:"#", icon:'<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>'},
    {id:"payment", label:"Payment", href:"#", icon:'<rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/>'},
    {id:"planning", label:"Planning", href:"index.html", icon:'<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>'},
  ];
  const side = document.querySelector("aside.sidebar");
  if (!side) return;
  const active = side.dataset.active || "";
  let html = `<div class="brand"><img src="../../assets/logo.svg" alt=""><div><div class="wm">TECHCOOP</div><div class="sub">Cooperation &amp; Logistic</div></div></div>`;
  for (const it of items) {
    const isActive = active === it.id || (it.children && it.children.some(c => c.id === active));
    html += `<a href="${it.href}" class="nav-item${isActive?' active':''}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${it.icon}</svg>${it.label}</a>`;
    if (it.children && isActive) {
      html += `<div class="nav-group">`;
      for (const c of it.children) {
        html += `<a href="${c.href}" class="nav-item${active===c.id?' active':''}">${c.label}</a>`;
      }
      html += `</div>`;
    }
  }
  html += `<div class="sidebar-foot"><span class="dot"></span><span>v2.14 · Prod</span></div>`;
  side.innerHTML = html;
})();
