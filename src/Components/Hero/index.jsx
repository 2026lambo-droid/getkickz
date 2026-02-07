import React, { useState } from "react";
import { Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { Link } from "react-router-dom";
import { EffectCube } from "swiper/modules";
import { Icon } from "@iconify/react/dist/iconify.js";

const ShieldCheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2L4 5v6.09c0 4.52 2.9 8.62 7.2 9.65a3 3 0 001.6 0c4.3-1.03 7.2-5.13 7.2-9.65V5l-8-3zm-2 11.59l-2.3-2.3 1.4-1.4.9.9 3.7-3.7 1.4 1.4-5.1 5.1z" />
  </svg>
);
const TruckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3V10l-3-2zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
  </svg>
);
const LockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
  </svg>
);

const TRUST_ICONS = {
  "fa6-solid:shield-check": ShieldCheckIcon,
  "fa6-solid:truck-fast": TruckIcon,
  "fa6-solid:lock": LockIcon,
};

const ArrowIcon = () => (
  <svg width={16} height={16} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M15.3846 0H0.615385C0.275692 0 0 0.275692 0 0.615385C0 0.955077 0.275692 1.23077 0.615385 1.23077H13.8988L0.180308 14.9495C-0.06 15.1898 -0.06 15.5794 0.180308 15.8197C0.300615 15.94 0.457846 16 0.615385 16C0.772923 16 0.930461 15.94 1.05046 15.8197L14.7692 2.10092V15.3846C14.7692 15.7243 15.0449 16 15.3846 16C15.7243 16 16 15.7243 16 15.3846V0.615385C16 0.275692 15.7243 0 15.3846 0Z" fill="currentColor" />
  </svg>
);
export default function HeroSection({ data }) {
  const [currentSlide, setCurrentSlide] = useState(1);

  return (
    <>
      <section className="cs_hero cs_style_1 cs_heading_bg cs_white_color">
        <div className="container">
          <div className="cs_hero_in">
            <div className="cs_hero_text">
              <h1
                className="cs_hero_title cs_fs_100 cs_bold cs_mb_12 cs_white_color wow fadeInUp"
                data-aos="fade-up"
                style={{ letterSpacing: "-0.02em" }}
                dangerouslySetInnerHTML={{ __html: data.title }}
              />

              <p
                className="cs_hero_subtitle cs_fs_20 cs_mb_32 cs_opacity_7_5"
                dangerouslySetInnerHTML={{ __html: data.subtitle }}
              ></p>

              <div className="cs_hero_btns">
                <Link
                  to={data.btnUrl1}
                  data-aos="fade-right"
                  className="cs_btn cs_style_1 cs_bold cs_heading_color cs_white_bg wow fadeInLeft"
                >
                  {data.btnText1}
                </Link>
                <Link
                  to={data.btnUrl2}
                  data-aos="fade-left"
                  className="cs_btn cs_style_2 cs_bold cs_white_color wow fadeInRight"
                >
                  {data.btnText2}
                </Link>
              </div>
            </div>
            <div
              className="cs_hero_funfact_wrap wow fadeInRight"
              data-aos="fade-left"
            >
              <div className="cs_hero_funfact">
                <h3
                  className="cs_fs_24 cs_bold cs_white_color mb-0"
                  dangerouslySetInnerHTML={{ __html: data.funfact.number }}
                />
                <p
                  className="cs_fs_20 cs_white_color cs_opacity_7_5 cs_mb_16"
                  dangerouslySetInnerHTML={{ __html: data.funfact.text }}
                ></p>

                {data.funfact.trustIndicators && (
                  <div style={{ marginTop: "20px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    {data.funfact.trustIndicators.map((item, index) => {
                      const IconComponent = TRUST_ICONS[item.icon];
                      return (
                        <div
                          key={index}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            fontSize: "14px",
                            opacity: 0.95,
                          }}
                        >
                          <span style={{ color: "white", flexShrink: 0, lineHeight: 0 }}>
                            {IconComponent ? <IconComponent /> : <Icon icon={item.icon} width={16} height={16} style={{ color: "white" }} />}
                          </span>
                          <span className="cs_white_color" style={{ fontSize: "14px", lineHeight: "1.4" }}>
                            {item.text}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
            <div className="cs_hero_box wow fadeInUp" data-aos="fade-up">
              <div className="cs_hero_box_icon cs_mb_29 cs_hero_box_icon_accent">
                <Icon icon="fa6-solid:bolt" width={28} height={28} aria-hidden="true" />
              </div>
              <h3
                className="cs_hero_box_title cs_fs_24 cs_mb_12 cs_white_color"
                dangerouslySetInnerHTML={{ __html: data.box.title }}
              ></h3>
              <p
                className="cs_hero_box_subtitle mb-0 cs_opacity_7_5"
                dangerouslySetInnerHTML={{ __html: data.box.subtitle }}
              ></p>
              <Link
                to={data.box.link}
                className="cs_arrow_btn cs_hero_box_btn cs_center cs_heading_bg cs_white_color"
                aria-label="View drops"
              >
                <ArrowIcon />
              </Link>
            </div>
          </div>
        </div>
        <div className="cs_hero_bg">
          <div className="cs_slider cs_style_1">
            <Swiper
              modules={[Pagination, EffectCube]}
              loop={true}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              speed={1000}
              pagination={{
                clickable: true,
                el: ".cs_pagination_1_list",

                renderBullet: function (index, className) {
                  return `<li class="${className}" role="presentation" style="margin: 0;">
                            <button type="button" style="z-index: 1; background-color: white;">${
                              index + 1
                            }</button>
                          </li>`;
                },
              }}
              onSlideChange={(swiper) => setCurrentSlide(swiper.realIndex + 1)}
              className="cs_slider_wrapper"
            >
              {data.backgrounds.map((src, index) => (
                <SwiperSlide key={index}>
                  <div className="cs_slide">
                    <img
                      className="cs_hero_bg_in cs_bg_filed"
                      src={src}
                      alt="GetKickz streetwear and sneakers"
                      style={{
                        width: "100%",
                        objectFit: "cover",
                        objectPosition: "center",
                        position: "absolute",
                        top: 0,
                        left: 0,
                        zIndex: -1,
                      }}
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            {/* Pagination */}
            <div className="cs_pagination_1_wrap">
              <div className="container">
                <div
                  className="cs_pagination_1_in"
                  style={{
                    backgroundColor: "transparent",
                    pointerEvents: "auto",
                  }}
                >
                  <div className="cs_slider_number cs_style_1 cs_white_color cs_bold">
                    <>
                      <span className="cs_current_number" data-number="${i}">
                        <span>0{currentSlide}</span>
                      </span>{" "}
                      <span className="cs_slider_number_seperator" />{" "}
                      <span
                        className="cs_total_numbers"
                        data-number="${slick.slideCount}"
                      >
                        <span>0{data.backgrounds.length}</span>
                      </span>
                    </>
                  </div>
                  <div
                    className="cs_pagination cs_style_1"
                    style={{
                      position: "relative",
                      pointerEvents: "auto",
                    }}
                  >
                    <ul className="cs_pagination_1_list" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
