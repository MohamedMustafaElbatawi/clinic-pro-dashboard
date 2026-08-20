/* ======================= NAVIGATION ======================= */
const PAGES = {
  admin:['dashboard','appointments','patients','doctors','payments','profile'],
  user:['dashboard','appointments','doctors','profile']
};
const PAGE_ICONS = {
  dashboard:'fa-gauge-high', appointments:'fa-calendar-check',
  patients:'fa-users', doctors:'fa-user-doctor',
  payments:'fa-receipt', profile:'fa-user'
};
const PAGE_TITLES = {
  dashboard:'dashboard', appointments:'appointments', patients:'patients',
  doctors:'doctors', payments:'payments', profile:'profile'
};

let currentPage = 'dashboard';

function pendingCount(){
  return getAppts().filter(a => a.status === 'pending').length;
}

function buildSidebar(){
  const nav = document.getElementById('sidebarNav');
  const items = PAGES[currentUser.role].map(p => ({
    key:p, icon:PAGE_ICONS[p], label:t(p)
  }));
  nav.innerHTML = items.map(it => `
    <button class="nav-item ${it.key === currentPage ? 'active' : ''}" data-page="${it.key}" onclick="goto('${it.key}')">
      <i class="fa-solid ${it.icon}"></i>
      <span>${it.label}</span>
      ${it.key === 'appointments' && pendingCount() > 0 ? `<span class="nav-badge">${pendingCount()}</span>` : ''}
    </button>`).join('');
}

function goto(page){
  currentPage = page;
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('pageTitle').textContent = t(PAGE_TITLES[page]);
  buildSidebar();
  render();
}

/* ======================= MODALS ======================= */
function openModal(title, body, foot){
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = body;
  document.getElementById('modalFoot').innerHTML = foot || '';
  document.getElementById('modalOverlay').classList.add('show');
}

function closeModal(){
  document.getElementById('modalOverlay').classList.remove('show');
}

document.getElementById('modalOverlay').addEventListener('click', e => {
  if(e.target === document.getElementById('modalOverlay')) closeModal();
});

document.addEventListener('keydown', e => {
  if(e.key === 'Escape') closeModal();
});
