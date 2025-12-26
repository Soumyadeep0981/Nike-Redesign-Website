import React from 'react';
import nikeVideo from '../assets/video/nike-video.mp4'; // Adjust the path if necessary

const NewReleaseVideo = ({ cart = [] }) => {
  return (
    <div className="relative w-full h-[60vh] md:h-[75vh] overflow-hidden bg-black">
      <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        src={nikeVideo}
        autoPlay
        loop
        muted
        playsInline
      >
        Your browser does not support the video tag.
      </video>
      {/* Dark Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/40"></div>

      {/* Content over video */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white p-4">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight drop-shadow-lg">
          {cart.length > 0 ? 'Items in Your Cart' : 'Explore New Releases'}
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl drop-shadow-md">
          {cart.length > 0 ? 'You have great taste! Continue shopping or proceed to checkout.' : 'Find the latest styles and innovations from Nike.'}
        </p>
        {/* Display cart items */}
        {cart.length > 0 && (
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {cart.map(item => (
              <img key={item.id} src={item.image_url} alt={item.name} className="h-16 w-16 md:h-20 md:w-20 object-contain bg-white/10 backdrop-blur-sm rounded-lg p-1" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default NewReleaseVideo;