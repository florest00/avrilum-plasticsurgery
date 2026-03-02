document.addEventListener("DOMContentLoaded", () => {
  /* ================== header ================== */
  const header = document.querySelector("header");
  const openTargets = document.querySelectorAll(".gnb > ul > li");

  function isOpenTarget(li) {
    return li.querySelector(".lnb");
  }

  openTargets.forEach((li) => {
    if (!isOpenTarget(li)) return;

    li.addEventListener("mouseenter", () => header.classList.add("lnb-open"));
    li.addEventListener("mouseleave", () => {
      requestAnimationFrame(() => {
        const stillHovering = Array.from(openTargets).some(
          (x) => isOpenTarget(x) && x.matches(":hover"),
        );
        if (!stillHovering) header.classList.remove("lnb-open");
      });
    });
  });
  /* ==================== 모바일 네비 ======================= */
  const hamburger = document.querySelector(".hamburger");
  const mobNav = document.querySelector(".header .nav");
  const navClose = document.querySelector(".header .nav .nav-close");

  hamburger.addEventListener("click", () => {
    mobNav.classList.toggle("active");
    hamburger.classList.add("hide");
  });

  navClose.addEventListener("click", () => {
    mobNav.classList.remove("active");
    hamburger.classList.remove("hide");
  });
  /* ============== visual-swiper =============== */
  const visualSwiper = new Swiper(".visual-swiper", {
    slidesPerView: 1,
    loop: false,
    speed: 1500,
    grabCursor: true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    on: {
      init(swiper) {
        const total = swiper.slides.length;
        document.querySelector(".visual-pagination .total").textContent = total;

        setActiveSlide(swiper);
        updateFraction(swiper);
      },
      slideChangeTransitionStart(swiper) {
        clearActiveSlides(swiper);
      },
      slideChangeTransitionEnd(swiper) {
        setActiveSlide(swiper);
        updateFraction(swiper);
      },
    },
    touchStartPreventDefault: false,
    touchMoveStopPropagation: false,
  });

  function clearActiveSlides(swiper) {
    swiper.slides.forEach((slide) => slide.classList.remove("is-active"));
  }

  function setActiveSlide(swiper) {
    swiper.slides[swiper.activeIndex]?.classList.add("is-active");
  }

  function updateFraction(swiper) {
    const currentEl = document.querySelector(".visual-pagination .current");

    const current = swiper.activeIndex + 1;
    currentEl.textContent = String(current).padStart(1, "0");
  }

  /* ================== cont_1 =================== */
  const thumbs = document.querySelectorAll("#cont_owl_thumb .item");
  const panels = document.querySelectorAll("#cont_owl_img .cont_owl_item");
  const mqMobile = window.matchMedia("(max-width: 768px)");

  let current = 0;
  let contOneSwiper = null;

  function setThumbActive(idx) {
    thumbs.forEach((t) => t.classList.remove("active"));
    thumbs[idx]?.classList.add("active");
  }

  function setPanelOn(idx) {
    panels.forEach((p) => p.classList.remove("on"));
    panels[idx]?.classList.add("on");
  }

  function initSwiper() {
    if (contOneSwiper) return;

    contOneSwiper = new Swiper(".cont_1_swiper", {
      slidesPerView: 1.2,
      spaceBetween: 20,
      loop: false,
      speed: 300,
      autoHeight: true,
      observer: true,
      observeParents: true,
    });

    contOneSwiper.on("slideChange", () => {
      current = contOneSwiper.activeIndex;
      setThumbActive(current);
    });
  }

  function destroySwiper() {
    if (!contOneSwiper) return;
    contOneSwiper.destroy(true, true);
    contOneSwiper = null;
  }

  function activate(idx) {
    current = idx;
    setThumbActive(idx);

    if (mqMobile.matches) {
      initSwiper();
      contOneSwiper.slideTo(idx, 300);
      setTimeout(() => contOneSwiper.updateAutoHeight(300), 0);
    } else {
      destroySwiper();
      setPanelOn(idx);
    }
  }

  thumbs.forEach((thumb, idx) => {
    thumb.addEventListener("mouseenter", () => {
      if (!mqMobile.matches) activate(idx);
    });

    thumb.addEventListener("click", (e) => {
      e.preventDefault();
      activate(idx);
    });
  });

  activate(0);

  /* =============== refresh / resize ================= */
  let resizeTimer = null;

  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (contOneSwiper) {
        contOneSwiper.update();
        contOneSwiper.updateAutoHeight(0);
      }
      ScrollTrigger.refresh();
    }, 150);
  });

  mqMobile.addEventListener("change", () => {
    activate(current);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  });

  /*===== cont_2 : Case Stories : pm_myboard_album_c2 swiper ===== */
  const carouselSwiper = new Swiper(".carousel-swiper", {
    slidesPerView: 2,
    spaceBetween: 180,
    loop: true,
    speed: 200,
    grabCursor: true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    touchStartPreventDefault: false,
    touchMoveStopPropagation: false,
    breakpoints: {
      1024: { slidesPerView: 5, spaceBetween: 220 },
    },
  });
  /*=== cont_2 : Clinic Guide : pm_myboard_album_c2 swiper_2 ==== */
  const carouselSwiper2 = new Swiper(".carousel-swiper-2", {
    slidesPerView: 3,
    spaceBetween: 180,
    loop: true,
    speed: 200,
    grabCursor: true,
    autoplay: {
      delay: 6000,
      disableOnInteraction: false,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    touchStartPreventDefault: false,
    touchMoveStopPropagation: false,
    breakpoints: {
      1024: { slidesPerView: 5, spaceBetween: 200 },
    },
  });
  /*============ cont 4 : pm_myboard_album_c4 swiper_4 ========== */
  const carouselSwiper4 = new Swiper(".carousel-swiper-4", {
    slidesPerView: 2,
    spaceBetween: 260,
    loop: true,
    speed: 100,
    grabCursor: true,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    touchStartPreventDefault: false,
    touchMoveStopPropagation: false,
    breakpoints: {
      1024: { slidesPerView: 5, spaceBetween: 210 },
    },
  });
  /*============ cont_5 : pm_myboard_album_c5 swiper_5 ========== */
  const carouselSwiper5 = new Swiper(".carousel-swiper-5", {
    slidesPerView: "auto",
    spaceBetween: 10,
    loop: false,
    speed: 10,
    grabCursor: false,
    autoplay: false,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    touchStartPreventDefault: false,
    touchMoveStopPropagation: false,
    breakpoints: {
      1024: { spaceBetween: 30 },
    },
  });
  /* ========================= c5_text_list ======================= */
  const dls = document.querySelectorAll(".text_list_c5 > dl");

  function closeDl(dl) {
    const dd = dl.querySelector("dd");
    if (!dd) return;

    dl.classList.remove("on");

    dd.style.height = dd.scrollHeight + "px";
    dd.offsetHeight;
    dd.style.height = "0px";
  }

  function openDl(dl) {
    const dd = dl.querySelector("dd");
    if (!dd) return;

    dl.classList.add("on");

    dd.style.height = dd.scrollHeight + "px";

    dd.addEventListener(
      "transitionend",
      () => {
        if (dl.classList.contains("on")) {
          dd.style.height = "auto";
        }
      },
      { once: true },
    );
  }

  dls.forEach((dl) => {
    const dd = dl.querySelector("dd");
    if (!dd) return;

    dd.style.height = "0px";

    dl.addEventListener("click", () => {
      const isOpen = dl.classList.contains("on");

      dls.forEach((other) => {
        if (other !== dl) closeDl(other);
      });

      if (isOpen) {
        closeDl(dl);
      } else {
        dd.style.height = "0px";
        dd.offsetHeight;
        openDl(dl);
      }
    });
  });

  /*============ CLINIC JOURNAL SWIPER ========== */
  const swiperContainer = new Swiper(".swiper-container", {
    slidesPerView: "auto",
    spaceBetween: 40,
    loop: false,
    speed: 10,
    grabCursor: true,
    autoplay: false,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    touchStartPreventDefault: false,
    touchMoveStopPropagation: false,
    breakpoints: {
      320: { slidesPerView: 1 },
      768: { slidesPerView: 2, spaceBetween: 40 },
    },
  });
  /* ===================== promo =================== */

  gsap.registerPlugin(ScrollTrigger);

  const section = document.querySelector(".main-promo-area");
  const text = section.querySelector(".text-bg");

  const pinWrap = document.createElement("div");
  pinWrap.className = "pin-wrap";
  Object.assign(pinWrap.style, {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    pointerEvents: "none",
    zIndex: "999",
  });

  text.parentNode.insertBefore(pinWrap, text);
  pinWrap.appendChild(text);

  gsap.set(text, { clearProps: "left,transform,x,xPercent" });

  ScrollTrigger.create({
    trigger: section,
    start: "top top",
    end: "+=1300",
    pin: pinWrap,
    pinSpacing: true,
    scrub: true,
    pinType: "fixed",
    anticipatePin: 1,
    invalidateOnRefresh: true,
    onUpdate: (self) => {
      gsap.set(text, { y: gsap.utils.interpolate(-120, 120, self.progress) });
    },
    // markers: true
  });

  section.style.overflowX = "hidden";

  /* =========== PICK YOUR FAV 가로 스크롤 ============= */
  gsap.registerPlugin(ScrollTrigger);

  ScrollTrigger.matchMedia({
    "(min-width: 1024px)": function () {
      const list = gsap.utils.toArray(".main-favorite-area .cont-pc > li");

      gsap.to(list, {
        xPercent: -100 * (list.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: ".main-favorite-area",
          pin: true,
          scrub: 2,
          start: "top top",
          end: () => "+=" + window.innerWidth * (list.length - 1) * 0.05,
          invalidateOnRefresh: true,
        },
      });
    },
  });
  /* ============== .main-favorite-area .cont-mob swiper ============== */
  const realmodelSwiper = new Swiper(".main-realmodel-mob-slide", {
    slidesPerView: 1.01,
    spaceBetween: 30,
    centeredSlides: false,
    loop: false,
    grabCursor: true,
    autoplay: false,
    touchStartPreventDefault: false,
    touchMoveStopPropagation: false,
  });

  /*================ main-doc-video-slide ===================== */
  const docVideoSwiper = new Swiper(".main-doc-video-slide", {
    slidesPerView: 1,
    spaceBetween: 8,
    centeredSlides: false,
    loop: false,
    grabCursor: true,
    autoplay: false,
    touchStartPreventDefault: false,
    touchMoveStopPropagation: false,
    pagination: {
      el: ".main-doc-video-pagination",
      clickable: true,
    },
  });

  window.addEventListener("load", () => {
    ScrollTrigger.refresh();
  });

  /* =================== footer area ==================== */
  document.querySelector("#fastBtn").addEventListener("click", function () {
    alert("빠른 상담이 선택되었습니다.");
  });
  document.querySelector("#kakaoBtn").addEventListener("click", function () {
    alert("카카오톡 상담이 선택되었습니다.");
  });

  document.querySelector(".tel-link").addEventListener("click", function () {
    widerDynamicTel();
  });

  /* =================== common floating =================== */
  document.querySelector("#btnTop").addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
  /* ==================== pop-up ================= */
  const popupSwiper = new Swiper(".main-pop-slide", {
    slidesPerView: 1,
    centeredSlides: false,
    loop: false,
    grabCursor: true,
    autoplay: true,
    touchStartPreventDefault: false,
    touchMoveStopPropagation: false,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
  });

  const popup = document.querySelector(".main-pop");
  const btnClose = document.querySelector(".main-pop .close-x");
  const btnNever = document.querySelector(".main-pop .close24");
  const STORAGE_KEY = "hideMainPopUntil";

  if (popup && btnClose) {
    const hidePopup = () => popup.classList.add("closed");
    btnClose.addEventListener("click", hidePopup);
  }

  function hidePopup() {
    popup.classList.add("closed");
  }

  function shouldHidePopup() {
    const until = Number(localStorage.getItem(STORAGE_KEY) || 0);
    return Date.now() < until;
  }

  btnNever.addEventListener("click", () => {
    const oneDay = 24 * 60 * 60 * 1000;
    localStorage.setItem(STORAGE_KEY, String(Date.now() + oneDay));
    hidePopup();
  });

  if (shouldHidePopup()) hidePopup();
});
