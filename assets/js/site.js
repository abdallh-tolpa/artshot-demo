/* Art Shot demo — public site */
(function () {
  function img(slug, n) { return "assets/img/" + slug + "-" + n + ".svg"; }

  function renderServices() {
    var grid = document.getElementById("svcGrid");
    if (!grid) return;
    var d = Store.get();
    var items = d.services.filter(function (s) { return s.active; });
    grid.innerHTML = items.map(function (s) {
      var title = I18N.lang === "ar" ? s.ar : s.en;
      var desc = I18N.lang === "ar" ? s.dAr : s.dEn;
      return '<a class="card svc" href="services.html?s=' + s.slug + '">' +
        '<div class="thumb"><img src="' + img(s.slug, 1) + '" alt="' + title + '" loading="lazy"></div>' +
        '<div class="body"><h3><span>' + s.icon + "</span>" + title + "</h3><p>" + desc + "</p>" +
        '<div class="go">' + I18N.t("details") + " ←</div></div></a>";
    }).join("");
  }

  function renderDetail() {
    var host = document.getElementById("svcDetail");
    if (!host) return;
    var slug = new URLSearchParams(location.search).get("s") || "photography";
    var s = Store.service(slug);
    if (!s) {
      host.innerHTML = '<p class="muted">' + I18N.t("details") + " — 404</p>";
      return;
    }
    var title = I18N.lang === "ar" ? s.ar : s.en;
    var desc = I18N.lang === "ar" ? s.dAr : s.dEn;
    var bullets = (I18N.lang === "ar" ? s.bulletsAr : s.bulletsEn) || [];
    document.title = title + " — Art Shot";
    host.innerHTML =
      '<div class="detail-head"><h1>' + s.icon + " " + title + "</h1><p class=\"muted\">" + desc + "</p></div>" +
      '<div class="panel"><h2>' + I18N.t("includes") + "</h2><ul class=\"bullets\">" +
      bullets.map(function (b) { return "<li>" + b + "</li>"; }).join("") + "</ul></div>" +
      '<h2 class="sec-head">' + I18N.t("gallery") + "</h2>" +
      '<div class="gal">' + [1, 2, 3].map(function (n) {
        return '<figure><img src="' + img(s.slug, n) + '" alt=""><figcaption>' + title + " · " + n + "</figcaption></figure>";
      }).join("") + "</div>";
  }

  function boot() {
    renderServices();
    renderDetail();
    Store.init(function () { renderServices(); renderDetail(); });
    var y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
  }

  document.addEventListener("DOMContentLoaded", boot);
  document.addEventListener("langchange", boot);
})();
