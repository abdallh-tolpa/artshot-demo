/* Art Shot demo — seeded data + localStorage store */
(function () {
  var KEY = "artshot-demo-v1";
  var SESSION = "artshot-demo-session";

  function seed() {
    return {
      services: [
        { id: 1, slug: "photography", icon: "📷", ar: "التصوير", en: "Photography",
          dAr: "تصوير احترافي للمنتجات والفعاليات والبورتريه.", dEn: "Professional product, event and portrait photography.",
          active: true,
          bulletsAr: ["جلسات استوديو ومنتجات", "تغطية فعاليات وفرح", "بورتريه شخصي", "تعديل ألوان وريتوش"],
          bulletsEn: ["Studio and product shoots", "Event and wedding coverage", "Personal portraits", "Color grading and retouch"] },
        { id: 2, slug: "video-editing", icon: "🎬", ar: "المونتاج", en: "Video Editing",
          dAr: "مونتاج فيديوهات وإعلانات وريلز بجودة عالية.", dEn: "High quality editing for videos, ads and reels.",
          active: true,
          bulletsAr: ["ريلز وشورتس", "إعلانات ممولة", "تصحيح ألوان وصوت", "سبتايتل ومؤثرات"],
          bulletsEn: ["Reels and shorts", "Paid ads", "Color and audio correction", "Subtitles and effects"] },
        { id: 3, slug: "marketing", icon: "📈", ar: "التسويق", en: "Marketing",
          dAr: "خطط تسويق رقمي وإدارة حملات إعلانية.", dEn: "Digital marketing plans and ad campaign management.",
          active: true,
          bulletsAr: ["خطة محتوى شهرية", "إدارة حملات ممولة", "تحليل نتائج", "تقارير أداء"],
          bulletsEn: ["Monthly content plan", "Paid campaign management", "Results analysis", "Performance reports"] },
        { id: 4, slug: "graphic-design", icon: "🎨", ar: "الجرافيك ديزاين", en: "Graphic Design",
          dAr: "هويات بصرية وتصميمات سوشيال ميديا ومطبوعات.", dEn: "Brand identity, social media and print design.",
          active: true,
          bulletsAr: ["هوية بصرية كاملة", "تصميمات سوشيال ميديا", "مطبوعات ومنيوهات", "إنفوجرافيك"],
          bulletsEn: ["Full brand identity", "Social media designs", "Print and menus", "Infographics"] },
        { id: 5, slug: "social-media", icon: "📱", ar: "السوشيال ميديا", en: "Social Media",
          dAr: "إدارة حسابات وصناعة محتوى للسوشيال ميديا.", dEn: "Account management and content creation.",
          active: true,
          bulletsAr: ["إدارة صفحة كاملة", "خطة نشر", "رد على الرسائل", "متابعة التفاعل"],
          bulletsEn: ["Full page management", "Publishing calendar", "Message replies", "Engagement follow-up"] },
        { id: 6, slug: "motion-graphics", icon: "🎞️", ar: "الموشن جرافيك", en: "Motion Graphics",
          dAr: "فيديوهات موشن جرافيك وإنيميشن للإعلانات والهوية.", dEn: "Motion graphics and animation for ads and branding.",
          active: true,
          bulletsAr: ["لوجو أنيميشن", "موشن للإعلانات", "إنفوجرافيك متحرك", "انتقالات وشعارات"],
          bulletsEn: ["Logo animation", "Ad motion graphics", "Animated infographics", "Transitions and bumpers"] }
      ],
      users: [
        { id: 1, name: "عبدالله", email: "owner@artshot.demo", pass: "artshot123", role: "owner", active: true },
        { id: 2, name: "سارة", email: "admin@artshot.demo", pass: "artshot123", role: "admin", active: true },
        { id: 3, name: "محمد", email: "staff@artshot.demo", pass: "artshot123", role: "staff", active: true },
        { id: 4, name: "كافيه بوبو", email: "client@artshot.demo", pass: "artshot123", role: "client", active: true },
        { id: 5, name: "ليالي الشام", email: "client2@artshot.demo", pass: "artshot123", role: "client", active: false }
      ],
      orders: [
        { id: 101, client: "كافيه بوبو", service: "graphic-design", amount: 4500, status: "wip", date: "2026-12-27" },
        { id: 102, client: "ليالي الشام", service: "social-media", amount: 6000, status: "wip", date: "2026-12-26" },
        { id: 103, client: "كافيه بوبو", service: "photography", amount: 3500, status: "done", date: "2026-12-21" },
        { id: 104, client: "مطعم الأمين", service: "marketing", amount: 8000, status: "new", date: "2026-12-29" },
        { id: 105, client: "ليالي الشام", service: "video-editing", amount: 2500, status: "done", date: "2026-12-18" },
        { id: 106, client: "عميل جديد", service: "motion-graphics", amount: 5500, status: "new", date: "2026-12-28" }
      ],
      months: [
        { m: "يوليو", mEn: "Jul", n: 3 }, { m: "أغسطس", mEn: "Aug", n: 5 }, { m: "سبتمبر", mEn: "Sep", n: 4 },
        { m: "أكتوبر", mEn: "Oct", n: 7 }, { m: "نوفمبر", mEn: "Nov", n: 6 }, { m: "ديسمبر", mEn: "Dec", n: 9 }
      ],
      log: [
        { at: "2026-12-29T21:40:00", text: { ar: "تم إنشاء طلب جديد — مطعم الأمين", en: "New order created — Al-Amin restaurant" } },
        { at: "2026-12-29T18:05:00", text: { ar: "محمد حدّث حالة طلب كافيه بوبو إلى شغال", en: "Mohamed set Cafe Bebo's order to in progress" } },
        { at: "2026-12-28T12:20:00", text: { ar: "سارة أضافت خدمة الموشن جرافيك", en: "Sara added the motion graphics service" } }
      ]
    };
  }

  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    var d = seed();
    write(d);
    return d;
  }
  function write(d) {
    try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {}
  }
  function nextId(arr) {
    var m = 0;
    for (var i = 0; i < arr.length; i++) if (arr[i].id > m) m = arr[i].id;
    return m + 1;
  }
  function logIt(d, ar, en) {
    d.log.unshift({ at: new Date().toISOString(), text: { ar: ar, en: en } });
    if (d.log.length > 40) d.log.length = 40;
  }

  var Store = {
    get: read,
    save: write,
    reset: function () { var d = seed(); write(d); return d; },
    service: function (slug) {
      var d = read();
      for (var i = 0; i < d.services.length; i++) if (d.services[i].slug === slug) return d.services[i];
      return null;
    },
    addService: function (s) {
      var d = read();
      s.id = nextId(d.services);
      s.active = true;
      d.services.push(s);
      logIt(d, "تمت إضافة خدمة: " + s.ar, "Service added: " + s.en);
      write(d);
      return d;
    },
    updateService: function (id, patch) {
      var d = read(), i;
      for (i = 0; i < d.services.length; i++) if (d.services[i].id === id) {
        for (var k in patch) if (Object.prototype.hasOwnProperty.call(patch, k)) d.services[i][k] = patch[k];
        logIt(d, "تم تعديل خدمة: " + d.services[i].ar, "Service updated: " + d.services[i].en);
        break;
      }
      write(d);
      return d;
    },
    deleteService: function (id) {
      var d = read(), name = "";
      d.services = d.services.filter(function (s) { if (s.id === id) { name = s.ar; return false; } return true; });
      logIt(d, "تم حذف خدمة: " + name, "Service deleted: " + name);
      write(d);
      return d;
    },
    addUser: function (u) {
      var d = read();
      u.id = nextId(d.users);
      u.active = true;
      d.users.push(u);
      logIt(d, "تمت إضافة مستخدم: " + u.name, "User added: " + u.name);
      write(d);
      return d;
    },
    updateUser: function (id, patch) {
      var d = read();
      for (var i = 0; i < d.users.length; i++) if (d.users[i].id === id) {
        for (var k in patch) if (Object.prototype.hasOwnProperty.call(patch, k)) d.users[i][k] = patch[k];
        logIt(d, "تم تعديل مستخدم: " + d.users[i].name, "User updated: " + d.users[i].name);
        break;
      }
      write(d);
      return d;
    },
    deleteUser: function (id) {
      var d = read(), name = "";
      d.users = d.users.filter(function (u) { if (u.id === id) { name = u.name; return false; } return true; });
      logIt(d, "تم حذف مستخدم: " + name, "User deleted: " + name);
      write(d);
      return d;
    },
    setOrderStatus: function (id, status) {
      var d = read();
      for (var i = 0; i < d.orders.length; i++) if (d.orders[i].id === id) {
        d.orders[i].status = status;
        logIt(d, "تحديث حالة الطلب #" + id + " إلى " + status, "Order #" + id + " set to " + status);
        break;
      }
      write(d);
      return d;
    },
    // session
    session: function () {
      try { var s = localStorage.getItem(SESSION); return s ? JSON.parse(s) : null; } catch (e) { return null; }
    },
    login: function (email, pass) {
      var d = read();
      email = (email || "").trim().toLowerCase();
      for (var i = 0; i < d.users.length; i++) {
        var u = d.users[i];
        if (u.email.toLowerCase() === email) {
          if (u.pass !== pass) return { error: "badLogin" };
          if (!u.active) return { error: "disabled" };
          try { localStorage.setItem(SESSION, JSON.stringify({ id: u.id, name: u.name, email: u.email, role: u.role })); } catch (e) {}
          return { user: u };
        }
      }
      return { error: "badLogin" };
    },
    logout: function () { try { localStorage.removeItem(SESSION); } catch (e) {} },
    can: function (role, perm) {
      var P = { owner: ["dashboard", "services", "users", "orders", "log"], admin: ["dashboard", "services", "users", "orders", "log"], staff: ["dashboard", "services", "orders"], client: [] };
      return (P[role] || []).indexOf(perm) !== -1;
    }
  };
  window.Store = Store;
})();
