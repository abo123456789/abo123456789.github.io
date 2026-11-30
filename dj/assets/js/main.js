/* Drama Studio 官网交互：无依赖、渐进增强 */
(function () {
  "use strict";

  /* 吸顶导航状态 */
  var header = document.querySelector("header.site");
  var onScroll = function () {
    if (header) header.classList.toggle("stuck", window.scrollY > 8);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* 移动端菜单 */
  var btn = document.querySelector(".menu-btn");
  var links = document.querySelector(".nav-links");
  if (btn && links) {
    btn.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") links.classList.remove("open");
    });
  }

  /* 滚动进场 */
  var rvs = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window && rvs.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    rvs.forEach(function (el) { io.observe(el); });
  } else {
    rvs.forEach(function (el) { el.classList.add("in"); });
  }

  /* 数字滚动 */
  var nums = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window && nums.length) {
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target, to = parseFloat(el.getAttribute("data-count"));
        var dec = (el.getAttribute("data-count").split(".")[1] || "").length;
        var suffix = el.getAttribute("data-suffix") || "";
        var t0 = null, dur = 1100;
        var tick = function (ts) {
          if (!t0) t0 = ts;
          var p = Math.min(1, (ts - t0) / dur);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = (to * eased).toFixed(dec) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io2.unobserve(el);
      });
    }, { threshold: 0.4 });
    nums.forEach(function (el) { io2.observe(el); });
  }

  /* FAQ 折叠 */
  document.querySelectorAll(".q").forEach(function (item) {
    var b = item.querySelector("button");
    var a = item.querySelector(".a");
    if (!b || !a) return;
    a.hidden = true;
    b.setAttribute("aria-expanded", "false");
    b.addEventListener("click", function () {
      var open = !item.hasAttribute("open");
      if (open) { item.setAttribute("open", ""); a.hidden = false; }
      else { item.removeAttribute("open"); a.hidden = true; }
      b.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  /* 图集灯箱 */
  var lb = document.getElementById("lightbox");
  if (lb) {
    var img = lb.querySelector("img");
    var cap = lb.querySelector(".lb-cap");
    var close = function () { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); };
    document.querySelectorAll("[data-lb]").forEach(function (fig) {
      fig.addEventListener("click", function () {
        var src = fig.getAttribute("data-lb") || fig.querySelector("img").src;
        img.src = src;
        img.alt = fig.getAttribute("data-lb-title") || fig.querySelector("img").alt || "";
        cap.textContent = fig.getAttribute("data-lb-title") || "";
        lb.classList.add("open");
        lb.setAttribute("aria-hidden", "false");
      });
    });
    lb.addEventListener("click", function (e) { if (e.target !== img) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  /* 锚点高亮当前导航 */
  var navMap = {};
  document.querySelectorAll("[data-sec]").forEach(function (el) { navMap[el.id] = el; });
  var navAs = {};
  document.querySelectorAll('.nav-links a[href*="#"]').forEach(function (a) {
    var id = a.getAttribute("href").split("#")[1];
    if (id) (navMap[id]) && (navAs[id] = a);
  });
  if (Object.keys(navAs).length && "IntersectionObserver" in window) {
    var io3 = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var a = navAs[en.target.id];
        if (!a) return;
        if (en.isIntersecting) {
          Object.keys(navAs).forEach(function (k) { navAs[k].classList.remove("active"); });
          a.classList.add("active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(navAs).forEach(function (k) { io3.observe(navMap[k]); });
  }

  /* 年份 */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
