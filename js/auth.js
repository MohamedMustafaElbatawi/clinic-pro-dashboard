/* ======================= AUTH ======================= */
function switchRoleTab(tab){
  const isLogin = tab === 'login';
  document.getElementById('tabLogin').classList.toggle('active', isLogin);
  document.getElementById('tabRegister').classList.toggle('active', !isLogin);
  document.getElementById('loginForm').style.display = isLogin ? 'block' : 'none';
  document.getElementById('registerForm').style.display = isLogin ? 'none' : 'block';
}

function fillDemo(role){
  if(role === 'admin'){
    document.getElementById('loginEmail').value = 'admin@clinic.com';
    document.getElementById('loginPass').value = 'admin123';
  } else {
    document.getElementById('loginEmail').value = 'user@clinic.com';
    document.getElementById('loginPass').value = 'user123';
  }
  switchRoleTab('login');
}

function doLogin(){
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const pass = document.getElementById('loginPass').value;
  if(!email || !pass) return showMsg(t('required'),'err');
  const u = getUsers().find(x => x.email.toLowerCase() === email && x.pass === pass);
  if(!u) return showMsg(t('invalidCred'),'err');
  currentUser = u;
  localStorage.setItem(LS.session, JSON.stringify({id:u.id,name:u.name,role:u.role,email:u.email}));
  enterApp();
}

function doRegister(){
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim().toLowerCase();
  const pass = document.getElementById('regPass').value;
  const phone = document.getElementById('regPhone').value.trim();
  if(!name || !email || !pass || !phone) return showMsg(t('required'),'err');
  const users = getUsers();
  if(users.some(x => x.email.toLowerCase() === email)) return showMsg(t('userExists'),'err');
  const nu = {id:nextId(users), name, nameEn:name, email, pass, role:'user', phone};
  users.push(nu);
  saveUsers(users);
  currentUser = nu;
  localStorage.setItem(LS.session, JSON.stringify({id:nu.id,name:nu.name,role:'user',email:nu.email}));
  showMsg(t('regSuccess'),'ok');
  enterApp();
}

function enterApp(){
  document.getElementById('authScreen').style.display = 'none';
  document.getElementById('authLangToggle').style.display = 'none';
  document.getElementById('app').classList.add('show');
  currentUser = getSession();
  if(!currentUser) currentUser = getUsers()[0];
  document.getElementById('sideName').textContent = currentUser.name;
  document.getElementById('sideRole').textContent = currentUser.role === 'admin' ? t('adminRole') : t('patientRole');
  document.getElementById('sideAvatar').textContent = currentUser.name.charAt(0);
  applyLang();
  render();
}

function logout(){
  localStorage.removeItem(LS.session);
  currentUser = null;
  document.getElementById('app').classList.remove('show');
  document.getElementById('authScreen').style.display = 'flex';
  document.getElementById('authLangToggle').style.display = 'flex';
  showMsg(t('loggedOut'),'ok');
}
