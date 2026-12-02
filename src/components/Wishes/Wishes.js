import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import {
  FaHeart,
  FaCheckCircle,
  FaEnvelopeOpenText,
  FaQuoteLeft,
  FaPause,
  FaPlay,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import { HiSparkles } from "react-icons/hi";

import "swiper/css";
import "./Wishes.css";

import { layDanhSachGhiChu } from "../../api/guestApi";

function Wishes() {
  const [wishes, setWishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const swiperRef = useRef(null);

  useEffect(() => {
    const fetchGhiChuData = async () => {
      try {
        setLoading(true);

        const res = await layDanhSachGhiChu();

        const rawData = Array.isArray(res)
          ? res
          : res?.danhSach || res?.data || [];

        if (Array.isArray(rawData)) {
          const formattedList = rawData
            .map((item, index) => {
              const name = item.hoTen || item.tenKhach || item.name || "";

              const message = item.ghiChu || item.loiChuc || item.message || "";

              const xacNhan =
                item.xacNhanThamDu ?? item.xacNhan ?? item.attend ?? "";

              const normalizedAttend = String(xacNhan).trim().toLowerCase();

              const isAttend =
                xacNhan === true ||
                normalizedAttend === "có" ||
                normalizedAttend === "co" ||
                normalizedAttend === "có tham dự" ||
                normalizedAttend === "tham dự" ||
                normalizedAttend === "yes" ||
                normalizedAttend === "true";

              return {
                id: item.idKhach || item.id || item._id || index,
                name: String(name).trim(),
                message: String(message).trim(),
                attend: isAttend ? "Có tham dự" : "Gửi lời chúc",
              };
            })
            .filter((item) => item.name && item.message);

          setWishes(formattedList);
        } else {
          setWishes([]);
        }
      } catch (error) {
        console.error("Lỗi khi tải danh sách lời chúc:", error);
        setWishes([]);
      } finally {
        setLoading(false);
      }
    };

    fetchGhiChuData();
  }, []);

  const handlePrevious = () => {
    swiperRef.current?.slidePrev();
  };

  const handleNext = () => {
    swiperRef.current?.slideNext();
  };

  const toggleAutoplay = () => {
    const swiper = swiperRef.current;

    if (!swiper) return;

    if (isPlaying) {
      swiper.autoplay.stop();
      setIsPlaying(false);
    } else {
      swiper.autoplay.start();
      setIsPlaying(true);
    }
  };

  const handleSwiper = (swiper) => {
    swiperRef.current = swiper;
  };

  const handleSlideChange = (swiper) => {
    setActiveIndex(swiper.realIndex || 0);
  };

  const totalWishes = wishes.length;

  return (
    <section className="wishes-section" id="wishes">
      {/* DECORATIVE BACKGROUND */}
      <div className="wishes-bg-decoration wishes-bg-decoration-1" />
      <div className="wishes-bg-decoration wishes-bg-decoration-2" />
      <div className="wishes-bg-decoration wishes-bg-decoration-3" />

      <div className="wishes-container">
        {/* HEADER */}
        <motion.div
          className="wishes-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="wishes-overline">
            <span />
            A BOOK OF BLESSINGS
            <span />
          </div>

          <h2 className="wishes-main-title">
            Những lời <span>yêu thương</span>
          </h2>

          <p className="wishes-intro">
            Hạnh phúc của chúng mình được góp nhặt từ những lời chúc chân thành
            và tình cảm ấm áp của mọi người.
          </p>

          <div className="wishes-title-decoration">
            <span />
            <FaHeart />
            <span />
          </div>
        </motion.div>

        {/* LOADING */}
        {loading ? (
          <div className="wishes-loading">
            <div className="wishes-loading-heart">
              <FaHeart />
            </div>
            <p>Đang mở cuốn sổ yêu thương...</p>
            <span>Chờ chúng mình một chút nhé!</span>
          </div>
        ) : wishes.length > 0 ? (
          <>
            {/* SLIDER */}
            <motion.div
              className="wishes-slider-area"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
            >
              <div className="wishes-slider-topline">
                <span>MESSAGES FROM OUR LOVED ONES</span>
                <span className="wishes-live-indicator">
                  <i />
                  LOVE NOTES
                </span>
              </div>

              <Swiper
                modules={[Autoplay]}
                onSwiper={handleSwiper}
                onSlideChange={handleSlideChange}
                slidesPerView="auto"
                centeredSlides
                spaceBetween={22}
                loop={wishes.length > 2}
                speed={850}
                grabCursor
                watchSlidesProgress
                autoplay={{
                  delay: 4000,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                className="wishes-swiper"
              >
                {wishes.map((item, index) => {
                  const isAttend = item.attend === "Có tham dự";

                  return (
                    <SwiperSlide
                      key={item.id || `${item.name}-${index}`}
                      className="wishes-swiper-slide"
                    >
                      <article className="wish-letter-card">
                        {/* CARD TOP */}
                        <div className="wish-letter-top">
                          <span className="wish-letter-label">
                            A LITTLE NOTE
                          </span>

                          <span className="wish-letter-number">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>

                        {/* DECORATIVE QUOTE */}
                        <div className="wish-letter-quote">
                          <FaQuoteLeft />
                        </div>

                        {/* MESSAGE */}
                        <div className="wish-letter-message">
                          <p>{item.message}</p>
                        </div>

                        {/* SEPARATOR */}
                        <div className="wish-letter-divider">
                          <span />
                          <FaHeart />
                          <span />
                        </div>

                        {/* AUTHOR */}
                        <div className="wish-letter-author">
                          <div className="wish-author-avatar">
                            {item.name.charAt(0).toUpperCase()}
                          </div>

                          <div className="wish-author-info">
                            <strong>{item.name}</strong>

                            <span
                              className={`wish-author-status ${
                                isAttend
                                  ? "wish-status-attend"
                                  : "wish-status-message"
                              }`}
                            >
                              {isAttend ? (
                                <>
                                  <FaCheckCircle />
                                  Sẽ tham dự
                                </>
                              ) : (
                                <>
                                  <FaHeart />
                                  Gửi lời chúc
                                </>
                              )}
                            </span>
                          </div>
                        </div>

                        {/* CARD BOTTOM */}
                        <div className="wish-letter-bottom">
                          <span>WITH LOVE</span>
                          <HiSparkles />
                        </div>

                        <div className="wish-letter-watermark">H & T</div>
                      </article>
                    </SwiperSlide>
                  );
                })}
              </Swiper>

              {/* SLIDER CONTROLS */}
              <div className="wishes-slider-controls">
                <button
                  type="button"
                  className="wishes-control-btn"
                  onClick={handlePrevious}
                  aria-label="Lời chúc trước"
                >
                  <FaChevronLeft />
                </button>

                <div className="wishes-slider-progress">
                  <span className="wishes-current-number">
                    {String(Math.min(activeIndex + 1, totalWishes)).padStart(
                      2,
                      "0",
                    )}
                  </span>

                  <div className="wishes-progress-track">
                    <motion.div
                      className="wishes-progress-fill"
                      animate={{
                        width: `${
                          totalWishes
                            ? ((activeIndex + 1) / totalWishes) * 100
                            : 0
                        }%`,
                      }}
                      transition={{ duration: 0.35 }}
                    />
                  </div>

                  <span className="wishes-total-number">
                    {String(totalWishes).padStart(2, "0")}
                  </span>
                </div>

                <button
                  type="button"
                  className="wishes-control-btn wishes-play-btn"
                  onClick={toggleAutoplay}
                  aria-label={
                    isPlaying
                      ? "Tạm dừng tự động chạy"
                      : "Tiếp tục tự động chạy"
                  }
                >
                  {isPlaying ? <FaPause /> : <FaPlay />}
                </button>

                <button
                  type="button"
                  className="wishes-control-btn"
                  onClick={handleNext}
                  aria-label="Lời chúc tiếp theo"
                >
                  <FaChevronRight />
                </button>
              </div>

              <p className="wishes-slider-hint">
                <FaHeart />
                <span>
                  Những lời chúc sẽ lần lượt được gửi đến hai chúng mình
                </span>
              </p>
            </motion.div>
          </>
        ) : (
          /* EMPTY STATE */
          <motion.div
            className="wishes-empty-state"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="wishes-empty-icon">
              <FaEnvelopeOpenText />
            </div>
            <h3>Cuốn sổ vẫn đang chờ...</h3>
            <p>
              Những lời chúc yêu thương sẽ được lưu giữ tại đây. Hãy là người
              đầu tiên gửi lời chúc cho chúng mình nhé!
            </p>
            <FaHeart className="wishes-empty-heart" />
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default Wishes;
