import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./MusicPlayer.css";

// Assets
import leafLeft from "../../assets/Phuong.webp";
import leafRight from "../../assets/Phuong2.webp";
import anhphongbilopduoi from "../../assets/envelope.webp";
import anhphongbiloptren from "../../assets/envelope-cut.webp";
import flower2 from "../../assets/flower2.webp";
import guestFrame from "../../assets/guest-frame.webp";

import { layKhach } from "../../api/guestApi";

const PLAYLIST = ["/music/vaycuoi.mp3", "/music/perfect.mp3"];

function MusicPlayer() {
  const audioRef = useRef(null);

  const [opened, setOpened] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [cardExited, setCardExited] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);

  const [tenKhach, setTenKhach] = useState("");
  const [dangTaiKhach, setDangTaiKhach] = useState(true); // Mặc định là true để kiểm tra ID trước

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const guestId = params.get("guest");

    if (!guestId) {
      setDangTaiKhach(false);
      return;
    }

    setDangTaiKhach(true);

    layKhach(guestId)
      .then((data) => {
        if (data && data.thanhCong && data.khach) {
          setTenKhach(data.khach.hoTen || "");
        }
      })
      .catch((error) => {
        console.error("Lỗi lấy khách mời:", error);
      })
      .finally(() => {
        setDangTaiKhach(false);
      });
  }, []);

  const handleEnded = () => {
    const nextIndex = (currentTrackIndex + 1) % PLAYLIST.length;
    setCurrentTrackIndex(nextIndex);
  };

  useEffect(() => {
    if (playing && audioRef.current) {
      audioRef.current.play().catch((err) => {
        console.log("Lỗi tự động phát bài tiếp theo:", err);
      });
    }
  }, [currentTrackIndex, playing]);

  const handleOpen = async () => {
    if (dangTaiKhach || isOpening) return;

    setIsOpening(true);
    setTimeout(() => setCardExited(true), 400);
    setTimeout(() => setOpened(true), 1850);

    try {
      if (audioRef.current) {
        await audioRef.current.play();
        setPlaying(true);
      }
    } catch (err) {
      console.log("Không thể tự động phát nhạc:", err);
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play();
      setPlaying(true);
    }
  };

  const guestName = tenKhach || "Quý Khách";

  return (
    <>
      <AnimatePresence>
        {!opened && (
          <motion.section
            className="invite-screen"
            aria-label="Thiệp cưới Khánh Hưng và Trang Trang"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: "easeInOut" }}
          >
            <div
              className={`envelope-container ${cardExited ? "card-exited" : ""}`}
            >
              <div className="envelope-art">
                <img
                  src={anhphongbilopduoi}
                  alt=""
                  width="496"
                  height="500"
                  className="envelope-img back-layer"
                />
                <img
                  src={flower2}
                  alt=""
                  width="811"
                  height="1938"
                  className="envelope-img back-flower"
                />

                <div className="invitation-card-wrapper">
                  <div className="invitation-card">
                    <img className="leaf-decor left" src={leafLeft} alt="" />
                    <img className="leaf-decor right" src={leafRight} alt="" />

                    <div className="card-content">
                      <p className="save-the-date">SAVE THE DATE</p>
                      <h1 className="couple-name">
                        <span className="first-name">Khánh Hưng</span>
                        <span className="ampersand">&</span>
                        <span className="first-name">Trang Trang</span>
                      </h1>

                      <p className="invitation-text">
                        Đến dự bữa tiệc thân mật mừng ngày chung đôi của chúng
                        mình
                      </p>

                      <div className="date-time">
                        <p>27 / 12 / 2026</p>
                        <span className="dot" aria-hidden="true"></span>
                        <p>CHỦ NHẬT</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lop3-phongbi">
                  <img
                    src={anhphongbiloptren}
                    alt=""
                    width="545"
                    height="376"
                    className="envelope-img front-layer"
                  />

                  <div className="guest-section">
                    <p className="invite-label">Trân trọng kính mời</p>
                    <div className="guest-name-frame" aria-live="polite">
                      <img
                        src={guestFrame}
                        alt=""
                        width="496"
                        height="106"
                        className="guest-frame-image"
                      />

                      <AnimatePresence mode="wait">
                        {dangTaiKhach ? (
                          <motion.div
                            className="guest-loading-box"
                            key="loading"
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <span
                              className="guest-spinner"
                              aria-hidden="true"
                            ></span>
                            <p className="loading-text">
                              Đang viết tên khách...
                            </p>
                          </motion.div>
                        ) : (
                          <motion.h2
                            className={`guest-name-display ${
                              guestName.length > 24 ? "long-name" : ""
                            }`}
                            key="content"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.3 }}
                          >
                            {guestName}
                          </motion.h2>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="invite-open"
                disabled={dangTaiKhach || isOpening}
                onClick={handleOpen}
              >
                {isOpening ? "Đang mở thiệp..." : "Chạm để mở thiệp"}
              </button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Audio Element */}
      <audio
        ref={audioRef}
        src={PLAYLIST[currentTrackIndex]}
        onEnded={handleEnded}
      />

      {opened && (
        <button
          type="button"
          className={`music-toggle-btn ${playing ? "playing" : ""}`}
          aria-label={playing ? "Tạm dừng nhạc" : "Phát nhạc"}
          onClick={toggleMusic}
        >
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </button>
      )}
    </>
  );
}

export default MusicPlayer;
