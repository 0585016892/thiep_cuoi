import React, { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaHeart, FaRegClock } from "react-icons/fa";
import "./Countdown.css";

function Countdown({ weddingParty }) {
  const { startsAt, khaiTiec } = weddingParty;

  const calculateTimeLeft = useCallback(() => {
    const difference = startsAt - Date.now();

    if (difference <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }, [startsAt]);

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [calculateTimeLeft]);

  const formatNumber = (num) => String(num).padStart(2, "0");

  const timeUnits = [
    { label: "NGÀY", value: timeLeft.days, id: "days" },
    { label: "GIỜ", value: timeLeft.hours, id: "hours" },
    { label: "PHÚT", value: timeLeft.minutes, id: "minutes" },
    { label: "GIÂY", value: timeLeft.seconds, id: "seconds" },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 45,
      scale: 0.9,
      filter: "blur(8px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section className="sage-countdown-section">
      {/* BACKGROUND EFFECTS */}
      <div className="countdown-background">
        <div className="countdown-glow glow-left" />
        <div className="countdown-glow glow-right" />
        <div className="countdown-glow glow-center" />

        <div className="countdown-orbit orbit-one" />
        <div className="countdown-orbit orbit-two" />

        {Array.from({ length: 12 }).map((_, index) => (
          <span
            key={index}
            className={`countdown-particle particle-${index + 1}`}
          />
        ))}
      </div>

      <div className="countdown-content-wrapper">
        {/* HEADER */}
        <motion.div
          className="editorial-countdown-header"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{
            duration: 1,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <motion.div
            className="countdown-badge"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            <span className="dot" />
            <span>COUNTDOWN TO OUR DAY</span>
            <span className="dot" />
          </motion.div>

          <motion.h2
            className="countdown-title"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35, duration: 0.9 }}
          >
            Đếm Ngược Ngày Chung Đôi
          </motion.h2>

          <motion.div
            className="header-leaf-divider"
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <span className="line" />
            <FaHeart className="leaf" />
            <span className="line" />
          </motion.div>

          <motion.p
            className="countdown-subtitle"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 1 }}
          >
            Khánh Hưng & Trang Trang đang háo hức từng ngày để cùng bạn sẻ chia
            khoảnh khắc hạnh phúc nhất.
          </motion.p>
        </motion.div>

        {/* COUNTDOWN */}
        <motion.div
          className="countdown-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
        >
          {timeUnits.map((item, index) => (
            <motion.div
              key={item.id}
              className={`time-card time-card-${index + 1}`}
              variants={cardVariants}
              whileHover={{
                y: -9,
                scale: 1.045,
                transition: {
                  duration: 0.3,
                },
              }}
            >
              <div className="card-inner">
                <div className="card-top-decoration">
                  <span />
                  <FaHeart />
                  <span />
                </div>

                <div className="time-number-wrapper">
                  <AnimatePresence mode="popLayout">
                    <motion.div
                      key={item.value}
                      className="time-number"
                      initial={{
                        opacity: 0,
                        y: 18,
                        rotateX: -35,
                        filter: "blur(4px)",
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        rotateX: 0,
                        filter: "blur(0px)",
                      }}
                      exit={{
                        opacity: 0,
                        y: -18,
                        rotateX: 35,
                        filter: "blur(4px)",
                      }}
                      transition={{
                        duration: 0.35,
                        ease: "easeOut",
                      }}
                    >
                      {formatNumber(item.value)}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <span className="time-label">{item.label}</span>

                <div className="card-bottom-line" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* FOOTER */}
        <motion.div
          className="countdown-footer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <div className="footer-date">
            <FaRegClock />
            <span>27 • 12 • 2026 | {khaiTiec} AM</span>
          </div>

          <motion.div
            className="footer-love"
            animate={{
              scale: [1, 1.15, 1],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <FaHeart />
          </motion.div>

          <p>Every love story is beautiful, but ours is my favorite.</p>
        </motion.div>
      </div>
    </section>
  );
}

export default Countdown;
