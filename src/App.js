import React, { useState, useEffect, useRef, useCallback } from "react";
import "./App.css";
import { layKhach } from "./api/guestApi";
import { getWeddingPartyByPath, getWeddingPartyForGuest } from "./weddingInvitation";

// Components
import Hero from "./components/Hero/Hero";
import WeddingInfo from "./components/WeddingInfo/WeddingInfo.jsx";
import Countdown from "./components/Countdown/Countdown";
import LoveStory from "./components/LoveStory/LoveStory";
import Gallery from "./components/Gallery/Gallery";
import MemoriesGallery from "./components/Gallery/MemoriesGallery.jsx";
import Timeline from "./components/Timeline/Timeline";
import RSVP from "./components/RSVP/RSVP";
import Wishes from "./components/Wishes/Wishes";
import QRGift from "./components/QRGift/Gift";
import Footer from "./components/Footer/Footer.jsx";
import MusicPlayer from "./components/Music/MusicPlayer";
import FallingHy from "./components/Hero/FallingHy";
import RsvpReminder from "./components/RsvpReminder/RsvpReminder";

// Pages
import QuanLyKhachMoi from "./page/QuanLyKhachMoi";

// Navigation
import NavigationBar from "./components/Navigation/NavigationBar";
import ScrollToTop from "./components/Navigation/ScrollToTop";

// ============================================
// SECTION DIVIDER
// ============================================

const SectionDivider = () => (
  <div className="section-divider" aria-hidden="true">
    <span className="divider-line" />
    <span className="divider-icon">囍</span>
    <span className="divider-line" />
  </div>
);

// ============================================
// AUTO SCROLL SETTINGS
// ============================================

const AUTO_SCROLL_SPEED = 55; // Pixel / giây
const START_DELAY = 2000; // Chờ 2 giây trước khi bắt đầu
const RESUME_DELAY = 2000; // Chờ 5 giây sau tương tác
const END_PAUSE = 8000; // Nghỉ 8 giây ở cuối trang
const RETURN_TOP_DURATION = 1600; // Thời gian quay về đầu trang

function useWeddingParty(pathname, isGuestPage) {
  const routeParty = getWeddingPartyByPath(pathname);
  const guestId = routeParty || isGuestPage
    ? null
    : new URLSearchParams(window.location.search).get("guest");
  const [guestParty, setGuestParty] = useState(null);

  useEffect(() => {
    if (!guestId) return;
    let active = true;

    async function loadParty() {
      let relationship;
      try {
        const result = await layKhach(guestId);
        relationship = result?.thanhCong === false
          ? undefined
          : (result?.khach ?? result)?.quanHe;
      } catch (error) {
        console.error("Không thể lấy thông tin khách mời:", error);
      }

      if (active) {
        setGuestParty({ guestId, party: getWeddingPartyForGuest(relationship) });
      }
    }

    loadParty();
    return () => { active = false; };
  }, [guestId]);

  if (routeParty) return routeParty;
  if (!guestId) return getWeddingPartyForGuest();
  return guestParty?.guestId === guestId ? guestParty.party : null;
}

