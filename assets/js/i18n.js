/* Art Shot demo — bilingual dictionary + language switching */
(function () {
  var DICT = {
    ar: {
      brand: "آرت شوت",
      demoBar: "نسخة تجريبية (ديمو) — البيانات وهمية وبتتحفظ في المتصفح بس، مش سيرفر حقيقي.",
      navHome: "الرئيسية", navServices: "الخدمات", navWhy: "ليه آرت شوت", navContact: "تواصل",
      login: "تسجيل الدخول", dashboard: "لوحة التحكم",
      kicker: "شركة ميديا متكاملة",
      heroTitleA: "نصنع محتوى بصري", heroTitleB: "يبيع",
      heroText: "آرت شوت شركة ميديا متكاملة: تصوير، مونتاج، تسويق، جرافيك ديزاين وإدارة سوشيال ميديا. من الفكرة للنتيجة، بجودة تفرق.",
      ctaServices: "شوف خدماتنا", ctaDemo: "جرّب لوحة التحكم",
      statProjects: "مشروع منفّذ", statClients: "عميل", statServices: "خدمات", statYears: "سنين خبرة",
      servicesTitle: "خدماتنا", servicesText: "ست خدمات بتغطي كل اللي محتاجه البراند عشان يظهر صح.",
      details: "التفاصيل", back: "رجوع", gallery: "معرض الأعمال", includes: "الخدمة بتشمل",
      whyTitle: "ليه آرت شوت؟", whyText: "شغل منظم، مواعيد بتتحترم، ونتيجة تقدر تنشرها من غير ما تراجعها.",
      f1t: "تسليم في الميعاد", f1d: "جدول واضح من أول يوم، ومراجعة قبل التسليم النهائي.",
      f2t: "جودة ثابتة", f2d: "نفس المستوى في كل قطعة، مش شغل حظ.",
      f3t: "أسعار واضحة", f3d: "عرض سعر مكتوب قبل ما نبدأ، من غير مفاجآت.",
      f4t: "متابعة بعد التسليم", f4d: "تعديلات ومتابعة أداء المحتوى بعد النشر.",
      bandTitle: "جاهز تبدأ مشروعك؟", bandText: "كلمنا وقولنا فكرتك، وهنبعتلك عرض سعر وخطة تنفيذ.",
      bandBtn: "تواصل معنا",
      contactTitle: "تواصل", contactText: "أرقامنا على واتساب، وردّنا في نفس اليوم.",
      rights: "جميع الحقوق محفوظة",
      devCredit: "تم التطوير بواسطة شركة آرت شوت للدعاية والإعلان",
      loginTitle: "تسجيل الدخول", loginText: "ده حساب ديمو — الدخول بيفتح لوحة التحكم ببيانات تجريبية.",
      email: "البريد الإلكتروني", password: "كلمة السر", enter: "دخول",
      quickOwner: "دخول سريع كأونر", quickStaff: "دخول كموظف",
      demoHintTitle: "حسابات الديمو",
      badLogin: "البريد أو كلمة السر غلط.", disabled: "الحساب موقوف.",
      logout: "خروج",
      navOverview: "نظرة عامة", navSvc: "الخدمات", navUsers: "المستخدمين", navOrders: "الطلبات", navLog: "سجل النشاط",
      welcome: "أهلاً", today: "النهارده",
      statRevenue: "إيرادات الشهر", statOrders: "طلبات مفتوحة", statUsers: "مستخدمين", statServices: "خدمات",
      chartTitle: "الطلبات آخر 6 شهور", recentTitle: "آخر الطلبات", logTitle: "سجل النشاط",
      svcTitle: "إدارة الخدمات", svcText: "أي تعديل هنا بيظهر على الموقع فورًا.", addSvc: "خدمة جديدة",
      usersTitle: "إدارة المستخدمين", usersText: "تغيير الصلاحية أو إيقاف الحساب.", addUser: "مستخدم جديد",
      ordersTitle: "الطلبات", ordersText: "تحديث حالة الطلب بيتحفظ في المتصفح.",
      logText: "كل إجراء بتعمله بيتسجل هنا.",
      colTitle: "الخدمة", colActive: "مفعّلة", colActions: "إجراءات", colName: "الاسم", colEmail: "البريد", colRole: "الصلاحية", colStatus: "الحالة",
      colClient: "العميل", colService: "الخدمة", colAmount: "المبلغ", colDate: "التاريخ", colOrder: "الطلب",
      edit: "تعديل", del: "حذف", save: "حفظ", cancel: "إلغاء", on: "مفعّل", off: "موقوف", activate: "تفعيل", deactivate: "إيقاف",
      role_owner: "مالك", role_admin: "مدير", role_staff: "موظف", role_client: "عميل",
      st_new: "جديد", st_wip: "شغال", st_done: "مكتمل",
      confirmDelSvc: "متأكد إنك عايز تحذف الخدمة دي؟", confirmDelUser: "متأكد إنك عايز تحذف المستخدم ده؟",
      savedOk: "تم الحفظ", deletedOk: "تم الحذف", resetOk: "تم رجوع البيانات الأصلية",
      resetDemo: "إرجاع بيانات الديمو", forbidden: "الصلاحية دي مش متاحة للحساب اللي داخل بيه.",
      cantSelf: "مينفعش تحذف حسابك انت.", needServer: "البيانات بتتحفظ في جوجل شيت على درايف. النسخة الكاملة (سيرفر + داتابيز) بتضيف دخول حقيقي بباسوردات مشفّرة ورفع صور وإيميلات.",
      newSvcTitle: "خدمة جديدة", editSvcTitle: "تعديل خدمة",
      nameAr: "الاسم بالعربي", nameEn: "الاسم بالإنجليزي", descAr: "الوصف بالعربي", descEn: "الوصف بالإنجليزي", icon: "أيقونة",
      name: "الاسم", role: "الصلاحية", pass: "كلمة السر", add: "إضافة",
      you: "انت"
    },
    en: {
      brand: "Art Shot",
      demoBar: "Demo build — sample data, saved in your browser only. Not a real server.",
      navHome: "Home", navServices: "Services", navWhy: "Why Art Shot", navContact: "Contact",
      login: "Log in", dashboard: "Dashboard",
      kicker: "Full-service media company",
      heroTitleA: "Visual content", heroTitleB: "that sells",
      heroText: "Art Shot is a full-service media company: photography, video editing, marketing, graphic design and social media management. From idea to result, at a quality that shows.",
      ctaServices: "See our services", ctaDemo: "Try the dashboard",
      statProjects: "projects delivered", statClients: "clients", statServices: "services", statYears: "years of work",
      servicesTitle: "Services", servicesText: "Six services covering everything a brand needs to look right.",
      details: "Details", back: "Back", gallery: "Gallery", includes: "What you get",
      whyTitle: "Why Art Shot?", whyText: "Organized work, deadlines that hold, and a result you can publish without checking it first.",
      f1t: "Delivered on time", f1d: "A clear schedule from day one, and a review round before handoff.",
      f2t: "Consistent quality", f2d: "The same level on every piece, not luck.",
      f3t: "Clear pricing", f3d: "A written quote before we start, with no surprises.",
      f4t: "After-delivery follow-up", f4d: "Edits and performance follow-up after publishing.",
      bandTitle: "Ready to start?", bandText: "Tell us the idea and we'll send a quote and an execution plan.",
      bandBtn: "Get in touch",
      contactTitle: "Contact", contactText: "Our numbers are on WhatsApp, and we answer the same day.",
      rights: "All rights reserved",
      devCredit: "Built by Art Shot for advertising and media",
      loginTitle: "Log in", loginText: "This is a demo account — logging in opens the dashboard with sample data.",
      email: "Email", password: "Password", enter: "Log in",
      quickOwner: "Quick login as owner", quickStaff: "Log in as staff",
      demoHintTitle: "Demo accounts",
      badLogin: "Wrong email or password.", disabled: "Account is disabled.",
      logout: "Log out",
      navOverview: "Overview", navSvc: "Services", navUsers: "Users", navOrders: "Orders", navLog: "Activity log",
      welcome: "Welcome", today: "Today",
      statRevenue: "Revenue this month", statOrders: "Open orders", statUsers: "Users", statServices: "Services",
      chartTitle: "Orders, last 6 months", recentTitle: "Recent orders", logTitle: "Activity log",
      svcTitle: "Manage services", svcText: "Any change here shows on the site right away.", addSvc: "New service",
      usersTitle: "Manage users", usersText: "Change a role or disable an account.", addUser: "New user",
      ordersTitle: "Orders", ordersText: "Status changes are saved in your browser.",
      logText: "Every action you take is logged here.",
      colTitle: "Service", colActive: "Active", colActions: "Actions", colName: "Name", colEmail: "Email", colRole: "Role", colStatus: "Status",
      colClient: "Client", colService: "Service", colAmount: "Amount", colDate: "Date", colOrder: "Order",
      edit: "Edit", del: "Delete", save: "Save", cancel: "Cancel", on: "Active", off: "Disabled", activate: "Enable", deactivate: "Disable",
      role_owner: "Owner", role_admin: "Admin", role_staff: "Staff", role_client: "Client",
      st_new: "New", st_wip: "In progress", st_done: "Done",
      confirmDelSvc: "Delete this service?", confirmDelUser: "Delete this user?",
      savedOk: "Saved", deletedOk: "Deleted", resetOk: "Demo data restored",
      resetDemo: "Reset demo data", forbidden: "This account does not have this permission.",
      cantSelf: "You can't delete your own account.", needServer: "Data is saved in a Google Sheet on Drive. The full version (server + database) adds real auth with hashed passwords, image uploads and emails.",
      newSvcTitle: "New service", editSvcTitle: "Edit service",
      nameAr: "Name (Arabic)", nameEn: "Name (English)", descAr: "Description (Arabic)", descEn: "Description (English)", icon: "Icon",
      name: "Name", role: "Role", pass: "Password", add: "Add",
      you: "you"
    }
  };

  var lang = "ar";
  try { lang = localStorage.getItem("artshot-lang") || "ar"; } catch (e) {}

  function t(k) {
    var d = DICT[lang] || DICT.ar;
    return d[k] !== undefined ? d[k] : (DICT.ar[k] !== undefined ? DICT.ar[k] : k);
  }
  function L(obj) { return obj && (obj[lang] !== undefined ? obj[lang] : obj.ar); }

  function apply() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = t(nodes[i].getAttribute("data-i18n"));
    var phs = document.querySelectorAll("[data-i18n-ph]");
    for (var j = 0; j < phs.length; j++) phs[j].setAttribute("placeholder", t(phs[j].getAttribute("data-i18n-ph")));
    var btns = document.querySelectorAll("[data-lang-btn]");
    for (var k = 0; k < btns.length; k++) btns[k].textContent = lang === "ar" ? "English" : "العربية";
    try { localStorage.setItem("artshot-lang", lang); } catch (e) {}
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: lang } }));
  }
  function toggle() {
    lang = lang === "ar" ? "en" : "ar";
    apply();
  }
  window.I18N = { t: t, L: L, apply: apply, toggle: toggle, get lang() { return lang; } };
  window.toggleLang = function () { toggle(); return false; };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
  else apply();
})();
