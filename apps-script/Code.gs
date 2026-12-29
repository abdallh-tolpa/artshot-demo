/**
 * Art Shot — قاعدة بيانات على جوجل شيت
 * Web App: doGet / doPost  →  JSON
 * البيانات كلها في شيت واحد اسمه "Art Shot — قاعدة البيانات" على درايف.
 */

var TABS = {
  services: ['id','slug','icon','ar','en','dAr','dEn','active','bulletsAr','bulletsEn'],
  users:    ['id','name','email','pass','role','active'],
  orders:   ['id','client','service','amount','status','date'],
  months:   ['m','mEn','n'],
  log:      ['at','ar','en']
};

/* ---------------- seed ---------------- */
function seedData_() {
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
      { at: "2026-12-29T21:40:00", ar: "تم إنشاء طلب جديد — مطعم الأمين", en: "New order created — Al-Amin restaurant" },
      { at: "2026-12-29T18:05:00", ar: "محمد حدّث حالة طلب كافيه بوبو إلى شغال", en: "Mohamed set Cafe Bebo's order to in progress" },
      { at: "2026-12-28T12:20:00", ar: "سارة أضافت خدمة الموشن جرافيك", en: "Sara added the motion graphics service" }
    ]
  };
}

/* ---------------- spreadsheet plumbing ---------------- */
function ss_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('SS_ID');
  if (id) {
    try { return SpreadsheetApp.openById(id); } catch (e) { props.deleteProperty('SS_ID'); }
  }
  return createDb_();
}

function createDb_() {
  var ss = SpreadsheetApp.create('Art Shot — قاعدة البيانات');
  var first = ss.getSheets()[0];
  first.setName('services');
  var names = Object.keys(TABS);
  for (var i = 1; i < names.length; i++) ss.insertSheet(names[i]);
  PropertiesService.getScriptProperties().setProperty('SS_ID', ss.getId());
  writeAll_(seedData_());
  return ss;
}

function sheet_(ss, name) {
  var sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(TABS[name]);
    sh.setFrozenRows(1);
  }
  return sh;
}

function readTab_(ss, name) {
  var sh = sheet_(ss, name);
  var values = sh.getDataRange().getValues();
  if (values.length < 2) return [];
  var head = values[0].map(function (h) { return String(h).trim(); });
  var out = [];
  for (var r = 1; r < values.length; r++) {
    var row = values[r], obj = {}, empty = true;
    for (var c = 0; c < head.length; c++) {
      if (!head[c]) continue;
      var v = row[c];
      if (v !== '' && v !== null) empty = false;
      if (Object.prototype.toString.call(v) === '[object Date]') {
        obj[head[c]] = (head[c] === 'date')
          ? Utilities.formatDate(v, Session.getScriptTimeZone(), 'yyyy-MM-dd')
          : v.toISOString();
      }
      else if (typeof v === 'boolean') obj[head[c]] = v;
      else if (head[c] === 'id' || head[c] === 'amount' || head[c] === 'n') obj[head[c]] = (v === '' ? '' : Number(v));
      else if (head[c] === 'active') obj[head[c]] = (v === true || String(v).toLowerCase() === 'true');
      else if (head[c] === 'bulletsAr' || head[c] === 'bulletsEn') {
        try { obj[head[c]] = v ? JSON.parse(v) : []; } catch (e) { obj[head[c]] = v ? String(v).split('|') : []; }
      } else obj[head[c]] = v;
    }
    if (!empty) out.push(obj);
  }
  return out;
}

function readAll_() {
  var ss = ss_();
  var data = {};
  Object.keys(TABS).forEach(function (name) { data[name] = readTab_(ss, name); });
  if (!data.log) data.log = [];
  data.log = data.log.slice(0, 60);
  return data;
}

function writeTab_(ss, name, rows) {
  var sh = sheet_(ss, name);
  var head = TABS[name];
  sh.clearContents();
  var out = [head];
  (rows || []).forEach(function (row) {
    out.push(head.map(function (h) {
      var v = row[h];
      if (v === undefined || v === null) return '';
      if (h === 'bulletsAr' || h === 'bulletsEn') return JSON.stringify(v || []);
      if (typeof v === 'boolean') return v;
      return v;
    }));
  });
  sh.getRange(1, 1, out.length, head.length).setValues(out);
  sh.setFrozenRows(1);
}

function writeAll_(data) {
  var ss = ss_();
  Object.keys(TABS).forEach(function (name) { writeTab_(ss, name, data[name] || []); });
  return ss;
}

