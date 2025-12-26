
import nikeSneaker from '../assets/ad-banner/nike-sneakers.jpg';
import nike35 from '../assets/ad-banner/nike-35.jpg';
import nikeVapour from '../assets/ad-banner/nikee-vapour.jpg';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';

const ShopBy = () => {
  // Create a separate ref and inView state for each element
  const { ref: leftRef, inView: isLeftInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const { ref: topRightRef, inView: isTopRightInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
    delay: 200, // Add a small delay for a staggered effect
  });

  const { ref: bottomRightRef, inView: isBottomRightInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
    delay: 300, // Add a slightly longer delay
  });

  return (
   
    <div className="main container mx-auto p-4 md:p-8">
      <div className='py-8'><h3 className='text-5xl font-bold'>Shop By Advertisement</h3></div> 
      <div className="flex flex-col md:flex-row items-center justify-center gap-8">
        {/* Left Column */}
        <Link to="/nike-sneakers"
          ref={leftRef}
          className={`left-div w-full md:w-1/2 rounded-lg overflow-hidden shadow-lg transition-all duration-700 ease-out hover:scale-105 hover:shadow-2xl cursor-pointer ${isLeftInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
        >
          <img src={nikeSneaker} alt="Nike Sneakers shoes advertisement" className="w-full h-full object-cover" />
        </Link>

        {/* Right Column */}
        <div className="right-div w-full md:w-1/2 flex flex-col gap-8">
          <Link to="/coming-soon"
            ref={topRightRef}
            className={`top-div rounded-lg overflow-hidden shadow-lg transition-all duration-700 ease-out hover:scale-105 hover:shadow-2xl cursor-pointer ${isTopRightInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
          >
            <img src={nike35} alt="Nike Collection sale advertisement" className="w-full h-full object-cover" />
          </Link>
          
          <Link to="/nike-vapour"
            ref={bottomRightRef}
            className={`bottom-div rounded-lg overflow-hidden shadow-lg transition-all duration-700 ease-out hover:scale-105 hover:shadow-2xl cursor-pointer ${isBottomRightInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
          >
            <img src={nikeVapour} alt="Nike Vapour Edge Pro advertisement" className="w-full h-full object-cover" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ShopBy
