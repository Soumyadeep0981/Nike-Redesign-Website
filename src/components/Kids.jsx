import React, { useState, useRef } from 'react';
import shoe1 from '../assets/kids-shoes/shoe1.avif';
import shoe2 from '../assets/kids-shoes/shoe2.avif';
import shoe3 from '../assets/kids-shoes/shoe3.avif';
import shoe4 from '../assets/kids-shoes/shoe4.avif';
import shoe5 from '../assets/kids-shoes/shoe5.avif';
import shoe6 from '../assets/kids-shoes/shoe6.avif';
import shoe7 from '../assets/kids-shoes/shoe7.avif';
import KidsRunning from '../assets/kids/running.avif';
import KidsStellar from '../assets/kids/stellar.avif';
import KidsBron from '../assets/kids/bron.avif';
import { Link, useLocation } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import Navbar from './Navbar';
import KidsShoeSlider from './KidsShoeSlider';
import NbaBanner from './NbaBanner';
import KidsTshirtSlider from './KidsTshirtSlider';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';


import KidBanner from '../assets/ad-banner/kids-banner.png';
import KidsTshirtBanner from '../assets/ad-banner/kids-tshirtBanner.png'; // New import for kids-tshirtBanner.png

const kidsBannersData = [
  {
    id: 'kid-banner-main',
    image: KidBanner,
    title: 'For the Next Generation',
    description: 'Equip the young champions with the best gear. Performance, comfort, and style for every game.',
    link: '/kids-shoes'
  },
  {
    id: 'kid-tshirt-banner',
    image: KidsTshirtBanner,
    title: 'Cool Tees for Cool Kids',
    description: 'Discover our latest collection of comfortable and stylish kids\' t-shirts.',
    link: '/kids-tshirts'
  }
];

export const kidsProducts = [
  { id: 'ks1', name: 'Nike Air Max 1', image_url: shoe1, price: 120, category: 'Lifestyle', colour: 'White', gender: 'Kids', discount: 10 },
  { id: 'ks2', name: 'Jordan 1 Mid', image_url: shoe2, price: 110, category: 'Basketball', colour: 'Black', gender: 'Kids' },
  { id: 'ks3', name: 'Nike Dunk Low', image_url: shoe3, price: 100, category: 'Lifestyle', colour: 'Blue', gender: 'Kids', discount: 20 },
  { id: 'ks4', name: 'Nike Air Force 1', image_url: shoe4, price: 90, category: 'Lifestyle', colour: 'White', gender: 'Kids' },
  { id: 'ks5', name: 'Nike Revolution 6', image_url: shoe5, price: 65, category: 'Running', colour: 'Pink', gender: 'Kids' },
  { id: 'ks6', name: 'Nike Court Borough', image_url: shoe6, price: 75, category: 'Lifestyle', colour: 'Black', gender: 'Kids', discount: 15 },
  { id: 'ks7', name: 'Nike Flex Runner 2', image_url: shoe7, price: 55, category: 'Running', colour: 'Red', gender: 'Kids' },
  { id: 'ks8', name: 'Nike Air Max 270', image_url: shoe1, price: 130, category: 'Lifestyle', colour: 'Black', gender: 'Kids' },
  { id: 'ks9', name: 'Jordan Zion 2', image_url: shoe2, price: 120, category: 'Basketball', colour: 'White', gender: 'Kids' },
  { id: 'ks10', name: 'Nike Blazer Mid \'77', image_url: shoe3, price: 85, category: 'Lifestyle', colour: 'White', gender: 'Kids' },
  { id: 'ks11', name: 'Nike Star Runner 3', image_url: shoe4, price: 60, category: 'Running', colour: 'Blue', gender: 'Kids' },
  { id: 'ks12', name: 'Nike Waffle One', image_url: shoe5, price: 95, category: 'Lifestyle', colour: 'Yellow', gender: 'Kids' },
  { id: 'ks13', name: 'Nike Free Run 5.0', image_url: shoe6, price: 100, category: 'Running', colour: 'Grey', gender: 'Kids' },
  { id: 'ks14', name: 'Nike Air Zoom Pegasus 39', image_url: shoe7, price: 120, category: 'Running', colour: 'Green', gender: 'Kids' }
];

