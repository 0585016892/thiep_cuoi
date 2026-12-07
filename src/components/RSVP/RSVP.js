import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FaPaperPlane,
  FaUser,
  FaPenFancy,
  FaCalendarCheck,
  FaCheckCircle,
} from "react-icons/fa";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";
import "./RSVP.css";

// Import các API từ guestApi
import { layKhach, xacNhanThamDu, capNhatGhiChu } from "../../api/guestApi";

function RSVP() {
  // ======================
  // LẤY ID KHÁCH TỪ URL (?guest=ID)
  // ======================
  const guestId = new URLSearchParams(window.location.search).get("guest");

  console.log("RSVP Component Rendered. Guest ID:", guestId);

  const [khachInfo, setKhachInfo] = useState(null);
  const [dangTaiKhach, setDangTaiKhach] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    attend: "Có tham dự",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  // ======================
  // LẤY THÔNG TIN KHÁCH MỜI TỪ GUEST API
  // ======================
  useEffect(() => {
    if (!guestId) return;

    const fetchKhachData = async () => {
      try {
        setDangTaiKhach(true);
        const res = await layKhach(guestId);

        if (res?.thanhCong && res?.khach) {
          const dataKhach = res.khach;
          setKhachInfo(dataKhach);
          setFormData((prev) => ({
            ...prev,
            name: dataKhach.hoTen || dataKhach.tenKhach || "",
          }));
        } else if (res?.hoTen || res?.tenKhach) {
          setKhachInfo(res);
          setFormData((prev) => ({
            ...prev,
            name: res.hoTen || res.tenKhach || "",
          }));
        }
      } catch (error) {
        console.error("Lỗi khi lấy thông tin khách mời:", error);
      } finally {
        setDangTaiKhach(false);
      }
    };

    fetchKhachData();
  }, [guestId]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ======================
  // LOADING POPUP (SAGE THEME)
  // ======================
  const showLoadingPopup = () => {
    Swal.fire({
      html: `
        <div class="sage-popup-wrapper">
          <div class="sage-loader-pulse">🌿</div>
          <h2 class="popup-heading">Đang gửi lời chúc 💌</h2>
          <p class="popup-subtext">
            Khánh Hưng & Trang Trang đang lắng nghe lời chúc từ bạn...
          </p>
        </div>
      `,
      background: "#fdfcf9",
      showConfirmButton: false,
      allowOutsideClick: false,
      customClass: {
        popup: "editorial-sage-popup",
      },
    });
  };

  // ======================
  // SUBMIT HANDLER
  // ======================
  const handleSubmit = async (e) => {
    e.preventDefault();

    const laKhachMoi = Boolean(guestId);
    const tenNguoiGui = formData.name.trim();
    const loiChuc = formData.message.trim();

    // Kiểm tra họ tên
    if (!tenNguoiGui) {
      Swal.fire({
        html: `
        <div class="sage-popup-wrapper">
          <div class="error-icon-badge">🍃</div>
          <h2 class="popup-heading">Chưa nhập họ tên</h2>
          <p class="popup-subtext">Vui lòng nhập tên của bạn.</p>
        </div>
      `,
        background: "#fdfcf9",
        confirmButtonText: "Đã hiểu",
        customClass: {
          popup: "editorial-sage-popup",
          confirmButton: "sage-popup-btn error-btn",
        },
      });
      return;
    }

    // Kiểm tra lời chúc
    if (!loiChuc) {
      Swal.fire({
        html: `
        <div class="sage-popup-wrapper">
          <div class="error-icon-badge">🍃</div>
          <h2 class="popup-heading">Chưa gửi lời chúc</h2>
          <p class="popup-subtext">
            Hãy để lại một lời chúc dành cho dâu rể nhé ❤️
          </p>
        </div>
      `,
        background: "#fdfcf9",
        confirmButtonText: "Đã hiểu",
        customClass: {
          popup: "editorial-sage-popup",
          confirmButton: "sage-popup-btn error-btn",
        },
      });
      return;
    }

    setLoading(true);
    showLoadingPopup();

    try {
      const giaTriXacNhan = laKhachMoi
        ? formData.attend === "Có tham dự"
          ? "Có"
          : "Không"
        : "";

      if (laKhachMoi) {
        // =====================================
        // TRƯỜNG HỢP 1: KHÁCH MỜI CÓ ID
        // =====================================

        // 1. Cập nhật xác nhận tham dự
        const resultXacNhan = await xacNhanThamDu(guestId, giaTriXacNhan);

        if (resultXacNhan?.thanhCong === false) {
          throw new Error(
            resultXacNhan.thongBao || "Cập nhật xác nhận thất bại.",
          );
        }

        // 2. Lưu lời chúc vào ghi chú khách mời
        await capNhatGhiChu(guestId, loiChuc);
      } else {
        // =====================================
        // TRƯỜNG HỢP 2: KHÁCH LẠ KHÔNG CÓ ID
        // =====================================

        // Chỉ lưu lời chúc, không xác nhận tham dự
        const resultLoiChuc = await xacNhanThamDu("", "", loiChuc, tenNguoiGui);

        if (!resultLoiChuc || resultLoiChuc.thanhCong !== true) {
          throw new Error(resultLoiChuc?.thongBao || "Lưu lời chúc thất bại.");
        }
      }

      // =====================================
      // GỬI EMAIL THÔNG BÁO
      // =====================================
      try {
        await emailjs.send(
          "service_tuayi7m",
          "template_u5jkivi",
          {
            name: tenNguoiGui,
            attend: laKhachMoi
              ? formData.attend
              : "Khách gửi lời chúc phúc (không có ID)",
            message: loiChuc,
            guestId: guestId || "Khách truy cập tự do",
            xacNhan: laKhachMoi ? giaTriXacNhan : "Không áp dụng",
          },
          "zRoDm7uaLucckV6vI",
        );
      } catch (emailError) {
        console.warn("EmailJS Service Warning:", emailError);
      }

      Swal.close();

      // =====================================
      // THÔNG BÁO THÀNH CÔNG
      // =====================================
      Swal.fire({
        html: `
        <div class="sage-popup-wrapper">
          <div class="success-icon-badge">🌿</div>
          <span class="popup-tag">WEDDING WISHES</span>

          <h2 class="popup-heading">
            Cảm ơn ${tenNguoiGui} rất nhiều!
          </h2>

          <p class="popup-subtext">
            ${
              laKhachMoi
                ? formData.attend === "Có tham dự"
                  ? `Lời chúc ý nghĩa của bạn đã được trao tận tay<br/>
                     <strong>Khánh Hưng & Trang Trang</strong> ❤️`
                  : `Dù không thể tham dự, dâu rể vẫn trân trọng
                     tình cảm quý báu từ bạn ❤️`
                : `Lời chúc phúc của bạn đã được gửi đến<br/>
                   <strong>Khánh Hưng & Trang Trang</strong> ❤️`
            }
          </p>

          <div class="popup-divider"></div>

          <span class="popup-note">
            Xin chân thành cảm ơn tình cảm và sự yêu thương
            mà bạn dành cho hai chúng mình ✨
          </span>
        </div>
      `,
        background: "#fdfcf9",
        confirmButtonText: "Đóng",
        customClass: {
          popup: "editorial-sage-popup",
          confirmButton: "sage-popup-btn",
        },
      });

      // Reset form
      setFormData((prev) => ({
        ...prev,
        attend: "Có tham dự",
        message: "",
      }));
    } catch (error) {
      console.error("RSVP ERROR:", error);
      Swal.close();

      Swal.fire({
        html: `
        <div class="sage-popup-wrapper">
          <div class="error-icon-badge">🍃</div>
          <h2 class="popup-heading">Gửi chưa thành công</h2>
          <p class="popup-subtext">
            Có vẻ đường truyền mạng gặp chút trở ngại.<br/>
            Bạn vui lòng thử lại sau giây lát nhé!
          </p>
        </div>
      `,
        background: "#fdfcf9",
        confirmButtonText: "Thử lại",
        customClass: {
          popup: "editorial-sage-popup",
          confirmButton: "sage-popup-btn error-btn",
        },
      });
    } finally {
      setLoading(false);
    }
  };

  // ANIMATIONS
  const containerVars = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  };

  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="sage-rsvp-section">
      {/* Background Soft Glows */}
      <div className="rsvp-glow glow-left"></div>
      <div className="rsvp-glow glow-right"></div>

      <div className="rsvp-content-wrapper">
        {/* HEADER */}
        <motion.div
          className="editorial-rsvp-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="rsvp-badge">
            <span className="dot"></span>
            <span>RSVP & WEDDING WISHES</span>
            <span className="dot"></span>
          </div>

          <h2 className="rsvp-title">Tham Dự & Gửi Lời Chúc</h2>

          <div className="header-leaf-divider">
            <span className="line"></span>
            <span className="leaf">🌿</span>
            <span className="line"></span>
          </div>

          <p className="rsvp-subtitle">
            {khachInfo ? (
              <>
                Kính gửi{" "}
                <strong>{khachInfo.hoTen || khachInfo.tenKhach}</strong>! Sự
                hiện diện và những lời chúc phúc từ bạn là món quà trân quý nhất
                dành cho chúng mình 🤍
              </>
            ) : (
              "Sự hiện diện và những lời chúc phúc từ bạn là món quà trân quý nhất dành cho chúng mình 🤍"
            )}
          </p>
        </motion.div>

        {/* FORM CONTAINER */}
        <motion.form
          className="editorial-rsvp-card"
          onSubmit={handleSubmit}
          variants={containerVars}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-30px" }}
        >
          {/* NAME INPUT */}
          {/* NAME INPUT */}
          <motion.div className="form-input-group" variants={itemVars}>
            <label
              className="field-label"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span>
                <FaUser className="field-icon" /> Họ và tên của bạn
              </span>

              {khachInfo && (
                <span
                  style={{
                    fontSize: "12px",
                    color: "#2e5b3f",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  <FaCheckCircle /> Khách mời
                </span>
              )}
            </label>

            <div className="input-box-wrapper">
              <input
                type="text"
                name="name"
                placeholder={
                  dangTaiKhach ? "Đang tải thông tin..." : "Nhập tên của bạn..."
                }
                value={formData.name}
                onChange={handleChange}
                disabled={dangTaiKhach}
                required
              />
            </div>
          </motion.div>

          {/* ATTENDANCE SELECT */}
          {/* ATTENDANCE SELECT - CHỈ HIỆN VỚI KHÁCH CÓ ID */}
          {guestId && (
            <motion.div className="form-input-group" variants={itemVars}>
              <label className="field-label">
                <FaCalendarCheck className="field-icon" />
                Bạn sẽ tham dự cùng chúng mình chứ?
              </label>

              <div className="input-box-wrapper">
                <select
                  name="attend"
                  value={formData.attend}
                  onChange={handleChange}
                >
                  <option value="Có tham dự">
                    Có, mình chắc chắn sẽ đến tham dự ✨
                  </option>

                  <option value="Không tham dự">
                    Rất tiếc mình không thể tham dự được
                  </option>
                </select>
              </div>
            </motion.div>
          )}

          {/* MESSAGE TEXTAREA */}
          <motion.div className="form-input-group" variants={itemVars}>
            <label className="field-label">
              <FaPenFancy className="field-icon" /> Lời chúc của bạn
            </label>
            <div className="input-box-wrapper">
              <textarea
                name="message"
                rows="4"
                placeholder="Gửi gắm những lời chúc yêu thương nhất tới Khánh Hưng & Trang Trang..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>
          </motion.div>

          {/* SUBMIT BUTTON */}
          <motion.button
            type="submit"
            className="editorial-submit-btn"
            disabled={loading || dangTaiKhach}
            whileHover={!loading ? { scale: 1.015 } : {}}
            whileTap={!loading ? { scale: 0.97 } : {}}
          >
            <FaPaperPlane className="btn-icon" />

            <span>
              {loading ? "ĐANG GỬI LỜI CHÚC..." : "GỬI LỜI CHÚC PHÚC"}
            </span>
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}

export default RSVP;
