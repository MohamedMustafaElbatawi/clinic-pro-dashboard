/* ======================= APP ENTRY ======================= */
function render(){
  buildSidebar();
  const content = document.getElementById('content');
  content.innerHTML = currentUser.role === 'admin' ? renderAdmin() : renderUser();
}

/* ======================= INIT ======================= */
load();
applyLang();
if(getSession()){
  enterApp();
}