/* ---------------- operations ---------------- */
function nextId_(arr) {
  var m = 0;
  (arr || []).forEach(function (x) { if (Number(x.id) > m) m = Number(x.id); });
  return m + 1;
}

function logIt_(d, ar, en) {
  d.log = d.log || [];
  d.log.unshift({ at: new Date().toISOString(), ar: ar, en: en });
  if (d.log.length > 40) d.log.length = 40;
}

function apply_(op, payload) {
  var d = readAll_();
  payload = payload || {};
  var i;

  if (op === 'saveService') {
    var s = payload.service || {};
    if (s.id) {
      for (i = 0; i < d.services.length; i++) {
        if (Number(d.services[i].id) === Number(s.id)) {
          for (var k in s) if (s.hasOwnProperty(k) && k !== 'id') d.services[i][k] = s[k];
          logIt_(d, 'تم تعديل خدمة: ' + d.services[i].ar, 'Service updated: ' + d.services[i].en);
          break;
        }
      }
    } else {
      s.id = nextId_(d.services);
      if (s.active === undefined) s.active = true;
      d.services.push(s);
      logIt_(d, 'تمت إضافة خدمة: ' + s.ar, 'Service added: ' + s.en);
    }
  } else if (op === 'deleteService') {
    var name = '';
    d.services = d.services.filter(function (x) { if (Number(x.id) === Number(payload.id)) { name = x.ar; return false; } return true; });
    logIt_(d, 'تم حذف خدمة: ' + name, 'Service deleted: ' + name);
  } else if (op === 'saveUser') {
    var u = payload.user || {};
    if (u.id) {
      for (i = 0; i < d.users.length; i++) {
        if (Number(d.users[i].id) === Number(u.id)) {
          for (var k2 in u) if (u.hasOwnProperty(k2) && k2 !== 'id') d.users[i][k2] = u[k2];
          logIt_(d, 'تم تعديل مستخدم: ' + d.users[i].name, 'User updated: ' + d.users[i].name);
          break;
        }
      }
    } else {
      u.id = nextId_(d.users);
      if (u.active === undefined) u.active = true;
      d.users.push(u);
      logIt_(d, 'تمت إضافة مستخدم: ' + u.name, 'User added: ' + u.name);
    }
  } else if (op === 'deleteUser') {
    var uname = '';
    d.users = d.users.filter(function (x) { if (Number(x.id) === Number(payload.id)) { uname = x.name; return false; } return true; });
    logIt_(d, 'تم حذف مستخدم: ' + uname, 'User deleted: ' + uname);
  } else if (op === 'setOrderStatus') {
    for (i = 0; i < d.orders.length; i++) {
      if (Number(d.orders[i].id) === Number(payload.id)) {
        d.orders[i].status = payload.status;
        logIt_(d, 'تحديث حالة الطلب #' + payload.id + ' إلى ' + payload.status, 'Order #' + payload.id + ' set to ' + payload.status);
        break;
      }
    }
  } else if (op === 'addLog') {
    logIt_(d, payload.ar || '', payload.en || '');
  } else if (op === 'reset') {
    d = seedData_();
    logIt_(d, 'تم إرجاع البيانات للنسخة الأصلية', 'Data reset to the original seed');
  } else {
    throw new Error('unknown op: ' + op);
  }

  writeAll_(d);
  return d;
}

/* ---------------- web app ---------------- */
function doGet(e) {
  var p = (e && e.parameter) || {};
  var action = p.action || 'state';
  var res;
  try {
    if (action === 'state') res = { ok: true, data: readAll_() };
    else if (action === 'write') res = { ok: true, data: apply_(p.op, JSON.parse(p.data || '{}')) };
    else if (action === 'setup') res = { ok: true, url: ss_().getUrl(), id: ss_().getId() };
    else res = { ok: false, error: 'unknown action' };
  } catch (err) {
    res = { ok: false, error: String((err && err.message) || err) };
  }
  res.v = 2;
  if (p.callback) {
    return ContentService.createTextOutput(p.callback + '(' + JSON.stringify(res) + ')')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(JSON.stringify(res))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var res;
  try {
    var body = {};
    try { body = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (x) {}
    if (body.action === 'write') res = { ok: true, data: apply_(body.op, body.data || {}) };
    else res = { ok: true, data: readAll_() };
  } catch (err) {
    res = { ok: false, error: String((err && err.message) || err) };
  }
  res.v = 2;
  return ContentService.createTextOutput(JSON.stringify(res))
    .setMimeType(ContentService.MimeType.JSON);
}

/* تشغيلها مرة واحدة من المحرر عشان يتعمل الشيت ويفتح التفويض */
function setup() {
  var ss = ss_();
  return ss.getUrl();
}
