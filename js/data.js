/* ======================= DATA & STATE ======================= */
const LS = { users:'cp_users', session:'cp_session', doctors:'cp_doctors', appts:'cp_appts', lang:'cp_lang' };

const seedDoctors = [
  {id:1,name:'د. أحمد خالد',nameEn:'Dr. Ahmed Khalid',specialty:'قلب وأوعية دموية',specialtyEn:'Cardiology',phone:'+966 500 111 222',experience:15,status:'online',fee:250},
  {id:2,name:'د. سارة محمود',nameEn:'Dr. Sara Mahmoud',specialty:'أطفال',specialtyEn:'Pediatrics',phone:'+966 500 333 444',experience:10,status:'online',fee:180},
  {id:3,name:'د. عمر يوسف',nameEn:'Dr. Omar Youssef',specialty:'جلدية',specialtyEn:'Dermatology',phone:'+966 500 555 666',experience:8,status:'offline',fee:200},
  {id:4,name:'د. ليلى إبراهيم',nameEn:'Dr. Laila Ibrahim',specialty:'نساء وتوليد',specialtyEn:'Gynecology',phone:'+966 500 777 888',experience:20,status:'online',fee:300},
  {id:5,name:'د. محمد حسن',nameEn:'Dr. Mohamed Hassan',specialty:'عظام',specialtyEn:'Orthopedics',phone:'+966 500 999 000',experience:12,status:'online',fee:220},
  {id:6,name:'د. نورة سعد',nameEn:'Dr. Noura Saad',specialty:'أسنان',specialtyEn:'Dentistry',phone:'+966 511 222 333',experience:6,status:'offline',fee:150}
];

const seedAppts = [
  {id:1,patientId:2,doctorId:1,date:todayISO(0),time:'09:00',reason:'فحص دوري',reasonEn:'Routine checkup',status:'pending'},
  {id:2,patientId:2,doctorId:2,date:todayISO(-1),time:'10:30',reason:'ألم في الحلق',reasonEn:'Sore throat',status:'confirmed'},
  {id:3,patientId:3,doctorId:4,date:todayISO(1),time:'11:00',reason:'متابعة الحمل',reasonEn:'Pregnancy follow-up',status:'pending'},
  {id:4,patientId:3,doctorId:5,date:todayISO(-2),time:'14:00',reason:'آلام الظهر',reasonEn:'Back pain',status:'completed'},
  {id:5,patientId:4,doctorId:3,date:todayISO(0),time:'12:30',reason:'حساسية جلدية',reasonEn:'Skin allergy',status:'confirmed'},
  {id:6,patientId:4,doctorId:6,date:todayISO(2),time:'15:00',reason:'تنظيف الأسنان',reasonEn:'Teeth cleaning',status:'pending'},
  {id:7,patientId:5,doctorId:1,date:todayISO(-3),time:'09:30',reason:'ضغط الدم',reasonEn:'Blood pressure',status:'cancelled'},
  {id:8,patientId:5,doctorId:2,date:todayISO(1),time:'16:00',reason:'لقاح الطفل',reasonEn:'Child vaccination',status:'confirmed'}
];

function todayISO(offset){
  const d = new Date();
  d.setDate(d.getDate() + (offset || 0));
  return d.toISOString().slice(0,10);
}

function load(){
  if(!localStorage.getItem(LS.users)){
    localStorage.setItem(LS.users, JSON.stringify([
      {id:1,name:'مدير النظام',nameEn:'System Admin',email:'admin@clinic.com',pass:'admin123',role:'admin',phone:'+966 500 000 000'},
      {id:2,name:'أحمد محمد',nameEn:'Ahmed Mohamed',email:'user@clinic.com',pass:'user123',role:'user',phone:'+966 500 100 200'}
    ]));
  }
  if(!localStorage.getItem(LS.doctors)) localStorage.setItem(LS.doctors, JSON.stringify(seedDoctors));
  if(!localStorage.getItem(LS.appts)) localStorage.setItem(LS.appts, JSON.stringify(seedAppts));
  if(!localStorage.getItem(LS.session)){
    localStorage.setItem(LS.session, JSON.stringify({id:1,name:'مدير النظام',role:'admin',email:'admin@clinic.com'}));
  }
}

const getUsers = () => JSON.parse(localStorage.getItem(LS.users)) || [];
const getDoctors = () => JSON.parse(localStorage.getItem(LS.doctors)) || [];
const getAppts = () => JSON.parse(localStorage.getItem(LS.appts)) || [];
const saveUsers = v => localStorage.setItem(LS.users, JSON.stringify(v));
const saveDoctors = v => localStorage.setItem(LS.doctors, JSON.stringify(v));
const saveAppts = v => localStorage.setItem(LS.appts, JSON.stringify(v));
const getSession = () => JSON.parse(localStorage.getItem(LS.session));
const nextId = a => a.length ? a.reduce((m,x)=>Math.max(m,x.id),0) + 1 : 1;

let currentUser = null;
