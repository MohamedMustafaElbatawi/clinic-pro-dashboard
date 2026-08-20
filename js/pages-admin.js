/* ======================= ADMIN PAGES ======================= */
function renderAdmin(){
  const page = currentPage;
  if(page === 'dashboard') return renderAdminDashboard();
  if(page === 'appointments') return renderAppointments();
  if(page === 'patients') return renderPatients();
  if(page === 'doctors') return renderDoctors();
  if(page === 'payments') return renderPayments();
  if(page === 'profile') return renderProfile();
}

function renderAdminDashboard(){
  const appts = getAppts();
  const today = appts.filter(a => a.date === todayISO(0));
  const patients = getUsers().filter(u => u.role === 'user');
  const completed = appts.filter(a => a.status === 'completed');
  const revenue = completed.reduce((s,a) => { const d = doctorById(a.doctorId); return s + (d ? d.fee : 0); }, 0);
  const recent = [...appts].sort((a,b) => b.id - a.id).slice(0,5);

  return `
  <div class="welcome">
    <h2>${t('hello')}، ${lname(currentUser)} 👋</h2>
    <p>${t('welcomeMsg')}</p>
    <span class="date-chip"><i class="fa-regular fa-calendar"></i> ${fmtDate(todayISO(0))}</span>
  </div>

  <div class="stats-grid">
    ${statCard('blue','fa-calendar-check',today.length,t('todayAppts'),t('up'))}
    ${statCard('green','fa-users',patients.length,t('totalPatients'),t('up'))}
    ${statCard('orange','fa-user-doctor',getDoctors().length,t('totalDoctors'),'')}
    ${statCard('red','fa-clock',pendingCount(),t('pendingAppts'),'')}
  </div>

  <div class="grid-2">
    <div class="card">
      <div class="card-head"><h3>${t('recentAppts')}</h3><span class="link" onclick="goto('appointments')">${t('viewAll')}</span></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>${t('patient')}</th><th>${t('doctor')}</th><th>${t('date')}</th><th>${t('status')}</th></tr></thead>
          <tbody>
            ${recent.map(a => {
              const p = userById(a.patientId), d = doctorById(a.doctorId);
              return `<tr>
                <td><span class="avatar-sm">${p ? initials(lname(p)) : '?'}</span>${p ? lname(p) : '—'}</td>
                <td>${d ? lname(d) : '—'}</td>
                <td>${shortDate(a.date)} · ${a.time}</td>
                <td>${statusChip(a.status)}</td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <div class="card-head"><h3>${t('statusStats')}</h3></div>
      <div class="card-body">
        <div style="display:flex;flex-direction:column;gap:16px">
          ${['pending','confirmed','completed','cancelled'].map(s => {
            const c = appts.filter(a => a.status === s).length;
            const pct = appts.length ? Math.round(c / appts.length * 100) : 0;
            const colors = {pending:'#f59e0b', confirmed:'#3b82f6', completed:'#10b981', cancelled:'#ef4444'};
            return `<div>
              <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;margin-bottom:6px">
                <span>${t(s)} (${c})</span><span>${pct}%</span>
              </div>
              <div style="height:8px;background:#f1f5f9;border-radius:999px;overflow:hidden">
                <div style="height:100%;width:${pct}%;background:${colors[s]};border-radius:999px;transition:.5s"></div>
              </div>
            </div>`;
          }).join('')}
        </div>
      </div>
    </div>
  </div>`;
}

/* ---- Appointments (Admin) ---- */
function renderAppointments(){
  const all = [...getAppts()].sort((a,b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
  const isAdmin = currentUser.role === 'admin';
  const filtered = isAdmin ? all : all.filter(a => a.patientId === currentUser.id);

  const cols = {pending:[], confirmed:[], completed:[], cancelled:[]};
  filtered.forEach(a => cols[a.status].push(a));

  return `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;gap:12px;flex-wrap:wrap">
      <div>
        <h3 style="font-size:18px;font-weight:800">${isAdmin ? t('appointments') : t('myAppts')}</h3>
        <p style="color:var(--muted);font-size:13px">${filtered.length} ${t('appointments')}</p>
      </div>
      <button class="btn btn-primary" onclick="openApptModal()"><i class="fa-solid fa-plus"></i> ${t('newAppt')}</button>
    </div>
    <div class="board">
      ${['pending','confirmed','completed','cancelled'].map(s => `
        <div class="board-col ${s}">
          <div class="b-head"><i class="fa-solid ${s === 'pending' ? 'fa-clock' : s === 'confirmed' ? 'fa-circle-check' : s === 'completed' ? 'fa-circle-check' : 'fa-circle-xmark'}"></i> ${t(s)} <span class="count">${cols[s].length}</span></div>
          <div class="b-body">
            ${cols[s].length ? cols[s].map(a => apptCard(a)).join('') : emptyState('fa-regular fa-folder-open', t('noAppts'))}
          </div>
        </div>`).join('')}
    </div>`;
}

function apptCard(a){
  const p = userById(a.patientId), d = doctorById(a.doctorId);
  const admin = currentUser.role === 'admin';
  return `<div class="appt-card">
    <div class="a-top"><span class="a-name">${p ? lname(p) : '—'}</span>${statusChip(a.status)}</div>
    <div style="display:flex;flex-direction:column;gap:4px;margin-top:4px">
      <span class="a-time"><i class="fa-solid fa-user-doctor"></i> ${d ? lname(d) : '—'} · ${d ? d.specialty : ''}</span>
      <span class="a-time"><i class="fa-regular fa-calendar"></i> ${shortDate(a.date)} · ${a.time}</span>
      <span class="a-time"><i class="fa-solid fa-notes-medical"></i> ${LANG === 'ar' ? a.reason : a.reasonEn || a.reason}</span>
    </div>
    ${admin ? `
      <div class="a-actions">
        ${a.status === 'pending' ? `<button class="ok" onclick="setApptStatus(${a.id},'confirmed')">${t('confirm')}</button>` : ''}
        ${a.status === 'confirmed' ? `<button class="done" onclick="setApptStatus(${a.id},'completed')">${t('complete')}</button>` : ''}
        ${a.status === 'pending' || a.status === 'confirmed' ? `<button class="no" onclick="setApptStatus(${a.id},'cancelled')">${t('cancel')}</button>` : ''}
      </div>` :
      (a.status === 'pending' ? `<div class="a-actions"><button class="no" onclick="setApptStatus(${a.id},'cancelled')">${t('cancel')}</button></div>` : '')}
  </div>`;
}

function setApptStatus(id, status){
  const appts = getAppts();
  const a = appts.find(x => x.id === id);
  if(!a || a.status === 'completed') return;
  a.status = status;
  saveAppts(appts);
  const msgs = {confirmed:t('apptConfirmed'), completed:t('apptCompleted'), cancelled:t('apptCancelled')};
  showMsg(msgs[status],'ok');
  render();
}

/* ---- Patients ---- */
function renderPatients(){
  const patients = getUsers().filter(u => u.role === 'user');
  return `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;gap:12px;flex-wrap:wrap">
      <div>
        <h3 style="font-size:18px;font-weight:800">${t('patients')}</h3>
        <p style="color:var(--muted);font-size:13px">${patients.length} ${t('patients')}</p>
      </div>
      <button class="btn btn-primary" onclick="openPatientModal()"><i class="fa-solid fa-user-plus"></i> ${t('newPatient')}</button>
    </div>
    <div class="card">
      <div class="table-wrap">
        <table>
          <thead><tr><th>${t('name')}</th><th>${t('email')}</th><th>${t('phone')}</th><th>${t('appointments')}</th><th>${t('actions')}</th></tr></thead>
          <tbody>
            ${patients.length ? patients.map(p => {
              const c = getAppts().filter(a => a.patientId === p.id).length;
              return `<tr>
                <td><span class="avatar-sm">${initials(lname(p))}</span>${lname(p)}</td>
                <td>${p.email}</td><td>${p.phone || '—'}</td>
                <td><span class="chip blue">${c}</span></td>
                <td>
                  <button class="icon-btn edit" onclick="editPatient(${p.id})"><i class="fa-solid fa-pen"></i></button>
                  <button class="icon-btn del" onclick="deletePatient(${p.id})"><i class="fa-solid fa-trash"></i></button>
                </td>
              </tr>`;
            }).join('') : `<tr><td colspan="5">${emptyState('fa-solid fa-users-slash', t('noPatients'))}</td></tr>`}
          </tbody>
        </table>
      </div>
    </div>`;
}

/* ---- Doctors ---- */
function renderDoctors(){
  const doctors = getDoctors();
  return `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;gap:12px;flex-wrap:wrap">
      <div>
        <h3 style="font-size:18px;font-weight:800">${t('allDoctors')}</h3>
        <p style="color:var(--muted);font-size:13px">${doctors.length} ${t('doctors')}</p>
      </div>
      ${currentUser.role === 'admin' ? `<button class="btn btn-primary" onclick="openDoctorModal()"><i class="fa-solid fa-user-plus"></i> ${t('addDoctor')}</button>` : ''}
    </div>
    <div class="doctor-grid">
      ${doctors.length ? doctors.map(d => `
        <div class="doc-card">
          <span class="${d.status === 'online' ? 'online' : 'status-off'}"></span>
          <div class="avatar">${initials(lname(d))}</div>
          <h4>${lname(d)}</h4>
          <span class="spec">${LANG === 'ar' ? d.specialty : d.specialtyEn || d.specialty}</span>
          <div class="meta"><i class="fa-solid fa-briefcase"></i> ${d.experience} ${LANG === 'ar' ? 'سنة خبرة' : 'years exp.'}</div>
          <div class="meta"><i class="fa-solid fa-money-bill"></i> ${d.fee} ${LANG === 'ar' ? 'ر.س' : 'SAR'}</div>
          ${currentUser.role === 'admin' ? `<div style="display:flex;gap:8px;justify-content:center;margin-top:14px">
            <button class="btn btn-ghost btn-sm" onclick="openDoctorModal(${d.id})"><i class="fa-solid fa-pen"></i> ${t('edit')}</button>
            <button class="btn btn-danger btn-sm" onclick="deleteDoctor(${d.id})"><i class="fa-solid fa-trash"></i></button>
          </div>` : ''}
        </div>`).join('') : emptyState('fa-solid fa-user-doctor', t('noDoctors'))}
    </div>`;
}

/* ---- Payments ---- */
function renderPayments(){
  const completed = getAppts().filter(a => a.status === 'completed');
  const revenue = completed.reduce((s,a) => { const d = doctorById(a.doctorId); return s + (d ? d.fee : 0); }, 0);
  const invoices = completed.map((a,i) => {
    const d = doctorById(a.doctorId), p = userById(a.patientId);
    const methods = ['cash','card','online'];
    return {no:'INV-' + (1000 + i), patient:p ? lname(p) : '—', doctor:d ? lname(d) : '—', date:a.date, amount:d ? d.fee : 0, method:methods[i % 3]};
  });

  return `
    <div class="stats-grid" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">
      ${statCard('green','fa-coins',revenue + ' ' + (LANG === 'ar' ? 'ر.س' : 'SAR'),t('totalRevenue'),'')}
      ${statCard('blue','fa-circle-check',completed.length,t('completedCount'),'')}
    </div>
    <div class="card">
      <div class="table-wrap">
        <table>
          <thead><tr><th>${t('invoiceNo')}</th><th>${t('patient')}</th><th>${t('doctor')}</th><th>${t('date')}</th><th>${t('amount')}</th><th>${t('method')}</th><th>${t('status')}</th></tr></thead>
          <tbody>
            ${invoices.length ? invoices.map(inv => `<tr>
              <td><b>${inv.no}</b></td>
              <td>${inv.patient}</td><td>${inv.doctor}</td>
              <td>${shortDate(inv.date)}</td>
              <td><b>${inv.amount} ${LANG === 'ar' ? 'ر.س' : 'SAR'}</b></td>
              <td><span class="chip purple">${t(inv.method)}</span></td>
              <td><span class="chip green">${t('completed')}</span></td>
            </tr>`).join('') : `<tr><td colspan="7">${emptyState('fa-regular fa-receipt', t('noAppts'))}</td></tr>`}
          </tbody>
        </table>
      </div>
    </div>`;
}

/* ---- Profile ---- */
function renderProfile(){
  const u = currentUser;
  const admin = u.role === 'admin';
  const myAppts = getAppts().filter(a => a.patientId === u.id);
  return `
    <div class="grid-2">
      <div class="profile-card">
        <div class="avatar">${initials(lname(u))}</div>
        <h3>${lname(u)}</h3>
        <span class="role-chip">${admin ? t('adminRole') : t('patientRole')}</span>
        <div style="margin-top:18px;display:flex;gap:10px;justify-content:center">
          <button class="btn btn-outline btn-sm" onclick="openProfileEdit()"><i class="fa-solid fa-pen"></i> ${t('edit')}</button>
        </div>
      </div>
      <div class="profile-info">
        <div class="pi-row"><i class="fa-solid fa-envelope"></i><div><b>${t('email')}</b><span>${u.email}</span></div></div>
        <div class="pi-row"><i class="fa-solid fa-phone"></i><div><b>${t('phone')}</b><span>${u.phone || '—'}</span></div></div>
        <div class="pi-row"><i class="fa-solid fa-id-badge"></i><div><b>${t('role')}</b><span>${admin ? t('adminRole') : t('patientRole')}</span></div></div>
        ${!admin ? `<div class="pi-row"><i class="fa-solid fa-calendar-check"></i><div><b>${t('appointments')}</b><span>${myAppts.length}</span></div></div>` : ''}
      </div>
    </div>`;
}
