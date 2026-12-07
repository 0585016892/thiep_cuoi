import React from "react";
import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaClock,
  FaHeart,
} from "react-icons/fa";

import "./WeddingInfo.css";
import ringImage from "../../assets/Bill.png";
const WeddingInfo = ({ weddingParty }) => {
  const { laNhaGai, khaiTiec, cuhanhle } = weddingParty;

  const nhaTrai = {
    className: "groom-family",
    title: "HỌ NHÀ TRAI",
    ong: "Trần Khánh Duy",
    ba: "Nguyễn Thị Thịnh",
    diaChi1: "Thôn 4, xã Vũ Quý, tỉnh Hưng Yên",
    diaChi2: "Thôn Đồng Tâm, xã Vũ An, tỉnh Thái Bình",
  };

  const nhaGai = {
    className: "bride-family",
    title: "HỌ NHÀ GÁI",
    ong: "Nguyễn Ngọc Ánh",
    ba: "Đoàn Thị Thìn",
    diaChi1: "Thôn Ngái Đông, xã Kiến Xương, tỉnh Hưng Yên",
    diaChi2: "Thôn Đông, xã Quang Bình, tỉnh Thái Bình",
  };

  const giaDinh = laNhaGai ? [nhaGai, nhaTrai] : [nhaTrai, nhaGai];

  const thongTinCoDauChuRe = laNhaGai
    ? [
        { role: "ÚT NỮ", name: "Trang Trang" },
        { role: "TRƯỞNG NAM", name: "Khánh Hưng" },
      ]
    : [
        { role: "TRƯỞNG NAM", name: "Khánh Hưng" },
        { role: "ÚT NỮ", name: "Trang Trang" },
      ];

  return (
    <section className="wedding-arch-section">
      <motion.div
        className="arch-card-container"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{
          duration: 1.1,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {/* Decorative border */}
        <div className="arch-inner-border" />

        <div className="wedding-card-decoration">
          <span className="decoration-flower">✿</span>
          <span className="decoration-leaf">❧</span>
        </div>

        {/* HEADER */}
        <motion.div
          className="arch-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <span className="sub-title-tag">THE WEDDING INVITATION</span>

          <h2 className="main-title">Thông Tin Lễ Cưới</h2>

          <div className="header-divider">
            <span className="line" />
            <FaHeart className="divider-heart" />
            <span className="line" />
          </div>
        </motion.div>

        {/* FAMILY INFORMATION */}
        <div className="families-container">
          {giaDinh.map((family, index) => (
            <React.Fragment key={family.className}>
              <motion.div
                className={`family-box ${family.className}`}
                initial={{
                  opacity: 0,
                  x: index === 0 ? -25 : 25,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  delay: 0.3 + index * 0.2,
                }}
              >
                <span className="family-title">{family.title}</span>

                <p className="parents-name">
                  Ông: <strong>{family.ong}</strong>
                </p>

                <p className="parents-name">
                  Bà: <strong>{family.ba}</strong>
                </p>

                <div className="family-locations">
                  <p className="family-location">
                    <FaMapMarkerAlt />
                    <span>{family.diaChi1}</span>
                  </p>

                  <p className="family-location">
                    <FaMapMarkerAlt />
                    <span>{family.diaChi2}</span>
                  </p>
                </div>
              </motion.div>

              {index === 0 && (
                <div className="family-separator">
                  <span />
                  <img src={ringImage} alt="Nhẫn cưới" />
                  <span />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* INVITATION MESSAGE */}
        <motion.div
          className="invitation-message"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.5 }}
        >
          <p>TRÂN TRỌNG BÁO TIN</p>
          <p>LỄ THÀNH HÔN CỦA HAI CON CHÚNG TÔI</p>
        </motion.div>

        {/* COUPLE NAMES */}
        <div className="hero-couple-names">
          {thongTinCoDauChuRe.map((person, index) => (
            <React.Fragment key={person.role}>
              {index === 1 && (
                <motion.span
                  className="couple-ampersand"
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                >
                  &
                </motion.span>
              )}

              <motion.div
                className="person-block"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 1,
                  delay: 0.3 + index * 0.3,
                }}
              >
                <span className="person-role">{person.role}</span>

                <h3 className="person-name">{person.name}</h3>
              </motion.div>
            </React.Fragment>
          ))}
        </div>

        {/* EVENT DETAILS */}
        <motion.div
          className="event-details-card"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <div className="event-ornament">
            <span />
            <FaHeart />
            <span />
          </div>

          <h5>
            TRÂN TRỌNG KÍNH MỜI QUÝ KHÁCH
            <br />
            ĐẾN CHUNG VUI VÀ DÙNG BỮA CƠM THÂN MẬT
            <br />
            CÙNG GIA ĐÌNH CHÚNG TÔI
            <br />
            VÀO LÚC {khaiTiec} SÁNG
          </h5>

          <p className="venue-header">
            {laNhaGai
              ? "LỄ VU QUY CỬ HÀNH  TẠI TƯ GIA NHÀ GÁI"
              : "LỄ THÀNH HÔN CỬ HÀNH TẠI TƯ GIA NHÀ TRAI"}
          </p>

          <div className="event-time-badge">
            <FaClock />
            <span>VÀO LÚC {cuhanhle} SÁNG</span>
          </div>

          {/* WEDDING DATE */}
          <div className="minimal-date-display">
            <div className="date-col weekday-col">CHỦ NHẬT</div>

            <div className="date-col number-col">27</div>

            <div className="date-divider" />

            <div className="date-col month-col">
              <span>THÁNG 12</span>
              <span className="year-sub">2026</span>
            </div>
          </div>

          <div className="lunar-pill">
            <FaCalendarAlt />
            <span>TỨC NGÀY 19 THÁNG 11 NĂM BÍNH NGỌ</span>
          </div>
        </motion.div>

        {/* FOOTER */}
        <div className="wedding-card-footer">
          <FaHeart />
          <span className="wave-text">
            {"THANK YOU FOR BEING PART OF OUR STORY"
              .split("")
              .map((char, index) => (
                <span
                  key={index}
                  className="wave-letter"
                  style={{ animationDelay: `${index * 0.06}s` }}
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
          </span>
          <FaHeart />
        </div>
      </motion.div>
    </section>
  );
};

export default WeddingInfo;