const Kids = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation(); // Added to pass to Navbar

  return (
    <div className="bg-gray-100 font-sans">
      <div className="fixed top-0 left-0 w-full z-50 bg-gray-800/80 backdrop-blur-md shadow-lg">
        <div className="w-full mx-auto bg-gray-800 px-4 sm:px-6 lg:px-8">
          <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} isSearchOpen={isSearchOpen} setIsSearchOpen={setIsSearchOpen} />
        </div>
      </div>

      <div className={isSearchOpen ? 'pt-0' : 'pt-16'}>
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={0} // No space between slides for a seamless banner look
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{
            delay: 2500, // Faster transition delay
            disableOnInteraction: false,
          }}
          loop={true}
          className="w-full h-[30rem] md:h-[40rem]" // Full width, height similar to JordanBanner
        >
          {kidsBannersData.map((banner) => (
            <SwiperSlide key={banner.id}>
              <div
                className="relative bg-cover bg-center h-full w-full"
                style={{ backgroundImage: `url(${banner.image})` }}
              >
                <div className="absolute inset-0 bg-black opacity-40"></div>
                <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center p-4">
                  <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight uppercase [text-shadow:_2px_2px_4px_rgb(0_0_0_/_50%)]">
                    {banner.title}
                  </h2>
                  <p className="mt-4 text-lg md:text-xl max-w-2xl [text-shadow:_1px_1px_2px_rgb(0_0_0_/_50%)]">
                    {banner.description}
                  </p>
                  <Link
                    to={banner.link}
                    className="mt-8 inline-block bg-white text-gray-900 font-bold py-3 px-8 rounded-full uppercase tracking-wider hover:bg-gray-200 transition-colors duration-300 shadow-lg hover:shadow-xl"
                  >
                    Shop Now
                  </Link>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* "PlayOn" Section */}
        <div className="text-center py-12 md:py-20 bg-gray-100">
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 uppercase tracking-tighter [text-shadow:_2px_2px_4px_rgb(0_0_0_/_10%)]">
            Play On
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-xl mx-auto">
            Give them the gear that never stops.
          </p>
          <Link
            to="/kids-shoes"
            className="mt-8 inline-block bg-gray-900 text-white font-bold py-3 px-10 rounded-full uppercase tracking-wider hover:bg-gray-700 transition-colors duration-300 shadow-lg hover:shadow-xl"
          >
            Shop Now
          </Link>
        </div>
        <KidsShoeSlider/>

        {/* Ready, Set, Run! Section */}
        <div className="py-12 md:py-20 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 uppercase tracking-tighter">
              Ready, Set, Run!
            </h2>
          </div>
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={20}
            slidesPerView={1.2} 
            centeredSlides={true}
            pagination={{ clickable: true }}
            className=" max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 md:hidden"
          >
            <SwiperSlide>
              <Link to="/kids-running" md:hidden className="group text-center block">
                <div className="md:hidden w-full h-[57vh] bg-gray-200 rounded-lg overflow-hidden">
                  <img src={KidsRunning} alt="Kid's Running Shoes" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <h3 className="mt-4 md:hidden text-xl font-bold text-gray-800">kid's running</h3>
              </Link>
            </SwiperSlide>
            <SwiperSlide>
              <Link to="/kids-stellar" className="group text-center block">
                <div className="w-full h-[57vh] md:hidden bg-gray-200 rounded-lg overflow-hidden">
                  <img src={KidsStellar} alt="Nike Stellar Ride" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <h3 className="mt-4 text-xl font-bold md:hidden text-gray-800">nike Stellar Ride</h3>
              </Link>
            </SwiperSlide>
            <SwiperSlide>
              <Link to="/kids-lebron" className="group text-center block">
                <div className="w-full h-[57vh] md:hidden bg-gray-200 rounded-lg overflow-hidden">
                  <img src={KidsBron} alt="LeBron XXIII" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <h3 className="mt-4 md:hidden text-xl font-bold text-gray-800">LeBron XXIII</h3>
              </Link>
            </SwiperSlide>
          </Swiper>

          {/* Desktop View - Flexbox */}
          <div className="mt-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 hidden md:flex justify-center items-start gap-8">
            <Link to="/kids-running" className="group text-center w-full md:w-1/3">
              <div className="w-full h-[57vh] bg-gray-200 rounded-lg overflow-hidden">
                <img src={KidsRunning} alt="Kid's Running Shoes" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-800">kid's running</h3>
            </Link>
            <Link to="/kids-stellar" className="group text-center w-full md:w-1/3">
              <div className="w-full h-[57vh] bg-gray-200 rounded-lg overflow-hidden">
                <img src={KidsStellar} alt="Nike Stellar Ride" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-800">nike Stellar Ride</h3>
            </Link>
            <Link to="/kids-lebron" className="group text-center w-full md:w-1/3">
              <div className="w-full h-[57vh] bg-gray-200 rounded-lg overflow-hidden">
                <img src={KidsBron} alt="LeBron XXIII" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-800">LeBron XXIII</h3>
            </Link>
          </div>
        </div>

        <NbaBanner/>
        <KidsTshirtSlider/>
      </div>
    </div>
  );
};

export default Kids;