/* Art Shot demo — dashboard */
(function () {
  var user = null;
  var view = document.getElementById("view");
  var toastEl = document.getElementById("toast");

  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("on");
    setTimeout(function () { toastEl.classList.remove("on"); }, 1800);
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function svcName(slug) {
    var s = Store.service(slug);
    if (!s) return slug;
    return I18N.lang === "ar" ? s.ar : s.en;
  }
  function money(n) { return Number(n).toLocaleString("en-US") + " " + (I18N.lang === "ar" ? "ج.م" : "EGP"); }
  function statusPill(st) {
    var cls = st === "done" ? "ok" : st === "wip" ? "wip" : "new";
    return '<span class="pill ' + cls + '">' + I18N.t("st_" + st) + "</span>";
  }

  /* ---------- overview ---------- */
  function overview() {
    var d = Store.get();
    var open = d.orders.filter(function (o) { return o.status !== "done"; }).length;
    var revenue = d.orders.reduce(function (a, o) { return a + (o.status === "done" ? o.amount : 0); }, 0);
    var maxN = Math.max.apply(null, d.months.map(function (m) { return m.n; }));
    var bars = d.months.map(function (m) {
      var h = Math.round((m.n / maxN) * 100);
      return '<div class="bar" style="height:' + h + '%"><span>' + m.n + "</span></div>";
    }).join("");
    var lbls = d.months.map(function (m) { return "<div>" + (I18N.lang === "ar" ? m.m : m.mEn) + "</div>"; }).join("");
    var recent = d.orders.slice(-5).reverse().map(function (o) {
      return "<tr><td>#" + o.id + "</td><td>" + esc(o.client) + "</td><td>" + svcName(o.service) + "</td><td>" + money(o.amount) + "</td><td>" + statusPill(o.status) + "</td></tr>";
    }).join("");
    var log = d.log.slice(0, 6).map(function (l) {
      return "<li><time>" + new Date(l.at).toLocaleString(I18N.lang === "ar" ? "ar-EG" : "en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }) + "</time><span>" + esc(I18N.L(l.text)) + "</span></li>";
    }).join("");
    view.innerHTML =
      '<div class="stats">' +
      '<div class="stat a"><div class="n">' + d.services.filter(function (s) { return s.active; }).length + '</div><div class="l">' + I18N.t("statServices") + "</div></div>" +
      '<div class="stat b"><div class="n">' + d.users.length + '</div><div class="l">' + I18N.t("statUsers") + "</div></div>" +
      '<div class="stat c"><div class="n">' + open + '</div><div class="l">' + I18N.t("statOrders") + "</div></div>" +
      '<div class="stat d"><div class="n">' + money(revenue) + '</div><div class="l">' + I18N.t("statRevenue") + "</div></div>" +
      "</div>" +
      '<div class="panel"><h2>' + I18N.t("chartTitle") + '</h2><div class="bars">' + bars + '</div><div class="bar-lbls">' + lbls + "</div></div>" +
      '<div class="panel"><h2>' + I18N.t("recentTitle") + '</h2><div class="table-scroll"><table><thead><tr><th>' + I18N.t("colOrder") + "</th><th>" + I18N.t("colClient") + "</th><th>" + I18N.t("colService") + "</th><th>" + I18N.t("colAmount") + "</th><th>" + I18N.t("colStatus") + "</th></tr></thead><tbody>" + recent + "</tbody></table></div></div>" +
      '<div class="panel"><h2>' + I18N.t("logTitle") + '</h2><ul class="log">' + log + "</ul></div>";
  }

  /* ---------- services ---------- */
  function services() {
    var d = Store.get();
    var rows = d.services.map(function (s) {
      var name = I18N.lang === "ar" ? s.ar : s.en;
      var desc = I18N.lang === "ar" ? s.dAr : s.dEn;
      return "<tr><td>" + s.icon + " <b>" + esc(name) + "</b><div class=\"small muted\">" + esc(desc) + "</div></td>" +
        '<td><span class="pill ' + (s.active ? "ok" : "off") + '">' + I18N.t(s.active ? "on" : "off") + "</span></td>" +
        '<td><div class="row-actions">' +
        '<button class="btn ghost sm" data-act="toggle-svc" data-id="' + s.id + '">' + I18N.t(s.active ? "deactivate" : "activate") + "</button>" +
        '<button class="btn ghost sm" data-act="edit-svc" data-id="' + s.id + '">' + I18N.t("edit") + "</button>" +
        '<button class="btn danger sm" data-act="del-svc" data-id="' + s.id + '">' + I18N.t("del") + "</button>" +
        "</div></td></tr>";
    }).join("");
    view.innerHTML =
      '<div class="panel"><div class="top"><div><h2 style="margin:0">' + I18N.t("svcTitle") + '</h2><div class="small muted">' + I18N.t("svcText") + "</div></div>" +
      '<div class="sp"><button class="btn sm" data-act="new-svc">+ ' + I18N.t("addSvc") + "</button></div></div>" +
      '<div class="table-scroll"><table><thead><tr><th>' + I18N.t("colTitle") + "</th><th>" + I18N.t("colActive") + "</th><th>" + I18N.t("colActions") + "</th></tr></thead><tbody>" + rows + "</tbody></table></div></div>";
  }

  /* ---------- users ---------- */
  function users() {
    var d = Store.get();
    var rows = d.users.map(function (u) {
      var isMe = user && u.id === user.id;
      var locked = isMe || (user.role !== "owner" && (u.role === "owner" || u.role === "admin"));
      var roles = ["owner", "admin", "staff", "client"].filter(function (r) {
        return user.role === "owner" || (r !== "owner" && r !== "admin");
      });
      var roleCell = locked
        ? "<span>" + I18N.t("role_" + u.role) + (isMe ? ' <span class="small muted">(' + I18N.t("you") + ")</span>" : "") + "</span>"
        : '<select data-act="role" data-id="' + u.id + '" style="min-width:120px">' + roles.map(function (r) {
            return '<option value="' + r + '"' + (r === u.role ? " selected" : "") + ">" + I18N.t("role_" + r) + "</option>";
          }).join("") + "</select>";
      return "<tr><td><b>" + esc(u.name) + "</b></td><td class=\"small muted\">" + esc(u.email) + "</td><td>" + roleCell + "</td>" +
        '<td><span class="pill ' + (u.active ? "ok" : "off") + '">' + I18N.t(u.active ? "on" : "off") + "</span></td>" +
        '<td><div class="row-actions">' +
        (locked ? "" : '<button class="btn ghost sm" data-act="toggle-user" data-id="' + u.id + '">' + I18N.t(u.active ? "deactivate" : "activate") + "</button>" +
          '<button class="btn danger sm" data-act="del-user" data-id="' + u.id + '">' + I18N.t("del") + "</button>") +
        "</div></td></tr>";
    }).join("");
    view.innerHTML =
      '<div class="panel"><div class="top"><div><h2 style="margin:0">' + I18N.t("usersTitle") + '</h2><div class="small muted">' + I18N.t("usersText") + "</div></div>" +
      '<div class="sp"><button class="btn sm" data-act="new-user">+ ' + I18N.t("addUser") + "</button></div></div>" +
      '<div class="table-scroll"><table><thead><tr><th>' + I18N.t("colName") + "</th><th>" + I18N.t("colEmail") + "</th><th>" + I18N.t("colRole") + "</th><th>" + I18N.t("colStatus") + "</th><th></th></tr></thead><tbody>" + rows + "</tbody></table></div></div>";
  }

  /* ---------- orders ---------- */
  function orders() {
    var d = Store.get();
    var rows = d.orders.slice().reverse().map(function (o) {
      var opts = ["new", "wip", "done"].map(function (s) {
        return '<option value="' + s + '"' + (s === o.status ? " selected" : "") + ">" + I18N.t("st_" + s) + "</option>";
      }).join("");
      return "<tr><td>#" + o.id + "</td><td>" + esc(o.client) + "</td><td>" + svcName(o.service) + "</td><td>" + money(o.amount) + "</td><td class=\"small muted\">" + o.date + "</td>" +
        '<td><select data-act="order" data-id="' + o.id + '" style="min-width:130px">' + opts + "</select></td></tr>";
    }).join("");
    view.innerHTML =
      '<div class="panel"><h2>' + I18N.t("ordersTitle") + '</h2><div class="small muted" style="margin-bottom:12px">' + I18N.t("ordersText") + "</div>" +
      '<div class="table-scroll"><table><thead><tr><th>' + I18N.t("colOrder") + "</th><th>" + I18N.t("colClient") + "</th><th>" + I18N.t("colService") + "</th><th>" + I18N.t("colAmount") + "</th><th>" + I18N.t("colDate") + "</th><th>" + I18N.t("colStatus") + "</th></tr></thead><tbody>" + rows + "</tbody></table></div></div>";
  }

  /* ---------- log ---------- */
  function logView() {
    var d = Store.get();
    var items = d.log.map(function (l) {
      return "<li><time>" + new Date(l.at).toLocaleString(I18N.lang === "ar" ? "ar-EG" : "en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }) + "</time><span>" + esc(I18N.L(l.text)) + "</span></li>";
    }).join("");
    view.innerHTML = '<div class="panel"><h2>' + I18N.t("logTitle") + '</h2><div class="small muted" style="margin-bottom:8px">' + I18N.t("logText") + '</div><ul class="log">' + items + "</ul></div>";
  }

  /* ---------- modal ---------- */
  function openSvcModal(s) {
    var isNew = !s;
    s = s || { ar: "", en: "", dAr: "", dEn: "", slug: "", icon: "★" };
    var m = document.getElementById("modal");
    m.innerHTML = '<div class="box"><h2 style="margin-top:0">' + I18N.t(isNew ? "newSvcTitle" : "editSvcTitle") + "</h2>" +
      '<label>' + I18N.t("nameAr") + '</label><input id="f_ar" value="' + esc(s.ar) + '">' +
      '<label>' + I18N.t("nameEn") + '</label><input id="f_en" value="' + esc(s.en) + '">' +
      '<label>' + I18N.t("descAr") + '</label><input id="f_dar" value="' + esc(s.dAr) + '">' +
      '<label>' + I18N.t("descEn") + '</label><input id="f_den" value="' + esc(s.dEn) + '">' +
      '<label>' + I18N.t("icon") + '</label><input id="f_icon" value="' + esc(s.icon) + '">' +
      '<div class="row-actions" style="margin-top:18px"><button class="btn" id="m_save">' + I18N.t("save") + "</button>" +
      '<button class="btn ghost" id="m_cancel">' + I18N.t("cancel") + "</button></div></div>";
    m.classList.add("on");
    document.getElementById("m_cancel").onclick = function () { m.classList.remove("on"); };
    document.getElementById("m_save").onclick = function () {
      var patch = {
        ar: document.getElementById("f_ar").value.trim() || s.ar,
        en: document.getElementById("f_en").value.trim() || s.en,
        dAr: document.getElementById("f_dar").value.trim(),
        dEn: document.getElementById("f_den").value.trim(),
        icon: document.getElementById("f_icon").value.trim() || "★"
      };
      if (isNew) {
        patch.slug = (patch.en || "service").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "service";
        patch.bulletsAr = []; patch.bulletsEn = [];
        Store.addService(patch);
      } else {
        Store.updateService(s.id, patch);
      }
      m.classList.remove("on");
      toast(I18N.t("savedOk"));
      render();
    };
  }
  function openUserModal() {
    var m = document.getElementById("modal");
    var roles = ["owner", "admin", "staff", "client"].filter(function (r) { return user.role === "owner" || (r !== "owner" && r !== "admin"); });
    m.innerHTML = '<div class="box"><h2 style="margin-top:0">' + I18N.t("addUser") + "</h2>" +
      '<label>' + I18N.t("name") + '</label><input id="u_name">' +
      '<label>' + I18N.t("email") + '</label><input id="u_email" type="email">' +
      '<label>' + I18N.t("pass") + '</label><input id="u_pass" type="password" placeholder="8+">' +
      '<label>' + I18N.t("role") + '</label><select id="u_role">' + roles.map(function (r) { return '<option value="' + r + '"' + (r === "staff" ? " selected" : "") + ">" + I18N.t("role_" + r) + "</option>"; }).join("") + "</select>" +
      '<div class="row-actions" style="margin-top:18px"><button class="btn" id="m_save">' + I18N.t("add") + "</button>" +
      '<button class="btn ghost" id="m_cancel">' + I18N.t("cancel") + "</button></div></div>";
    m.classList.add("on");
    document.getElementById("m_cancel").onclick = function () { m.classList.remove("on"); };
    document.getElementById("m_save").onclick = function () {
      var name = document.getElementById("u_name").value.trim();
      var email = document.getElementById("u_email").value.trim();
      var pass = document.getElementById("u_pass").value || "artshot123";
      if (!name || !email) { toast(I18N.t("badLogin")); return; }
      Store.addUser({ name: name, email: email, pass: pass, role: document.getElementById("u_role").value });
      m.classList.remove("on");
      toast(I18N.t("savedOk"));
      render();
    };
  }

  /* ---------- router ---------- */
  var SECTIONS = {
    overview: { perm: "dashboard", fn: overview },
    services: { perm: "services", fn: services },
    users: { perm: "users", fn: users },
    orders: { perm: "orders", fn: orders },
    log: { perm: "log", fn: logView }
  };
  function currentHash() {
    var h = (location.hash || "#overview").replace("#", "");
    return SECTIONS[h] ? h : "overview";
  }
  function renderNav() {
    var nav = document.getElementById("dashNav");
    if (!nav) return;
    nav.innerHTML = Object.keys(SECTIONS).filter(function (k) {
      return Store.can(user.role, SECTIONS[k].perm);
    }).map(function (k) {
      var label = { overview: "navOverview", services: "navSvc", users: "navUsers", orders: "navOrders", log: "navLog" }[k];
      return '<a href="#' + k + '" class="' + (currentHash() === k ? "on" : "") + '">' + I18N.t(label) + "</a>";
    }).join("");
  }
  function render() {
    if (!user) return;
    var h = currentHash();
    var sec = SECTIONS[h];
    renderNav();
    var title = document.getElementById("dashTitle");
    if (title) title.textContent = { overview: "navOverview", services: "navSvc", users: "navUsers", orders: "navOrders", log: "navLog" }[h] ? I18N.t({ overview: "navOverview", services: "navSvc", users: "navUsers", orders: "navOrders", log: "navLog" }[h]) : "";
    if (!Store.can(user.role, sec.perm)) {
      view.innerHTML = '<div class="alert err">' + I18N.t("forbidden") + "</div>";
      return;
    }
    sec.fn();
    var who = document.getElementById("whoName");
    if (who) who.textContent = user.name + " · " + I18N.t("role_" + user.role);
  }

  /* ---------- events ---------- */
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("[data-act]") : null;
    if (!t) return;
    var act = t.getAttribute("data-act");
    var id = Number(t.getAttribute("data-id"));
    var d;
    if (act === "toggle-svc") {
      d = Store.get();
      var s = d.services.filter(function (x) { return x.id === id; })[0];
      Store.updateService(id, { active: !s.active });
      toast(I18N.t("savedOk")); render();
    } else if (act === "edit-svc") {
      openSvcModal(Store.get().services.filter(function (x) { return x.id === id; })[0]);
    } else if (act === "del-svc") {
      if (confirm(I18N.t("confirmDelSvc"))) { Store.deleteService(id); toast(I18N.t("deletedOk")); render(); }
    } else if (act === "new-svc") {
      openSvcModal(null);
    } else if (act === "toggle-user") {
      d = Store.get();
      var u = d.users.filter(function (x) { return x.id === id; })[0];
      Store.updateUser(id, { active: !u.active });
      toast(I18N.t("savedOk")); render();
    } else if (act === "del-user") {
      if (id === user.id) { toast(I18N.t("cantSelf")); return; }
      if (confirm(I18N.t("confirmDelUser"))) { Store.deleteUser(id); toast(I18N.t("deletedOk")); render(); }
    } else if (act === "new-user") {
      openUserModal();
    } else if (act === "reset") {
      Store.reset(); toast(I18N.t("resetOk")); render();
    } else if (act === "logout") {
      Store.logout(); location.href = "index.html";
    }
  });
  document.addEventListener("change", function (e) {
    var t = e.target;
    if (!t.getAttribute) return;
    var act = t.getAttribute("data-act");
    var id = Number(t.getAttribute("data-id"));
    if (act === "role") { Store.updateUser(id, { role: t.value }); toast(I18N.t("savedOk")); render(); }
    if (act === "order") { Store.setOrderStatus(id, t.value); toast(I18N.t("savedOk")); render(); }
  });
  window.addEventListener("hashchange", render);
  document.addEventListener("artshot-sync", function () { if (user) render(); });
  document.addEventListener("langchange", render);

  document.addEventListener("DOMContentLoaded", function () {
    user = Store.session();
    if (!user) { location.replace("login.html"); return; }
    var out = document.getElementById("logoutBtn");
    if (out) out.onclick = function () { Store.logout(); location.href = "index.html"; };
    var lg = document.getElementById("langBtn");
    if (lg) lg.onclick = function () { I18N.toggle(); };
    render();
    Store.init(function () { render(); });
  });
})();