function App() {
  const [activeSection, setActiveSection] = useState("hero");

  const animationRef = useRef(null);
  const startTimerRef = useRef(null);
  const resumeTimerRef = useRef(null);
  const endTimerRef = useRef(null);
  const returnTopTimerRef = useRef(null);

  const lastFrameRef = useRef(0);
  const pausedRef = useRef(false);
  const enabledRef = useRef(true);

  const pathname = window.location.pathname;
  const isGuestPage = pathname === "/quan-ly-khach-moi";
  const weddingParty = useWeddingParty(pathname, isGuestPage);

  // ============================================
  // PAUSE AUTO SCROLL
  // ============================================

  const pauseAutoScroll = useCallback(() => {
    pausedRef.current = true;
    lastFrameRef.current = 0;

    clearTimeout(resumeTimerRef.current);
    clearTimeout(endTimerRef.current);

    resumeTimerRef.current = setTimeout(() => {
      pausedRef.current = false;
      lastFrameRef.current = 0;
    }, RESUME_DELAY);
  }, []);

  // ============================================
  // NAVIGATION
  // ============================================

  const scrollToSection = useCallback(
    (id) => {
      pauseAutoScroll();

      const element = document.getElementById(id);

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    },
    [pauseAutoScroll],
  );

  // ============================================
  // AUTO SCROLL ENGINE
  // ============================================

  useEffect(() => {
    if (isGuestPage) return undefined;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (mediaQuery.matches) {
      enabledRef.current = false;
      return undefined;
    }

    enabledRef.current = true;

    let mounted = true;

    const animateScroll = (timestamp) => {
      if (!mounted || !enabledRef.current) return;

      if (pausedRef.current) {
        lastFrameRef.current = 0;
      } else {
        const maxScroll = Math.max(
          0,
          document.documentElement.scrollHeight - window.innerHeight,
        );

        const currentScroll = window.scrollY;

        // Đã đến cuối trang
        if (currentScroll >= maxScroll - 1) {
          pausedRef.current = true;
          lastFrameRef.current = 0;

          clearTimeout(endTimerRef.current);

          endTimerRef.current = setTimeout(() => {
            if (!mounted) return;

            // Quay về đầu trang
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            });

            returnTopTimerRef.current = setTimeout(() => {
              if (!mounted) return;

              pausedRef.current = false;
              lastFrameRef.current = 0;
            }, RETURN_TOP_DURATION);
          }, END_PAUSE);
        } else {
          if (lastFrameRef.current === 0) {
            lastFrameRef.current = timestamp;
          }

          // Giới hạn delta để tránh nhảy quá xa khi tab bị treo
          const deltaTime = Math.min(timestamp - lastFrameRef.current, 50);

          lastFrameRef.current = timestamp;

          const distance = AUTO_SCROLL_SPEED * (deltaTime / 1000);
          const nextPosition = Math.min(currentScroll + distance, maxScroll);

          // CSS html dùng scroll-behavior: auto để tránh giật
          window.scrollTo(0, nextPosition);
        }
      }

      animationRef.current = requestAnimationFrame(animateScroll);
    };

    // Bắt đầu sau START_DELAY
    startTimerRef.current = setTimeout(() => {
      if (!mounted) return;

      animationRef.current = requestAnimationFrame(animateScroll);
    }, START_DELAY);

    // Tạm dừng khi khách thao tác
    const handleInteraction = () => {
      pauseAutoScroll();
    };

    const interactionEvents = ["wheel", "touchstart", "pointerdown", "keydown"];

    interactionEvents.forEach((event) => {
      window.addEventListener(event, handleInteraction, {
        passive: true,
      });
    });

    return () => {
      mounted = false;
      enabledRef.current = false;

      clearTimeout(startTimerRef.current);
      clearTimeout(resumeTimerRef.current);
      clearTimeout(endTimerRef.current);
      clearTimeout(returnTopTimerRef.current);

      cancelAnimationFrame(animationRef.current);

      interactionEvents.forEach((event) => {
        window.removeEventListener(event, handleInteraction);
      });
    };
  }, [isGuestPage, pauseAutoScroll]);

  // ============================================
  // ACTIVE SECTION TRACKING
  // ============================================

  useEffect(() => {
    if (isGuestPage) return undefined;

    const sections = [
      "hero",
      "wedding-info",
      "gallery",
      "timeline",
      "countdown",
      "rsvp",
      "qr-gift",
      "love-story",
      "memori-gallery",
      "wishes",
      "footer",
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight * 0.35;

      let currentSection = "hero";

      sections.forEach((sectionId) => {
        const element = document.getElementById(sectionId);

        if (element && scrollPosition >= element.offsetTop) {
          currentSection = sectionId;
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isGuestPage]);

  // ============================================
  // GUEST MANAGEMENT PAGE
  // ============================================

  if (isGuestPage) {
    return <QuanLyKhachMoi />;
  }

  // ============================================
  // MAIN
  // ============================================

  return (
    <div className="wedding-app-container">
      <FallingHy />

      <main className="wedding-main-content">
        <NavigationBar
          activeSection={activeSection}
          onNavigate={scrollToSection}
        />

        <MusicPlayer />

        <section id="hero" className="seamless-section">
          <Hero weddingParty={weddingParty} />
        </section>

        <SectionDivider />

        <section id="wedding-info" className="seamless-section">
          {weddingParty && <WeddingInfo weddingParty={weddingParty} />}
        </section>

        <SectionDivider />

        <section id="gallery" className="seamless-section">
          <Gallery />
        </section>

        <SectionDivider />

        <section id="timeline" className="seamless-section">
          {weddingParty && <Timeline weddingParty={weddingParty} />}
        </section>

        <SectionDivider />

        <section id="countdown" className="seamless-section">
          {weddingParty && <Countdown weddingParty={weddingParty} />}
        </section>

        <SectionDivider />

        <section id="rsvp" className="seamless-section">
          <RSVP />
        </section>

        <SectionDivider />

        <section id="qr-gift" className="seamless-section">
          <QRGift />
        </section>

        <SectionDivider />

        <section id="love-story" className="seamless-section">
          <LoveStory />
        </section>

        <section id="memori-gallery" className="seamless-section">
          <MemoriesGallery />
        </section>

        <SectionDivider />

        <section id="wishes" className="seamless-section">
          <Wishes />
        </section>

        <footer id="footer">
          {weddingParty && <Footer weddingParty={weddingParty} />}
        </footer>

        <RsvpReminder />
      </main>

      <ScrollToTop onScrollTop={() => scrollToSection("hero")} />
    </div>
  );
}

export default App;
