/* ======================= HELPERS ======================= */
function fmtDate(iso){
  const d = new Date(iso + 'T00:00:00');
  if(LANG === 'ar'){
    return d.toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  }
  return d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',year:'numeric'});
}

function shortDate(iso){
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString(LANG === 'ar' ? 'ar-EG' : 'en-US',{day:'numeric',month:'short'});
}

function lname(u){ return u.name || u.nameEn || ''; }

function userById(id){ return getUsers().find(u => u.id === id); }

function doctorById(id){ return getDoctors().find(d => d.id === id); }

function statusChip(s){
  const map = {
    pending:['orange','fa-clock'],
    confirmed:['blue','fa-circle-check'],
    completed:['green','fa-circle-check'],
    cancelled:['red','fa-circle-xmark']
  };
  const [c,i] = map[s] || ['gray','fa-circle'];
  return `<span class="chip ${c}"><i class="fa-solid ${i}"></i> ${t(s)}</span>`;
}

function initials(name){
  const parts = name.trim().split(' ');
  return (parts[0] ? parts[0][0] : '') + (parts[1] ? parts[1][0] : '');
}

function showMsg(text, type){
  const m = document.getElementById('msg');
  m.className = 'msg show ' + (type || '');
  document.getElementById('msgText').textContent = text;
  clearTimeout(showMsg._t);
  showMsg._t = setTimeout(() => m.classList.remove('show'), 2600);
}

function statCard(color, icon, num, label, trend){
  return `<div class="stat-card ${color}">
    <div class="s-top"><div class="s-ic"><i class="fa-solid ${icon}"></i></div></div>
    <div class="s-num">${num}</div>
    <div class="s-label">${label}</div>
    ${trend ? `<span class="s-trend"><i class="fa-solid fa-arrow-up"></i> ${trend} ${t('statToday')}</span>` : ''}
  </div>`;
}

function emptyState(icon, text){
  return `<div class="empty"><i class="${icon}"></i><p>${text}</p></div>`;
}
