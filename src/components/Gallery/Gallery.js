import React, { useState } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  EffectCoverflow,
  Pagination,
  Navigation,
  Autoplay,
} from "swiper/modules";
import Lightbox from "yet-another-react-lightbox";

// Import CSS của Swiper
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";

import "yet-another-react-lightbox/styles.css";
import "./Gallery.css";
import kiniem1 from "../../assets/anhkiniem/anhcuoi1.jpg";
import kiniem2 from "../../assets/anhkiniem/anhcuoi2.jpg";
import kiniem3 from "../../assets/anhkiniem/anhcuoi3.jpg";
import kiniem4 from "../../assets/anhkiniem/anhcuoi4.jpg";
import kiniem5 from "../../assets/anhkiniem/anhcuoi5.jpg";
import kiniem6 from "../../assets/anhkiniem/anhcuoi6.jpg";
import kiniem7 from "../../assets/anhkiniem/anhcuoi7.JPG";
import kiniem8 from "../../assets/anhkiniem/anhcuoi8.JPG";
import kiniem9 from "../../assets/anhkiniem/anhcuoi50.jpg";
import kiniem10 from "../../assets/anhkiniem/anhcuoi10.jpg";
import kiniem11 from "../../assets/anhkiniem/anhcuoi11.jpg";
import kiniem12 from "../../assets/anhkiniem/anhcuoi12.jpg";
function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  const images = [
    {
      src: kiniem5,
      title: "Bên Nhau Bình Yên",
    },
    {
      src: kiniem2,
      title: "Hành Trình Yêu Thương",
    },
    {
      src: kiniem9,
      title: "Yêu Thương Đong Đầy",
    },
    {
      src: kiniem1,
      title: "Khoảnh Khắc Đáng Nhớ",
    },
    {
      src: kiniem11,
      title: "Hạnh Phúc Giản Đơn",
    },
    {
      src: kiniem7,
      title: "Những Ngày Hạnh Phúc",
    },
    {
      src: kiniem3,
      title: "Ngày Chung Đôi",
    },
    {
      src: kiniem12,
      title: "Mãi Là Nhà Của Nhau",
    },
    {
      src: kiniem6,
      title: "Trọn Vẹn Ước Mơ",
    },
    {
      src: kiniem10,
      title: "Một Đời Có Nhau",
    },
    {
      src: kiniem4,
      title: "Nụ Cười An Yên",
    },
    {
      src: kiniem8,
      title: "Cùng Nhau Viết Tiếp",
    },
  ];
  return (
    <section className="album-gallery-section">
      <div className="album-container">
        {/* Tiêu đề */}
        <motion.div
          className="album-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="rsvp-badge">
            <span className="dot"></span>
            <span>WEDDING GALLERY</span>
            <span className="dot"></span>
          </div>

          <h2 className="wishes-title">ẢNH CƯỚI</h2>
        </motion.div>

        {/* 3D Coverflow Slider */}
        <div className="swiper-coverflow-wrapper">
          <Swiper
            effect={"coverflow"}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={"auto"}
            loop={true}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
            }}
            coverflowEffect={{
              rotate: 0, // Giữ góc nghiêng bằng 0 để ảnh song song
              stretch: -40, // Khoảng cách ép sát các slide vào giữa
              depth: 200, // Độ sâu 3D làm ảnh hai bên chìm về sau
              modifier: 1, // Hệ số nhân độ sâu
              slideShadows: false, // Tắt bóng mặc định của Swiper để dùng shadow mềm tùy chỉnh
            }}
            pagination={{
              clickable: true,
              el: ".custom-swiper-pagination",
            }}
            navigation={{
              nextEl: ".custom-swiper-button-next",
              prevEl: ".custom-swiper-button-prev",
            }}
            modules={[EffectCoverflow, Pagination, Navigation, Autoplay]}
            className="wedding-album-swiper"
          >
            {images.map((img, i) => (
              <SwiperSlide key={i} className="album-slide">
                <div className="slide-card" onClick={() => setLightboxIndex(i)}>
                  <img src={img.src} alt={img.title} loading="lazy" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Nút bấm Prev / Next tròn màu xám đậm */}
          <div className="custom-swiper-button-prev">
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </div>
          <div className="custom-swiper-button-next">
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </div>

          {/* Dấu chấm Pagination bên dưới */}
          <div className="custom-swiper-pagination"></div>
        </div>
      </div>

      {/* Lightbox khi nhấp xem phóng to */}
      <Lightbox
        open={lightboxIndex >= 0}
        close={() => setLightboxIndex(-1)}
        index={lightboxIndex}
        slides={images}
        styles={{
          container: {
            background: "rgba(20, 20, 20, 0.92)",
            backdropFilter: "blur(10px)",
          },
        }}
      />
    </section>
  );
}

export default Gallery;
