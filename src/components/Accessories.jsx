import React from 'react'
import SportsWatch from '../assets/nike-watches/nike-watch7.jpg';
import SportsBand from '../assets/sports-band/sport-band3.avif';
import Equipment from '../assets/guards/nike-guard10.avif';
import WalletBelt from '../assets/nike-belts/belt12.avif';

export const Accessories = () => {
  const products = [
    {
      name: "Sports Bands",
      image: SportsBand,
      link: "/sports-bands" // Placeholder link
    },
    {
      name: "Sports Watches",
      image: SportsWatch,
      link: "/sports-watches" // Placeholder link
    },
    {
      name: "Sports Equipments",
      image: Equipment,
      link: "/sports-equipments" // Placeholder link
    },
    {
      name: "Wallets and Belts",
      image: WalletBelt,
      link: "/sports-equipments" // Placeholder link
    },
  ];

  return (
    <div className="py-12 bg-gray-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-10 border-l-4 border-blue-500 pl-4">
          Sports Accessories
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <a key={index} href={product.link} className="group block bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
              <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded-t-lg transition-transform duration-300 ease-in-out group-hover:scale-105" />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-center text-gray-800">{product.name}</h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
