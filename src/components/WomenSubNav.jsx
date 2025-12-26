import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { name: "T-Shirts", path: "/women-tshirts" },
  { name: "Lowers", path: "/women-lower" },
  { name: "Shoes", path: "/women-shoes" },
  { name: "Bags", path: "/women-bags" }
];

const WomenSubNav = () => {
  const location = useLocation();

  return (
    <nav className="mb-8 bg-white p-4 rounded-lg shadow">
      <ul className="flex flex-wrap justify-center gap-4 md:gap-6">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <li key={item.name}>
              <Link to={item.path} className={`font-semibold transition-colors pb-1 border-b-2 ${isActive ? 'text-pink-600 border-pink-500' : 'text-gray-700 border-transparent hover:text-pink-600 hover:border-pink-500'}`}>
                {item.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default WomenSubNav;