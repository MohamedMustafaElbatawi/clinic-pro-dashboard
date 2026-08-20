/* ======================= USER PAGES ======================= */
function renderUser(){
  const page = currentPage;
  if(page === 'dashboard') return renderUserDashboard();
  if(page === 'appointments') return renderAppointments();
  if(page === 'doctors') return renderDoctors();
  if(page === 'profile') return renderProfile();
}

function renderUserDashboard(){
  const myAppts = getAppts()
    .filter(a => a.patientId === currentUser.id)
    .sort((a,b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
  const upcoming = myAppts.filter(a => a.status === 'pending' || a.status === 'confirmed');
  const next = upcoming[0];
  const completed = myAppts.filter(a => a.status === 'completed').length;
  const todayCount = myAppts.filter(a => a.date === todayISO(0)).length;

  return `
  <div class="welcome">
    <h2>${t('hello')}، ${lname(currentUser)} 👋</h2>
    <p>${t('welcomeMsg')}</p>
    <span class="date-chip"><i class="fa-regular fa-calendar"></i> ${fmtDate(todayISO(0))}</span>
  </div>

  <div class="stats-grid">
    ${statCard('blue','fa-calendar-check',upcoming.length,t('appointments'),'')}
    ${statCard('green','fa-circle-check',completed,t('completedCount'),'')}
    ${statCard('orange','fa-calendar-day',todayCount,t('todayAppts'),'')}
  </div>

  <div class="grid-2">
    <div class="card">
      <div class="card-head"><h3>${t('nextAppt')}</h3></div>
      <div class="card-body">
        ${next ? (() => {
          const d = doctorById(next.doctorId);
          return `
            <div style="background:linear-gradient(135deg,var(--primary-light),#fff);border:1.5px solid var(--primary);border-radius:16px;padding:22px">
              <div style="display:flex;align-items:center;gap:14px;margin-bottom:14px">
                <div class="avatar-sm" style="width:48px;height:48px;font-size:18px">${d ? initials(lname(d)) : '?'}</div>
                <div><strong style="font-size:15px">${d ? lname(d) : '—'}</strong><div style="font-size:12px;color:var(--muted)">${d ? (LANG === 'ar' ? d.specialty : d.specialtyEn || d.specialty) : ''}</div></div>
              </div>
              <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px">
                <span class="chip blue"><i class="fa-regular fa-calendar"></i> ${fmtDate(next.date)}</span>
                <span class="chip blue"><i class="fa-regular fa-clock"></i> ${next.time}</span>
                ${statusChip(next.status)}
              </div>
              <p style="font-size:13px;color:var(--muted)">${LANG === 'ar' ? next.reason : next.reasonEn || next.reason}</p>
            </div>`;
        })() : `<div class="empty"><i class="fa-regular fa-calendar-xmark"></i><p>${t('noAppts')}</p>
          <button class="btn btn-primary btn-sm" style="margin-top:12px" onclick="openApptModal()">${t('bookAppt')}</button></div>`}
      </div>
    </div>

    <div class="card">
      <div class="card-head"><h3>${t('myAppts')}</h3><span class="link" onclick="goto('appointments')">${t('viewAll')}</span></div>
      <div style="max-height:340px;overflow-y:auto">
        ${myAppts.length ? myAppts.map(a => {
          const d = doctorById(a.doctorId);
          return `
            <div class="list-row">
              <div class="avatar">${d ? initials(lname(d)) : '?'}</div>
              <div class="info">
                <strong>${d ? lname(d) : '—'} <span style="font-weight:400;color:var(--muted);font-size:12px">· ${shortDate(a.date)} ${a.time}</span></strong>
                <span>${LANG === 'ar' ? a.reason : a.reasonEn || a.reason}</span>
              </div>
              ${statusChip(a.status)}
            </div>`;
        }).join('') : emptyState('fa-regular fa-folder-open', t('noAppts'))}
      </div>
    </div>
  </div>`;
}
