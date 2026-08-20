/* ======================= i18n ======================= */
const I18N = {
  ar:{
    appName:'كلينك برو', authSubtitle:'نظام إدارة العيادات المتكامل',
    login:'تسجيل الدخول', register:'حساب جديد', email:'البريد الإلكتروني', password:'كلمة المرور',
    fullName:'الاسم الكامل', phone:'رقم الهاتف', loginBtn:'دخول', createAccount:'إنشاء الحساب',
    demoAccounts:'حسابات تجريبية:', dashboard:'لوحة التحكم', appointments:'المواعيد',
    patients:'المرضى', doctors:'الأطباء', payments:'الفواتير', profile:'الملف الشخصي',
    logout:'تسجيل الخروج', welcome:'مرحباً بعودتك', todayAppts:'مواعيد اليوم',
    totalPatients:'إجمالي المرضى', totalDoctors:'الأطباء', pendingAppts:'مواعيد معلقة',
    newAppt:'موعد جديد', searchPh:'بحث...', statToday:'حتى الآن',
    status:'الحالة', patient:'المريض', doctor:'الطبيب', date:'التاريخ', time:'الوقت', reason:'السبب',
    pending:'معلق', confirmed:'مؤكد', completed:'مكتمل', cancelled:'ملغي',
    actions:'إجراءات', confirm:'تأكيد', complete:'إكمال', cancel:'إلغاء', edit:'تعديل', delete:'حذف',
    add:'إضافة', save:'حفظ', close:'إغلاق', cancelBtn:'إلغاء',
    allDoctors:'جميع الأطباء', specialty:'التخصص', experience:'الخبرة', fee:'الرسوم',
    addDoctor:'إضافة طبيب', patientName:'اسم المريض', patientPhone:'هاتف المريض',
    recentAppts:'أحدث المواعيد', viewAll:'عرض الكل', totalRevenue:'إجمالي الإيرادات',
    completedCount:'مواعيد مكتملة', patientsToday:'مرضى اليوم', nextAppt:'موعدك القادم',
    noAppts:'لا توجد مواعيد', noDoctors:'لا يوجد أطباء', noPatients:'لا يوجد مرضى',
    bookAppt:'حجز موعد', myAppts:'مواعيدي', myInfo:'بياناتي', selectDoctor:'اختر الطبيب',
    selectDate:'اختر التاريخ', selectTime:'اختر الوقت', welcomeMsg:'يسعدنا خدمتك دائماً',
    settings:'الإعدادات', invoiceNo:'رقم الفاتورة', amount:'المبلغ', method:'طريقة الدفع',
    role:'الدور', name:'الاسم', newPatient:'مريض جديد', saveSuccess:'تم الحفظ بنجاح',
    apptBooked:'تم حجز الموعد بنجاح', delConfirm:'هل أنت متأكد من الحذف؟', loggedOut:'تم تسجيل الخروج',
    invalidCred:'بيانات الدخول غير صحيحة', userExists:'البريد مستخدم بالفعل', regSuccess:'تم إنشاء الحساب بنجاح',
    cash:'نقدي', card:'بطاقة', online:'أونلاين',
    apptConfirmed:'تم تأكيد الموعد', apptCompleted:'تم إكمال الموعد', apptCancelled:'تم إلغاء الموعد',
    statusStats:'نظرة عامة', hello:'مرحباً', patientRole:'مريض', adminRole:'مدير النظام',
    clinicName:'عيادة السلام الطبية', required:'جميع الحقول مطلوبة',
    filterDate:'تصفية حسب التاريخ', allDates:'كل التواريخ', today:'اليوم',
    week:'هذا الأسبوع', months:'كل الأشهر', up:'+12%', searchBy:'ابحث بالاسم أو البريد...'
  },
  en:{
    appName:'Clinic Pro', authSubtitle:'Complete Clinic Management System',
    login:'Login', register:'Register', email:'Email', password:'Password',
    fullName:'Full Name', phone:'Phone Number', loginBtn:'Sign In', createAccount:'Create Account',
    demoAccounts:'Demo accounts:', dashboard:'Dashboard', appointments:'Appointments',
    patients:'Patients', doctors:'Doctors', payments:'Invoices', profile:'Profile',
    logout:'Logout', welcome:'Welcome back', todayAppts:"Today's Appointments",
    totalPatients:'Total Patients', totalDoctors:'Doctors', pendingAppts:'Pending Appointments',
    newAppt:'New Appointment', searchPh:'Search...', statToday:'today so far',
    status:'Status', patient:'Patient', doctor:'Doctor', date:'Date', time:'Time', reason:'Reason',
    pending:'Pending', confirmed:'Confirmed', completed:'Completed', cancelled:'Cancelled',
    actions:'Actions', confirm:'Confirm', complete:'Complete', cancel:'Cancel', edit:'Edit', delete:'Delete',
    add:'Add', save:'Save', close:'Close', cancelBtn:'Cancel',
    allDoctors:'All Doctors', specialty:'Specialty', experience:'Experience', fee:'Fee',
    addDoctor:'Add Doctor', patientName:'Patient Name', patientPhone:'Patient Phone',
    recentAppts:'Recent Appointments', viewAll:'View All', totalRevenue:'Total Revenue',
    completedCount:'Completed Appointments', patientsToday:"Today's Patients", nextAppt:'Next Appointment',
    noAppts:'No appointments found', noDoctors:'No doctors found', noPatients:'No patients found',
    bookAppt:'Book Appointment', myAppts:'My Appointments', myInfo:'My Information', selectDoctor:'Select Doctor',
    selectDate:'Select Date', selectTime:'Select Time', welcomeMsg:'We are happy to serve you always',
    settings:'Settings', invoiceNo:'Invoice No.', amount:'Amount', method:'Payment Method',
    role:'Role', name:'Name', newPatient:'New Patient', saveSuccess:'Saved successfully',
    apptBooked:'Appointment booked successfully', delConfirm:'Are you sure you want to delete?', loggedOut:'Logged out successfully',
    invalidCred:'Invalid credentials', userExists:'Email already in use', regSuccess:'Account created successfully',
    cash:'Cash', card:'Card', online:'Online',
    apptConfirmed:'Appointment confirmed', apptCompleted:'Appointment completed', apptCancelled:'Appointment cancelled',
    statusStats:'Overview', hello:'Hello', patientRole:'Patient', adminRole:'Admin',
    clinicName:'Al-Salam Medical Clinic', required:'All fields are required',
    filterDate:'Filter by date', allDates:'All dates', today:'Today',
    week:'This Week', months:'All Months', up:'+12%', searchBy:'Search by name or email...'
  }
};

let LANG = localStorage.getItem(LS.lang) || 'ar';

const t = k => {
  const dict = I18N[LANG] || I18N.ar;
  return dict[k] !== undefined ? dict[k] : k;
};

function applyLang(){
  localStorage.setItem(LS.lang, LANG);
  const dir = LANG === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = LANG;
  document.documentElement.dir = dir;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.getAttribute('data-i18n'));
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    el.placeholder = t(el.getAttribute('data-i18n-ph'));
  });
  document.getElementById('langLabel').textContent = LANG === 'ar' ? 'EN' : 'عربي';
  document.querySelectorAll('#authLangToggle button').forEach(b => {
    b.classList.toggle('active', b.dataset.lang === LANG);
  });
  if (currentUser) render();
}

function setLang(l){ LANG = l; applyLang(); }

function toggleLang(){ LANG = LANG === 'ar' ? 'en' : 'ar'; applyLang(); }
