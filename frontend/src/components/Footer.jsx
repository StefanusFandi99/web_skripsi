import React from 'react'
import { BiLogoFacebookCircle, BiLogoInstagramAlt } from "react-icons/bi";
import { AiFillYoutube } from "react-icons/ai";
import { motion } from 'framer-motion';
import { fadeIn } from '../utils/motion'
import logo from '../assets/logo.png'

const Footer = () => {
    const currentYear = new Date().getFullYear();
    return (
        <motion.footer
            variants={fadeIn('top', 0.2)}
            initial="hidden"
            whileInView="show"
            className='bg-amber-50 mt-8 py-2 md:py-4 flex flex-col gap-2 md:gap-4'
        >
            <motion.div
                variants={fadeIn('top', 0.2)}
                initial="hidden"
                whileInView="show"
                className=' px-4 sm:px-6 lg:px-8 container mx-auto flex flex-col gap-8 sm:flex-row justify-between'
            >
                <div className='flex flex-col gap-2 items-center sm:items-start'>
                    <div className="flex items-center gap-0 cursor-pointer">
                        <img src={logo} alt="GSPDI Filadelfia Suro" className="h-10 w-10 object-cover" />
                    </div>
                    <p>Sosial Media GSPDI Filadelfia Suro</p>
                    <div className='flex gap-2 text-3xl text-gray-700 '>
                        <a href="https://www.instagram.com/gspdi_filadelfiasuro/" className='hover:text-pink-500'><BiLogoInstagramAlt /></a>
                        <a href="https://www.youtube.com/@gspdifiladelfiasuro2515" className='hover:text-red-600'><AiFillYoutube /></a>
                        <a href="https://www.facebook.com/profile.php?id=61575895785881" className='hover:text-blue-600'><BiLogoFacebookCircle /></a>
                    </div>
                </div>
                <div className='flex flex-col sm:flex-row items-center sm:items-start justify-around gap-4 md:gap-20'>
                    <div className='flex flex-col gap-1 items-center sm:items-start'>
                        <p className='font-semibold uppercase'>GSPDI Filadelfia Suro</p>
                        <div className='flex flex-col gap-2 items-center sm:items-start'>
                            <a href='#'>Tentang Kami</a>
                            <a href='#'>Renungan</a>
                            <a href='#'>Jadwal Ibadah</a>
                            <a href='#'>Kontak</a>
                        </div>
                    </div>
                </div>
            </motion.div>

            <motion.div
                variants={fadeIn('top', 0.2)}
                initial="hidden"
                whileInView="show"
                className='text-amber-400 px-4 sm:px-20'
            >
                <hr />
            </motion.div>

            <motion.div
                variants={fadeIn('top', 0.2)}
                initial="hidden"
                whileInView="show"
                className='flex flex-row items-center justify-center gap-1'
            >
                Copyright © GSPDI Filadelfia Suro {currentYear}.
            </motion.div>
        </motion.footer>
    )
}

export default Footer
