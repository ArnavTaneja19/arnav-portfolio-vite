import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

export default function Education() {
    return (
        <section className="Education" id="Education">
            <div className="max-width">
                <h2 className="title">My Education</h2>

                <Swiper
                    modules={[Autoplay, Pagination]}
                    spaceBetween={20}
                    slidesPerView={1}
                    autoplay={{ delay: 2500, disableOnInteraction: false }}
                    pagination={{ clickable: true }}
                    breakpoints={{
                        600: { slidesPerView: 2 },
                        1000: { slidesPerView: 3 }
                    }}
                >
                    <SwiperSlide>
                        <div className="card">
                            <div className="box">
                                <div className="text">
                                    Sep 2023 – Present <br />
                                    Diploma in Computer Systems <br />
                                    Loyalist College, Toronto, Canada
                                </div>
                                <p>CGPA – 8.4</p>
                            </div>
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div className="card">
                            <div className="box">
                                <div className="text">
                                    Aug 2020 – Mar 2022 <br />
                                    Intermediate <br />
                                    Guru Gobind Singh Sr. Sec School, India
                                </div>
                                <p>Score – 71%</p>
                            </div>
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div className="card">
                            <div className="box">
                                <div className="text">
                                    Apr 2019 – Mar 2020 <br />
                                    SSC <br />
                                    Ryan International School, India
                                </div>
                                <p>Score – 84%</p>
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>
        </section>
    );
}
