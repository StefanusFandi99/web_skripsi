import React from 'react'
import { motion } from 'framer-motion';
import { fadeIn } from '../utils/motion'
import { useNavigate } from "react-router-dom";

const Partner = () => {
    const navigate = useNavigate(); // ✅ harus dipanggil

    //   features section
    const features = [
        {
            img: {
                src: "https://img.icons8.com/ios-filled/50/000000/church.png",
                alt: "Ibadah Pondok Daud"
            },
            title: "Ibadah Pondok Daud",
            description: "Setiap malam Kamis pukul 18.30 - 21.00 WIB",
        },
        {
            img: {
                src: "https://img.icons8.com/ios-filled/50/000000/church.png",
                alt: "Ibadah Youth IM'GO"
            },
            title: "Ibadah Youth IM'GO",
            description: "Setiap malam Sabtu pukul 18.30 - 21.00 WIB",
        },
        {
            img: {
                src: "https://img.icons8.com/ios-filled/50/000000/church.png",
                alt: "Ibadah Raya"
            },
            title: "Ibadah Raya",
            description: "Setiap hari Minggu pukul 08.00 - 10.00 WIB",
        },
        {
            img: {
                src: "https://img.icons8.com/ios-filled/50/000000/church.png",
                alt: "Ibadah Anak"
            },
            title: "Ibadah Anak",
            description: "Setiap hari Minggu pukul 08.00 - 10.00 WIB",
        },
    ]

    return (
        <section className='flex flex-col items-center justify-center gap-8 py-16 px-4 mx-auto'>
            <motion.div
                variants={fadeIn('down', 0.2)}
                initial="hidden"
                whileInView="show"
                className='flex flex-col items-center justify-center gap-2'>
                <h3 className='font-bold text-3xl text-amber-600'>Jadwal Ibadah Sepekan</h3>
                <p className='text-center'>GSPDI Filadelfia Suro</p>
            </motion.div>

            <div className='flex flex-col justify-evenly items-center lg:flex-row gap-4'>
                {features.map((feature, index) => (
                    <motion.div
                        key={index}
                        variants={fadeIn('top', 0.2)}
                        initial="hidden"
                        whileInView="show"
                        className='flex flex-col gap-2 items-center justify-center w-full sm:w-80'
                    >
                        <div
                            className='text-3xl text-center rounded-full p-4 flex items-center justify-center'
                            style={{ backgroundColor: index === 0 ? "#f1eff0" : index === 1 ? "#fee7e7" : "#fff3e4" }}
                        >
                            {feature.img ? (
                                <img
                                    src={feature.img.src}
                                    alt={feature.img.alt}
                                    className="w-12 h-12 object-contain"
                                />
                            ) : (
                                <span>{feature.icon}</span>
                            )}
                        </div>
                        <h3 className='text-center font-bold text-xl'>{feature.title}</h3>
                        <p className='text-center'>{feature.description}</p>
                    </motion.div>
                ))}
            </div>

            <motion.button
                variants={fadeIn("down", 0.2)}
                initial="hidden"
                whileInView="show"
                onClick={() => navigate("/jadwal ibadah")}  // ✅ perbaikan
                className="flex bg-amber-500 px-6 py-2.5 font-bold text-white rounded-full hover:bg-blue-500 transition-all hover:shadow-lg hover:shadow-blue-100 cursor-pointer"
            >
                Jadwal Ibadah Sepekan
            </motion.button>
        </section>
    )
}

export default Partner
