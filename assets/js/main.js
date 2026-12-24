// TopGear広島 LP 試作スクリプト
// 1) スマホ用ナビ：上から降りてくる表示（ウインドウ下位は明度を若干トーンダウン）
// 2) 左カラム：ヒーロー画像4枚の自動切り替え

(function () {
  "use strict";

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".mobile-nav");
  var overlay = document.querySelector(".nav-overlay");

  // --- ナビ開閉 ---
  var navOpen = false;

  function openNav() {
    navOpen = true;
    overlay.hidden = false;
    // hidden解除直後にクラスを付け、フェードを効かせる
    requestAnimationFrame(function () {
      overlay.classList.add("is-open");
      nav.classList.add("is-open");
      toggle.classList.add("is-open");
    });
    nav.setAttribute("aria-hidden", "false");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "メニューを閉じる");
    document.body.style.overflow = "hidden";
  }

  function closeNav(returnFocus) {
    navOpen = false;
    overlay.classList.remove("is-open");
    nav.classList.remove("is-open");
    toggle.classList.remove("is-open");
    nav.setAttribute("aria-hidden", "true");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "メニューを開く");
    document.body.style.overflow = "";
    window.setTimeout(function () {
      if (!navOpen) overlay.hidden = true;
    }, 360);
    if (returnFocus !== false) toggle.focus();
  }

  toggle.addEventListener("click", function () {
    navOpen ? closeNav() : openNav();
  });
  overlay.addEventListener("click", function () { closeNav(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && navOpen) closeNav();
  });
  // ナビ内リンクをタップしたら閉じる（遷移・スクロール先へフォーカスを奪わない）
  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (navOpen) closeNav(false);
    });
  });
  // 開いたまま768px以上へ広がったら閉じ、スクロールロックを残さない
  var wideScreen = window.matchMedia("(min-width: 768px)");
  function closeOnWideScreen(e) {
    if (e.matches && navOpen) closeNav(false);
  }
  if (wideScreen.addEventListener) {
    wideScreen.addEventListener("change", closeOnWideScreen);
  } else if (wideScreen.addListener) {
    wideScreen.addListener(closeOnWideScreen);
  }

  // --- お問い合わせリンク：CTAセクションへスクロール ---
  var contactSection = document.querySelector(".cta");
  document.querySelectorAll(".js-to-contact").forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      if (contactSection) contactSection.scrollIntoView({ behavior: "smooth" });
    });
  });

  // --- ページ先頭へスクロール ---
  document.querySelectorAll(".js-to-top").forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  // --- 左カラム：ヒーロー画像4枚の自動切り替え ---
  var slides = document.querySelectorAll(".side-hero__slide");
  var dots = document.querySelectorAll(".side-hero__dots span");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (slides.length > 1 && !reduceMotion) {
    var current = 0;
    window.setInterval(function () {
      slides[current].classList.remove("is-active");
      if (dots[current]) dots[current].classList.remove("is-active");
      current = (current + 1) % slides.length;
      slides[current].classList.add("is-active");
      if (dots[current]) dots[current].classList.add("is-active");
    }, 4000);
  }
})();
