import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiOutlineHeart,
  HiOutlinePhotograph,
  HiOutlineClock,
  HiOutlineMail,
  HiOutlineGift,
  HiOutlineBookOpen,
  HiOutlineChatAlt2,
  HiOutlineMenu,
  HiOutlineX,
  HiChevronLeft,
  HiChevronRight,
  HiOutlineSparkles,
  HiOutlineCamera,
} from "react-icons/hi";

import "./Navigation.css";

const navItems = [
  { id: "hero", label: "Trang đầu", icon: <HiOutlineHeart /> },
  { id: "wedding-info", label: "Thông tin", icon: <HiOutlineBookOpen /> },
  { id: "gallery", label: "Album ảnh", icon: <HiOutlinePhotograph /> },
  { id: "timeline", label: "Lịch trình", icon: <HiOutlineClock /> },
  { id: "countdown", label: "Đếm ngược", icon: <HiOutlineSparkles /> },
  { id: "rsvp", label: "Xác nhận", icon: <HiOutlineMail /> },
  { id: "qr-gift", label: "Mừng cưới", icon: <HiOutlineGift /> },
  { id: "love-story", label: "Chuyện tình", icon: <HiOutlineHeart /> },
  { id: "memori-gallery", label: "Kỷ niệm", icon: <HiOutlineCamera /> },
  { id: "wishes", label: "Lưu bút", icon: <HiOutlineChatAlt2 /> },
];

export default function NavigationBar({ activeSection, onNavigate }) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isDesktopOpen, setIsDesktopOpen] = useState(false);

  const handleNavigate = (id) => {
    onNavigate?.(id);
    setIsMobileOpen(false);
  };

  // Đóng menu mobile bằng phím ESC
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Đóng menu mobile khi chuyển sang desktop
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 769px)");

    const handleResize = () => {
      if (mediaQuery.matches) {
        setIsMobileOpen(false);
      }
    };

    mediaQuery.addEventListener?.("change", handleResize);

    return () => {
      mediaQuery.removeEventListener?.("change", handleResize);
    };
  }, []);

  return (
    <>
      {/* =====================================
          DESKTOP FLOATING NAVIGATION
      ===================================== */}
      <nav className="desktop-floating-nav" aria-label="Điều hướng chính">
        <motion.div
          className={`nav-glass-bar ${isDesktopOpen ? "expanded" : ""}`}
          layout
        >
          {/* LOGO */}
          <button
            type="button"
            className="nav-logo"
            onClick={() => handleNavigate("hero")}
            aria-label="Về trang đầu"
          >
            <span className="nav-logo-letter">H</span>
            <span className="nav-logo-heart">♥</span>
            <span className="nav-logo-letter">T</span>
          </button>

          {/* DESKTOP LINKS */}
          <AnimatePresence initial={false}>
            {isDesktopOpen && (
              <motion.div
                className="nav-links"
                initial={{ opacity: 0, width: 0, x: 12 }}
                animate={{ opacity: 1, width: "auto", x: 0 }}
                exit={{ opacity: 0, width: 0, x: 12 }}
                transition={{
                  duration: 0.32,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`nav-link-btn ${isActive ? "active" : ""}`}
                      onClick={() => handleNavigate(item.id)}
                      title={item.label}
                    >
                      <span className="nav-link-icon">{item.icon}</span>

                      <span className="nav-link-label">{item.label}</span>

                      {isActive && (
                        <motion.span
                          layoutId="desktopActiveNav"
                          className="active-pill-bg"
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 32,
                          }}
                        />
                      )}
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>

          {/* TOGGLE */}
          <button
            type="button"
            className="desktop-toggle-btn"
            onClick={() => setIsDesktopOpen((prev) => !prev)}
            aria-label={isDesktopOpen ? "Thu gọn menu" : "Mở rộng menu"}
            aria-expanded={isDesktopOpen}
          >
            {isDesktopOpen ? <HiChevronRight /> : <HiChevronLeft />}
          </button>
        </motion.div>
      </nav>

      {/* =====================================
          MOBILE MENU TRIGGER
      ===================================== */}
      <div className="mobile-nav-trigger">
        <motion.button
          type="button"
          className={`mobile-toggle-btn ${isMobileOpen ? "is-open" : ""}`}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsMobileOpen((prev) => !prev)}
          aria-label={isMobileOpen ? "Đóng menu" : "Mở menu"}
          aria-expanded={isMobileOpen}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={isMobileOpen ? "close" : "menu"}
              initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
              transition={{ duration: 0.16 }}
            >
              {isMobileOpen ? <HiOutlineX /> : <HiOutlineMenu />}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </div>

      {/* =====================================
          MOBILE OVERLAY + DRAWER
      ===================================== */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              className="mobile-nav-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
            />

            <motion.nav
              className="mobile-nav-menu"
              aria-label="Điều hướng di động"
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{
                duration: 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="mobile-menu-header">
                <div className="mobile-menu-brand">
                  <span className="mobile-brand-monogram">
                    H <i>♥</i> T
                  </span>

                  <div>
                    <span className="mobile-brand-title">
                      Khánh Hưng & Trang Trang
                    </span>
                    <span className="mobile-brand-subtitle">
                      Our Wedding · 27.12.2026
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  className="mobile-close-btn"
                  onClick={() => setIsMobileOpen(false)}
                  aria-label="Đóng menu"
                >
                  <HiOutlineX />
                </button>
              </div>

              <div className="mobile-menu-divider">
                <span />
                <i>♥</i>
                <span />
              </div>

              <div className="mobile-menu-inner">
                {navItems.map((item, index) => {
                  const isActive = activeSection === item.id;

                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      className={`mobile-menu-item ${isActive ? "active" : ""}`}
                      onClick={() => handleNavigate(item.id)}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: index * 0.025,
                        duration: 0.2,
                      }}
                    >
                      <span className="item-icon">{item.icon}</span>

                      <span className="item-text">{item.label}</span>

                      {isActive && (
                        <span className="mobile-active-indicator">♥</span>
                      )}
                    </motion.button>
                  );
                })}
              </div>

              <div className="mobile-menu-footer">
                <span>Made with love</span>
                <span className="footer-heart">♥</span>
                <span>27.12.2026</span>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
