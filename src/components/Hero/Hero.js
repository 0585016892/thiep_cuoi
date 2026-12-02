import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import "./Hero.css";

import anhcuoi from "../../assets/anhkiniem/anhcuoi7.jpg";

import { FaCalendarAlt, FaMapMarkerAlt, FaHeart } from "react-icons/fa";

// ============================================
// ANIMATION VARIANTS
// ============================================

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.15,
    },
  },
};

const fadeUpVariants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const fadeRightVariants = {
  hidden: {
    opacity: 0,
    x: 35,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// ============================================
// HERO COMPONENT
// ============================================

function Hero({ weddingParty }) {
  const shouldReduceMotion = useReducedMotion();

  const targetDate = weddingParty?.startsAt;
  const [now, setNow] = useState(Date.now);
  const difference = Math.max(0, (targetDate ?? now) - now);
  const timeLeft = {
    days: Math.floor(difference / 86400000),
    hours: Math.floor((difference / 3600000) % 24),
    minutes: Math.floor((difference / 60000) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };

  // ============================================
  // COUNTDOWN
  // ============================================

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  // ============================================
  // MOTION CONFIG
  // ============================================

  const motionProps = shouldReduceMotion
    ? {
        initial: false,
        whileInView: undefined,
        viewport: undefined,
      }
    : {
        initial: "hidden",
        whileInView: "visible",
        viewport: {
          once: true,
          amount: 0.18,
        },
      };

  return (
    <section className="editorial-hero">
      {/* DECORATIVE BACKGROUND */}
      <motion.div
        className="hero-decoration hero-decoration-one"
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? {}
            : {
                y: [0, -12, 0],
                rotate: [0, 3, 0],
              }
        }
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="hero-decoration hero-decoration-two"
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? {}
            : {
                y: [0, 14, 0],
                rotate: [0, -4, 0],
              }
        }
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* MAIN LAYOUT */}
      <div className="hero-main-layout">
        {/* =====================================
            LEFT CONTENT
        ===================================== */}

        <motion.div
          className="hero-text-side"
          variants={containerVariants}
          {...motionProps}
        >
          {/* TOP LABEL */}
          <motion.div className="editorial-tag" variants={fadeUpVariants}>
            <span className="tag-line" />

            <motion.span
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      scale: [1, 1.2, 1],
                    }
              }
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <FaHeart />
            </motion.span>

            <span>THE WEDDING OF</span>

            <span className="tag-line" />
          </motion.div>

          {/* COUPLE NAMES */}
          <div className="names-creative">
            <motion.h1 variants={fadeUpVariants}>Khánh Hưng</motion.h1>

            <motion.div className="ampersand-badge" variants={fadeUpVariants}>
              <span>&</span>
            </motion.div>

            <motion.h1 variants={fadeUpVariants}>Trang Trang</motion.h1>
          </div>

          {/* DIVIDER */}
          <motion.div className="hero-divider" variants={fadeUpVariants}>
            <span />
            <motion.i
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      scale: [1, 1.25, 1],
                    }
              }
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              <FaHeart />
            </motion.i>
            <span />
          </motion.div>

          {/* WEDDING INFORMATION */}
          <motion.div className="info-chips" variants={containerVariants}>
            <motion.div
              className="chip"
              variants={fadeUpVariants}
              whileHover={
                shouldReduceMotion
                  ? {}
                  : {
                      y: -3,
                      scale: 1.02,
                    }
              }
            >
              <FaCalendarAlt />
              <span>Chủ Nhật, 27.12.2026</span>
            </motion.div>

            <motion.div
              className="chip"
              variants={fadeUpVariants}
              whileHover={
                shouldReduceMotion
                  ? {}
                  : {
                      y: -3,
                      scale: 1.02,
                    }
              }
            >
              <FaMapMarkerAlt />
              <span>{weddingParty?.khuVuc ?? "Đang tải địa điểm…"}</span>
            </motion.div>
          </motion.div>

          {/* COUNTDOWN TITLE */}
          <motion.div className="countdown-heading" variants={fadeUpVariants}>
            <span>COUNTDOWN TO OUR WEDDING</span>
          </motion.div>

          {/* COUNTDOWN */}
          <motion.div
            className="countdown-container"
            variants={containerVariants}
          >
            {[
              { value: timeLeft.days, label: "NGÀY" },
              { value: timeLeft.hours, label: "GIỜ" },
              { value: timeLeft.minutes, label: "PHÚT" },
              { value: timeLeft.seconds, label: "GIÂY" },
            ].map((item, index) => (
              <motion.div
                className="time-block"
                key={item.label}
                variants={fadeUpVariants}
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : {
                        y: -5,
                        scale: 1.04,
                      }
                }
              >
                <motion.span
                  className="number"
                  key={item.value}
                  initial={
                    shouldReduceMotion
                      ? false
                      : {
                          opacity: 0.5,
                          y: 5,
                        }
                  }
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.25,
                  }}
                >
                  {targetDate == null
                    ? "–"
                    : String(item.value).padStart(2, "0")}
                </motion.span>

                <span className="label">{item.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* =====================================
            RIGHT IMAGE
        ===================================== */}

        <motion.div
          className="hero-image-side"
          variants={fadeRightVariants}
          {...motionProps}
        >
          <motion.div
            className="arch-frame"
            initial={
              shouldReduceMotion
                ? false
                : {
                    opacity: 0,
                    scale: 0.92,
                    y: 25,
                  }
            }
            whileInView={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 1.1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {/* PHOTO FRAME */}
            <div className="arch-inner">
              <motion.img
                src={anhcuoi}
                alt="Khánh Hưng và Trang Trang"
                className="photo-main"
                loading="eager"
                decoding="async"
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : {
                        scale: 1.045,
                      }
                }
                transition={{
                  duration: 0.8,
                  ease: "easeOut",
                }}
              />
            </div>

            <div className="frame-border" />

            {/* SAVE DATE BADGE */}
            <motion.div
              className="save-date-badge"
              initial={
                shouldReduceMotion
                  ? false
                  : {
                      opacity: 0,
                      scale: 0.7,
                      rotate: -8,
                    }
              }
              whileInView={{
                opacity: 1,
                scale: 1,
                rotate: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: 0.65,
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <FaHeart />
              <span>SAVE THE DATE</span>
              <strong>27.12.2026</strong>
            </motion.div>
          </motion.div>

          {/* PHOTO CAPTION */}
          <motion.div
            className="photo-caption"
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
            }}
          >
            <span>FOREVER</span>
            <FaHeart />
            <span>TOGETHER</span>
          </motion.div>
        </motion.div>
      </div>

      {/* BOTTOM NOTE */}
      <motion.div
        className="hero-bottom-note"
        initial={
          shouldReduceMotion
            ? false
            : {
                opacity: 0,
                y: 15,
              }
        }
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          delay: 0.4,
          duration: 0.8,
        }}
      >
        <span>WITH LOVE & GRATITUDE</span>
      </motion.div>
    </section>
  );
}

export default Hero;
