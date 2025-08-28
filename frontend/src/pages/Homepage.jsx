import { } from "react";  // hapus useState & useEffect karena tidak dipakai
import Footer from '../components/Footer'
// import { BiSolidChevronsUp } from "react-icons/bi";
import Hero from '../components/Hero'
import Monitor from '../components/Sejarah'
import Navbar from '../components/Navbar'
import Purpose from '../components/Visi'
import Schedule from '../components/Youtube'
import Partner from '../components/Ibadah'
import Testimonial from '../components/Gembala'

function Homepage() {
  return (
    <>
      <main className='relative overflow-x-hidden min-h-screen'>
        <div className='absolute top-0 -left-32 w-[600px] h-[600px] bg-gradient-to-br from-amber-200/90 to-blue-200/80 rounded-full blur-2xl -z-10'></div>
        {/* <div className='fixed right-5 bottom-5 w-20 h-20 bg-amber-100 flex items-center justify-center text-2xl rounded-full hover:shadow-xl cursor-pointer'>
          <BiSolidChevronsUp />
        </div> */}
        <div className='overflow-hidden'>
          <Navbar />
          <Hero />
          <Purpose />
          <Monitor />
          <Schedule />
          <Partner />
          <Testimonial />
          <Footer />
        </div>
      </main>
    </>
  );
};

export default Homepage;
