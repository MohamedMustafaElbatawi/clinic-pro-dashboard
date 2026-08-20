/* ======================= MODAL FORMS ======================= */

/* --- Appointment modal --- */
function openApptModal(){
  const doctors = getDoctors();
  const isAdmin = currentUser.role === 'admin';
  const users = getUsers().filter(u => u.role === 'user');
  const today = todayISO(0);
  openModal(t('newAppt'), `
    <div class="form-grid">
      ${isAdmin ? `
      <div class="field full"><label>${t('patient')}</label>
        <select id="mPatient">${users.map(u => `<option value="${u.id}">${lname(u)}</option>`).join('')}</select>
      </div>` : ''}
      <div class="field full"><label>${t('doctor')}</label>
        <select id="mDoctor">${doctors.map(d => `<option value="${d.id}">${lname(d)} — ${LANG === 'ar' ? d.specialty : d.specialtyEn || d.specialty} (${d.fee} ${LANG === 'ar' ? 'ر.س' : 'SAR'})</option>`).join('')}</select>
      </div>
      <div class="field"><label>${t('date')}</label><input type="date" id="mDate" min="${today}" value="${today}"></div>
      <div class="field"><label>${t('time')}</label><input type="time" id="mTime" value="10:00"></div>
      <div class="field full"><label>${t('reason')}</label><input type="text" id="mReason" placeholder="${t('reason')}"></div>
    </div>`,
    `<button class="btn btn-ghost" onclick="closeModal()">${t('cancelBtn')}</button>
     <button class="btn btn-primary" onclick="saveAppt()"><i class="fa-solid fa-check"></i> ${t('save')}</button>`);
}

function saveAppt(){
  const uid = currentUser.role === 'admin'
    ? parseInt(document.getElementById('mPatient').value)
    : currentUser.id;
  const did = parseInt(document.getElementById('mDoctor').value);
  const date = document.getElementById('mDate').value;
  const time = document.getElementById('mTime').value;
  const reason = document.getElementById('mReason').value.trim();
  if(!date || !time || !reason) return showMsg(t('required'),'err');
  const appts = getAppts();
  appts.push({id:nextId(appts), patientId:uid, doctorId:did, date, time, reason, reasonEn:reason, status:'pending'});
  saveAppts(appts);
  closeModal();
  showMsg(t('apptBooked'),'ok');
  render();
}

/* --- Patient modal --- */
function openPatientModal(id){
  const users = getUsers();
  const p = id ? users.find(u => u.id === id) : null;
  openModal(p ? t('edit') : t('newPatient'), `
    <div class="form-grid">
      <div class="field"><label>${t('fullName')}</label><input id="pName" value="${p ? p.name : ''}"></div>
      <div class="field"><label>${t('phone')}</label><input id="pPhone" value="${p ? p.phone || '' : ''}"></div>
      <div class="field"><label>${t('email')}</label><input id="pEmail" value="${p ? p.email : ''}" ${p ? 'disabled' : ''}></div>
      <div class="field"><label>${t('password')}</label><input type="password" id="pPass" value="${p ? p.pass : ''}"></div>
    </div>`,
    `<button class="btn btn-ghost" onclick="closeModal()">${t('cancelBtn')}</button>
     <button class="btn btn-primary" onclick="savePatient(${id || 0})"><i class="fa-solid fa-check"></i> ${t('save')}</button>`);
}

function editPatient(id){ openPatientModal(id); }

function savePatient(id){
  const name = document.getElementById('pName').value.trim();
  const phone = document.getElementById('pPhone').value.trim();
  const email = document.getElementById('pEmail').value.trim().toLowerCase();
  const pass = document.getElementById('pPass').value;
  if(!name || !email || !pass) return showMsg(t('required'),'err');
  const users = getUsers();
  if(!id){
    if(users.some(u => u.email.toLowerCase() === email)) return showMsg(t('userExists'),'err');
    users.push({id:nextId(users), name, nameEn:name, email, pass, role:'user', phone});
  } else {
    const u = users.find(x => x.id === id);
    u.name = name; u.nameEn = name; u.phone = phone; u.pass = pass;
  }
  saveUsers(users);
  closeModal();
  showMsg(t('saveSuccess'),'ok');
  render();
}

function deletePatient(id){
  if(!confirm(t('delConfirm'))) return;
  saveUsers(getUsers().filter(u => u.id !== id));
  saveAppts(getAppts().filter(a => a.patientId !== id));
  render();
}

