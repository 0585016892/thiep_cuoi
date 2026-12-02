import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  FaHeart,
  FaEnvelopeOpenText,
  FaTimes,
  FaRegCalendarAlt,
} from "react-icons/fa";
import "./RsvpReminder.css";

function RsvpReminder({ onOpenRsvpModal }) {
  const [isVisible, setIsVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const isDismissed = sessionStorage.getItem("rsvp_reminder_dismissed");

    if (isDismissed) return undefined;

    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    sessionStorage.setItem("rsvp_reminder_dismissed", "true");
  };

  const handleRsvpClick = () => {
    setIsVisible(false);

    if (onOpenRsvpModal) {
      onOpenRsvpModal();
      return;
    }

    const element =
      document.getElementById("rsvp") ||
      document.getElementById("rsvp-section") ||
      document.querySelector(".sage-rsvp-section");

    if (element) {
      element.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.aside
          className="rsvp-floating-banner"
          role="dialog"
          aria-label="Lời nhắc xác nhận tham dự đám cưới"
          initial={
            shouldReduceMotion ? false : { opacity: 0, y: 35, scale: 0.94 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 20, scale: 0.96 }
          }
          transition={{
            duration: 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="rsvp-banner-decoration">
            <span className="rsvp-decoration-line" />
            <FaHeart />
            <span className="rsvp-decoration-line" />
          </div>

          <button
            type="button"
            className="rsvp-close-btn"
            onClick={handleClose}
            aria-label="Đóng lời nhắc"
          >
            <FaTimes />
          </button>

          <div className="rsvp-banner-content">
            <div className="rsvp-icon-wrapper">
              <FaRegCalendarAlt className="rsvp-icon" />
              <span className="rsvp-icon-heart">
                <FaHeart />
              </span>
            </div>

            <div className="rsvp-text-group">
              <span className="rsvp-tag">A LITTLE REMINDER</span>

              <h3 className="rsvp-heading">
                Bạn sẽ đến chung vui cùng tụi mình chứ?
              </h3>

              <p className="rsvp-message">
                Sự hiện diện của bạn là niềm hạnh phúc của chúng mình. Hãy xác
                nhận tham dự nhé!
              </p>

              <div className="rsvp-wedding-date">
                <span />
                27 . 12 . 2026
                <span />
              </div>
            </div>
          </div>

          <div className="rsvp-banner-actions">
            <button
              type="button"
              className="btn-rsvp-primary"
              onClick={handleRsvpClick}
            >
              <FaEnvelopeOpenText />
              <span>Xác nhận tham dự</span>
            </button>

            <button
              type="button"
              className="btn-rsvp-later"
              onClick={handleClose}
            >
              Để mình xem sau
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

export default RsvpReminder;
