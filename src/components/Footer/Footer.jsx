import React from "react";
import { motion } from "framer-motion";
import {
  CalendarDays,
  MapPin,
  Sparkles,
  Heart,
  Shirt,
  Clock3,
  ArrowUpRight,
  Church,
  Flower2,
  Gem,
} from "lucide-react";

import "./Footer.css";

export default function FooterWedding({ weddingParty: thongTin }) {
  const { laNhaGai } = thongTin;

  return (
    <footer className="wedding-footer" id="wedding-footer">
      {/* DECORATIVE BACKGROUND */}
      <div className="footer-bg-circle footer-bg-circle-1" />
      <div className="footer-bg-circle footer-bg-circle-2" />
      <div className="footer-bg-glow" />

      <div className="footer-container">
        {/* CLOSING HEADER */}
        <motion.div
          className="footer-hero"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="footer-ornament">
            <span />
            <Flower2 size={17} />
            <span />
          </div>

          <span className="footer-eyebrow">THE BEGINNING OF FOREVER</span>

          <h2 className="footer-couple-name">
            Khánh Hưng
            <span className="footer-ampersand">&</span>
            Trang Trang
          </h2>

          <p className="footer-hero-description">
            Hai trái tim, một hành trình.
            <br />
            Một lời hứa, một mái nhà.
          </p>

          <div className="footer-date-seal">
            <CalendarDays size={16} />
            <span>27 . 12 . 2026</span>
          </div>
        </motion.div>

        {/* WEDDING QUOTE */}
        <motion.div
          className="footer-scripture"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <Gem size={18} />
          <p>
            {laNhaGai ? (
              "“Hạnh phúc là có nhau trong những ngày bình dị nhất.”"
            ) : (
              <>
                “Sự gì Thiên Chúa đã kết hợp,
                <br />
                loài người không được phân ly.”
              </>
            )}
          </p>
          {!laNhaGai && <span>MATTHÊU 19:6</span>}
        </motion.div>

        {/* MAIN CONTENT */}
        <div className="footer-main-grid">
          {/* EVENT INFORMATION */}
          <motion.div
            className="footer-event-panel"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="footer-section-heading">
              <span className="footer-section-kicker">WEDDING INFORMATION</span>
              <h3>Ngày vui của chúng mình</h3>
              <p>Những thông tin dành riêng cho bạn</p>
            </div>

            {/* DATE */}
            <div className="footer-info-card">
              <div className="footer-info-icon">
                <CalendarDays size={20} />
              </div>

              <div className="footer-info-content">
                <span className="footer-info-label">THỜI GIAN</span>
                <h4>Chủ Nhật, 27 Tháng 12, 2026</h4>

                <div className="footer-time-list">
                  <div>
                    <Clock3 size={13} />
                    <span>Đón khách</span>
                    <strong>{thongTin.donKhach}</strong>
                  </div>

                  <div>
                    <Church size={13} />
                    <span>Khai tiệc</span>
                    <strong>{thongTin.khaiTiec}</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* LOCATION */}
            <div className="footer-info-card">
              <div className="footer-info-icon">
                <MapPin size={20} />
              </div>

              <div className="footer-info-content">
                <span className="footer-info-label">ĐỊA ĐIỂM</span>
                <h4>{thongTin.tenDiaDiem}</h4>
                <p>{thongTin.diaChi}</p>
              </div>
            </div>

            {/* DRESS CODE */}
            <div className="footer-info-card">
              <div className="footer-info-icon">
                <Shirt size={20} />
              </div>

              <div className="footer-info-content">
                <span className="footer-info-label">DRESS CODE</span>
                <h4>Elegant & Graceful</h4>
                <p>Be · Trắng kem · Xanh Sage</p>

                <div className="footer-color-palette">
                  <span className="dress-color dress-beige" />
                  <span className="dress-color dress-cream" />
                  <span className="dress-color dress-sage" />
                  <span className="dress-color dress-burgundy" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* MAP */}
          <motion.div
            className="footer-map-column"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="footer-map-heading">
              <div>
                <span className="footer-section-kicker">
                  FIND OUR CELEBRATION
                </span>
                <h3>Đường đến ngày vui</h3>
              </div>

              <span className="footer-map-pin">
                <MapPin size={18} />
              </span>
            </div>

            <div className="footer-map-card">
              <div className="footer-map-frame">
                <iframe
                  title="Địa điểm tổ chức tiệc cưới"
                  src={thongTin.mapEmbed}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="footer-map-caption">
                <div className="footer-map-address">
                  <MapPin size={16} />
                  <div>
                    <strong>{thongTin.tenDiaDiem}</strong>
                    <span>{thongTin.diaChi}</span>
                  </div>
                </div>

                <a
                  href={thongTin.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-map-button"
                >
                  <span>Chỉ đường</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>

            <div className="footer-map-note">
              <Sparkles size={15} />
              <span>
                Chúng mình rất mong được đón tiếp bạn trong ngày đặc biệt này.
              </span>
            </div>
          </motion.div>
        </div>

        {/* THANK YOU */}
        <motion.div
          className="footer-thankyou"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="footer-thankyou-ornament">
            <span />
            <Heart size={17} />
            <span />
          </div>

          <h3>Cảm ơn vì đã đến bên chúng mình</h3>

          <p>
            Sự hiện diện và những lời chúc phúc của bạn
            <br />
            chính là món quà quý giá nhất trong ngày vui này.
          </p>

          <div className="footer-signature">
            <span>With love,</span>
            <strong>Khánh Hưng & Trang Trang</strong>
          </div>
        </motion.div>

        {/* BOTTOM */}
        <div className="footer-bottom">
          <div className="footer-bottom-line" />

          <div className="footer-bottom-content">
            <span>27 . 12 . 2026</span>

            <div className="footer-bottom-heart">
              Made with <Heart size={12} fill="currentColor" /> by
              <strong>Khánh Hưng</strong>
            </div>

            <span>FOREVER & ALWAYS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