/* --- Doctor modal --- */
function openDoctorModal(id){
  const docs = getDoctors();
  const d = id ? docs.find(x => x.id === id) : null;
  openModal(d ? t('edit') : t('addDoctor'), `
    <div class="form-grid">
      <div class="field full"><label>${t('name')} (${LANG === 'ar' ? 'عربي' : 'Arabic'})</label><input id="dName" value="${d ? d.name : ''}"></div>
      <div class="field full"><label>${t('name')} (English)</label><input id="dNameEn" value="${d ? d.nameEn : ''}"></div>
      <div class="field"><label>${t('specialty')} (${LANG === 'ar' ? 'عربي' : 'Arabic'})</label><input id="dSpec" value="${d ? d.specialty : ''}"></div>
      <div class="field"><label>${t('specialty')} (English)</label><input id="dSpecEn" value="${d ? d.specialtyEn : ''}"></div>
      <div class="field"><label>${t('phone')}</label><input id="dPhone" value="${d ? d.phone : ''}"></div>
      <div class="field"><label>${t('experience')}</label><input type="number" id="dExp" value="${d ? d.experience : 5}"></div>
      <div class="field"><label>${t('fee')} (${LANG === 'ar' ? 'ر.س' : 'SAR'})</label><input type="number" id="dFee" value="${d ? d.fee : 200}"></div>
      <div class="field"><label>${t('status')}</label>
        <select id="dStatus">
          <option value="online" ${d && d.status === 'online' ? 'selected' : ''}>${LANG === 'ar' ? 'متاح' : 'Online'}</option>
          <option value="offline" ${d && d.status === 'offline' ? 'selected' : ''}>${LANG === 'ar' ? 'غير متاح' : 'Offline'}</option>
        </select>
      </div>
    </div>`,
    `<button class="btn btn-ghost" onclick="closeModal()">${t('cancelBtn')}</button>
     <button class="btn btn-primary" onclick="saveDoctor(${id || 0})"><i class="fa-solid fa-check"></i> ${t('save')}</button>`);
}

function saveDoctor(id){
  const name = document.getElementById('dName').value.trim();
  const nameEn = document.getElementById('dNameEn').value.trim();
  const spec = document.getElementById('dSpec').value.trim();
  const specEn = document.getElementById('dSpecEn').value.trim();
  const phone = document.getElementById('dPhone').value.trim();
  const exp = parseInt(document.getElementById('dExp').value) || 0;
  const fee = parseInt(document.getElementById('dFee').value) || 0;
  const status = document.getElementById('dStatus').value;
  if(!name) return showMsg(t('required'),'err');
  const docs = getDoctors();
  if(!id){
    docs.push({id:nextId(docs), name, nameEn:nameEn || name, specialty:spec, specialtyEn:specEn || spec, phone, experience:exp, fee, status});
  } else {
    Object.assign(docs.find(x => x.id === id), {name, nameEn:nameEn || name, specialty:spec, specialtyEn:specEn || spec, phone, experience:exp, fee, status});
  }
  saveDoctors(docs);
  closeModal();
  showMsg(t('saveSuccess'),'ok');
  render();
}

function deleteDoctor(id){
  if(!confirm(t('delConfirm'))) return;
  saveDoctors(getDoctors().filter(d => d.id !== id));
  saveAppts(getAppts().filter(a => a.doctorId !== id));
  render();
}

/* --- Profile edit --- */
function openProfileEdit(){
  const u = currentUser;
  openModal(t('edit'), `
    <div class="form-grid">
      <div class="field full"><label>${t('fullName')}</label><input id="upName" value="${u.name}"></div>
      <div class="field full"><label>${t('phone')}</label><input id="upPhone" value="${u.phone || ''}"></div>
      <div class="field"><label>${t('password')}</label><input type="password" id="upPass" value="${u.pass}"></div>
      <div class="field"><label>${t('email')}</label><input id="upEmail" value="${u.email}" disabled></div>
    </div>`,
    `<button class="btn btn-ghost" onclick="closeModal()">${t('cancelBtn')}</button>
     <button class="btn btn-primary" onclick="saveProfileEdit()"><i class="fa-solid fa-check"></i> ${t('save')}</button>`);
}

function saveProfileEdit(){
  const name = document.getElementById('upName').value.trim();
  const phone = document.getElementById('upPhone').value.trim();
  const pass = document.getElementById('upPass').value;
  if(!name || !pass) return showMsg(t('required'),'err');
  const users = getUsers();
  const u = users.find(x => x.id === currentUser.id);
  u.name = name; u.nameEn = name; u.phone = phone; u.pass = pass;
  saveUsers(users);
  currentUser = u;
  localStorage.setItem(LS.session, JSON.stringify({id:u.id, name:u.name, role:u.role, email:u.email}));
  closeModal();
  showMsg(t('saveSuccess'),'ok');
  applyLang();
}
