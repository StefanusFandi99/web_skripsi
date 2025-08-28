import ScheduleImg from '../assets/stats.webp'
import { TbArrowBigRightLinesFilled } from "react-icons/tb";
import { motion } from 'framer-motion';
import { fadeIn } from '../utils/motion'

const Schedule = () => {
    return (
        <section className='max-w-6xl mx-auto px-4 py-2 sm:py-4 md:py-8 lg:py-16'>
            <div className='flex flex-col lg:flex-row items-center justify-center gap-12 '>
            <motion.iframe
  variants={fadeIn('right', 0.2)}
  initial="hidden"
  whileInView="show"
  width="1920"
  height="500"
  src="https://www.youtube.com/embed/5x_jKi9RrQ4?si=4gAPs5OaTCT3kgpu"
  title="YouTube video player"
  frameBorder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  referrerPolicy="strict-origin-when-cross-origin"
  allowFullScreen
  className="rounded-xl shadow-lg"
/>

                <motion.div
                    variants={fadeIn('left', 0.2)}
                    initial="hidden"
                    whileInView="show"

                    className='flex flex-col gap-4 justify-start items-start'>
                    <p className='uppercase text-amber-600'>Streaming</p>
                    <h2 className='text-blue-500 font-bold text-2xl capitalize'>GSPDI Filadelfia Suro</h2>
                    <p className='text-gray-500'>Kami mengucapkan selamat datang dan selamat beribadah, secara khusus bagi yang baru pertama kali hadir. Jangan sungkan, saudara adalah keluarga kami.
                        Selamat beribadah, Tuhan Yesus Memberkati</p>
                    <a href='https://www.youtube.com/@gspdifiladelfiasuro2515' className='flex justify-center items-center gap-2'>
                        <p className='uppercase text-amber-600 font-semibold'>Youtube GSPDI Filadelfia Suro</p>
                        <TbArrowBigRightLinesFilled className='text-amber-600' />
                    </a>
                </motion.div>
            </div>
        </section>
    )
}

export default Schedule