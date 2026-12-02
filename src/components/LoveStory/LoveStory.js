import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaHeart,
  FaRing,
  FaCompass,
  FaStar,
  FaFeatherAlt,
  FaChevronDown,
} from "react-icons/fa";
import "./LoveStory.css";

const stories = [
  {
    num: "01",
    icon: <FaCompass />,
    year: "18 . 03 . 2022",
    title: "Lần Đầu Gặp Gỡ",
    subtitle: "A beautiful beginning",
    desc: "Một buổi tối rất bình thường, cả hai vô tình gặp nhau trong một quán nước nhỏ. Chẳng ai ngờ rằng ly nước hôm ấy lại là khởi đầu cho một câu chuyện dài thật đẹp. Từ vài câu hỏi thăm xã giao, chúng mình nói chuyện quên cả giờ về — như thể đã quen nhau từ rất lâu rồi vậy.",
  },
  {
    num: "02",
    icon: <FaHeart />,
    year: "22 . 05 . 2022",
    title: "Lời Tỏ Tình",
    subtitle: "The moment we fell in love",
    desc: "Sau những ngày nhắn tin tới khuya, những lần quan tâm vụng về và vô số cái cớ để được gặp nhau… cuối cùng Khánh Hưng cũng lấy hết can đảm để nói lời yêu. Không cần hoa hay điều gì quá lớn lao, chỉ cần một câu 'Hay mình yêu nhau nhé?' cũng đủ khiến trái tim ai đó rung động mãi về sau.",
  },
  {
    num: "03",
    icon: <FaStar />,
    year: "2023 - 2025",
    title: "Những Năm Tháng Đồng Hành",
    subtitle: "Growing together",
    desc: "Chúng mình cùng nhau đi qua rất nhiều điều nhỏ bé trong cuộc sống — những buổi cà phê quen thuộc, những lần giận hờn trẻ con, những chuyến đi ngắn ngày và cả những lúc mệt mỏi nhất. Càng trưởng thành, cả hai càng hiểu rằng tình yêu không chỉ là rung động, mà còn là sự kiên nhẫn và cùng nhau cố gắng mỗi ngày.",
  },
  {
    num: "04",
    icon: <FaRing />,
    year: "18 . 03 . 2026",
    title: "Ngày Dạm Ngõ",
    subtitle: "Two families, one promise",
    desc: "Sau 4 năm kể từ lần đầu gặp gỡ, chúng mình chính thức đưa câu chuyện tình yêu ấy về với gia đình hai bên. Một ngày thật đặc biệt — không còn là hai người yêu nhau đơn thuần nữa, mà là hai gia đình cùng ngồi lại, cùng vun vén cho một tương lai mang tên 'chúng ta'.",
  },
  {
    num: "05",
    icon: <FaHeart />,
    year: "27 . 12 . 2026",
    title: "Ngày Chung Đôi",
    subtitle: "Forever starts here",
    desc: "Và rồi ngày hạnh phúc nhất cũng đến. Sau tất cả những yêu thương, chờ đợi và đồng hành, Khánh Hưng & Trang Trang chính thức nắm tay nhau bước sang một chương mới của cuộc đời — nơi mỗi ngày thức dậy đều có nhau bên cạnh.",
    featured: true,
  },
];

function LoveStory() {
  const [activeStory, setActiveStory] = useState(0);

  const toggleStory = (index) => {
    setActiveStory((current) => (current === index ? null : index));
  };

  return (
    <section className="love-story-section" id="love-story">
      <div className="story-background-glow story-glow-top" />
      <div className="story-background-glow story-glow-bottom" />

      <div className="story-content-wrapper">
        {/* HEADER */}
        <motion.header
          className="love-story-header"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="story-eyebrow">
            <span />
            OUR LOVE STORY
            <span />
          </span>

          <h2 className="story-main-title">
            Hành Trình <em>Yêu Thương</em>
          </h2>

          <div className="story-title-divider">
            <span />
            <FaHeart />
            <span />
          </div>

          <p className="story-introduction">
            Mỗi dấu mốc là một kỷ niệm,
            <br className="story-desktop-break" />
            mỗi kỷ niệm là một phần trong câu chuyện của chúng mình.
          </p>
        </motion.header>

        {/* ACCORDION */}
        <div className="love-story-accordion">
          {stories.map((item, index) => {
            const isOpen = activeStory === index;

            return (
              <motion.article
                key={item.num}
                className={`story-accordion-item ${
                  isOpen ? "is-open" : ""
                } ${item.featured ? "is-featured" : ""}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
              >
                <button
                  type="button"
                  className="story-accordion-trigger"
                  onClick={() => toggleStory(index)}
                  aria-expanded={isOpen}
                  aria-controls={`story-content-${item.num}`}
                >
                  <span className="story-accordion-number">{item.num}</span>

                  <span className="story-accordion-icon">{item.icon}</span>

                  <span className="story-accordion-heading">
                    <span className="story-accordion-date">
                      <FaFeatherAlt />
                      {item.year}
                    </span>

                    <span className="story-accordion-title">{item.title}</span>

                    <span className="story-accordion-subtitle">
                      {item.subtitle}
                    </span>
                  </span>

                  {item.featured && (
                    <span className="story-featured-tag">OUR BIG DAY</span>
                  )}

                  <span className="story-accordion-arrow">
                    <FaChevronDown />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`story-content-${item.num}`}
                      className="story-accordion-content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        height: {
                          duration: 0.4,
                          ease: [0.16, 1, 0.3, 1],
                        },
                        opacity: { duration: 0.25 },
                      }}
                    >
                      <div className="story-accordion-content-inner">
                        <div className="story-content-divider">
                          <span />
                          <FaHeart />
                          <span />
                        </div>

                        <p>{item.desc}</p>

                        {item.featured && (
                          <div className="story-final-signature">
                            <FaHeart />
                            <span>Khánh Hưng & Trang Trang</span>
                            <FaHeart />
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>

        {/* FOOTER */}
        <motion.div
          className="love-story-footer"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <FaHeart />
          <p>And our story continues...</p>
        </motion.div>
      </div>
    </section>
  );
}

export default LoveStory;
