import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

import pagem from '../assets/Pagem.jpeg'
import bugem from '../assets/Bugem.jpeg'

import { BiLeftArrowAlt, BiRightArrowAlt } from "react-icons/bi";
import { motion } from 'framer-motion';
import { fadeIn } from '../utils/motion'

//   testimonials section
const testimonials = [
    {
        id: 1,
        name: "Pdt. Petrus Herry, S.Th",
        image: pagem,   // ✅ cukup panggil langsung
    },
    {
        id: 2,
        name: "Pdm. Ester Endah, S.Th",
        image: bugem,   // ✅ diganti sesuai gambar yang benar
    },
];

const Testimonial = () => {
    return (
        <section
            id='testimonials'
            className='py-5 px-4 max-w-6xl mx-auto flex flex-col gap-4'
        >
            {/* Judul */}
            <motion.div
                variants={fadeIn('down', 0.2)}
                initial="hidden"
                whileInView="show"
                className='flex flex-col gap-2 items-center justify-center'
            >
                <h2 className='font-bold text-2xl uppercase text-center'>Gembala</h2>
                <p className='text-md text-gray-500'>GSPDI Filadelfia Suro</p>
            </motion.div>

            {/* Swiper */}
            <motion.div
                variants={fadeIn('top', 0.2)}
                initial="hidden"
                whileInView="show"
                className='relative'
            >
                <Swiper
                    navigation={{
                        nextEl: '.swiper-btn-next-custom',
                        prevEl: '.swiper-btn-prev-custom',
                    }}
                    spaceBetween={30}
                    pagination={{ clickable: true }}
                    breakpoints={{
                        '@0.00': {
                            slidesPerView: 1,
                            spaceBetween: 10,
                        },
                        '@0.75': {
                            slidesPerView: 2,
                            spaceBetween: 20,
                        },
                        '@1.00': {
                            slidesPerView: 3,
                            spaceBetween: 40,
                        },
                    }}
                    modules={[Navigation]}
                    className="testimonial_swiper"
                >
                    {testimonials.map((testimonial, index) => (
                        <SwiperSlide key={index}>
                            <div className='flex flex-col items-center justify-center gap-4 p-6 h-full bg-white rounded-xl shadow'>
                                {/* Foto Gembala */}
                                <div className="flex justify-center">
                                    <img
                                        src={testimonial.image}
                                        alt={testimonial.name}
                                        className="w-32 h-32 object-cover rounded-full mx-auto border-4 border-amber-400 shadow-md"
                                    />
                                </div>
                                {/* Nama */}
                                <div className='text-lg font-bold text-blue-600 text-center'>
                                    {testimonial.name}
                                </div>
                                {/* (Opsional) Deskripsi */}
                                {testimonial.text && (
                                    <div className='text-center text-gray-600'>
                                        {testimonial.text}
                                    </div>
                                )}
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* Navigator */}
                <div className='flex justify-center gap-4 mt-8'>
                    <button className='swiper-btn-prev-custom w-12 h-12 rounded-full bg-amber-500 text-white sm:text-black sm:bg-white border-gray-200 flex items-center justify-center sm:hover:bg-amber-500 hover:text-white transition-all duration-200 cursor-pointer'>
                        <BiLeftArrowAlt className='size-6' />
                    </button>
                    <button className='swiper-btn-next-custom w-12 h-12 rounded-full bg-amber-500 text-white sm:text-black sm:bg-white border-gray-200 flex items-center justify-center sm:hover:bg-amber-500 hover:text-white transition-all duration-200 cursor-pointer'>
                        <BiRightArrowAlt className='size-6' />
                    </button>
                </div>
            </motion.div>
        </section>
    )
}

export default Testimonial
