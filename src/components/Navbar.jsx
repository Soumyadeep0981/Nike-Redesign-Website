 
import { useState, useEffect, useRef } from 'react';
import { Search, ShoppingCart, LayoutGrid, ChevronDown, Package, Gem, Users, Baby, User, ShoppingBag, UserPlus, LogIn, Edit, Truck, Heart } from 'lucide-react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { useCart } from './CartContext';
import nikeLogo from '../assets/nikelogo.png';
import SearchOverlay from './SearchOverlay'; 

// This array holds the data for our navigation links.
const navLinks = [
  { 
    title: 'Product', 
    icon: <Package size={20} />,
    submenu: [
      { title: 'New Releases', href: '/new-releases' },
      { title: "Men's T-Shirts", href: '/mens-tshirts' },
      { title: "Men's Shoes", href: '/shop-mens' },
      { title: "Jordan Collection", href: '/jordan-collection' },
      { title: "Women's Collection", href: '/women-tshirts' },
    ] 
  },
  { title: 'Kids Collections', href: '/kids', icon: <Baby size={20} /> },
  { title: 'Accessories', href: '/sports-bands', icon: <Gem size={20} /> },
  { title: 'Community', href: '/community', icon: <Users size={20} /> },
  
];

const Navbar = ({ searchQuery, setSearchQuery, isSearchOpen, setIsSearchOpen, onProductSelect }) => {
  // State to manage the visibility of the product dropdown menu.
  const [openDropdown, setOpenDropdown] = useState(null);
  // State to hold the list of recent searches.
  const [recentSearches, setRecentSearches] = useState([]);
  // State to manage the open mobile submenu.
  const [openMobileSubmenu, setOpenMobileSubmenu] = useState(null);
  // A ref to the dropdown element to detect clicks outside of it.
  const productDropdownRef = useRef(null);
  const profileDropdownRef = useRef(null);
  // Using the CartContext to get the number of items in the cart.
  const { cartItems } = useCart();

  // Calculate the total number of items in the cart.
  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // This effect runs once when the component mounts to load recent searches from localStorage.
  useEffect(() => {
    const stored = localStorage.getItem('recentSearches');
    // Only set recent searches if the component is mounted and the search overlay is not open
    // to prevent unnecessary re-renders when the overlay is being opened/closed.
    if (stored && !isSearchOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRecentSearches(JSON.parse(stored));
    }
  }, [isSearchOpen]);

  /**
   * Adds a new search query to the recent searches history.
   */
  const addSearchToHistory = (query) => {
    const cleaned = (query || "").trim();
    if (!cleaned) return;

    const newHistory = [
      cleaned,
      ...recentSearches.filter(item => item.toLowerCase() !== cleaned.toLowerCase())
    ].slice(0, 5);

    setRecentSearches(newHistory);
    localStorage.setItem('recentSearches', JSON.stringify(newHistory));
  };

  // This effect adds an event listener to close the product dropdown when clicking outside of it.
  useEffect(() => {
    const handleClickOutside = (e) => {
      // If the click is on a link inside a dropdown, don't close it, let the navigation happen.
      if (e.target.closest('a')) {
        return;
      }

      if (productDropdownRef.current && !productDropdownRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }

      if (profileDropdownRef.current && !profileDropdownRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

 return (
    <div className="relative animate-fade-in-down">
      <header className="flex justify-between items-center py-2 md:py-4 text-white">
        {/* Logo */}
        <Link to="/" className="flex items-center cursor-pointer">
          <img src={nikeLogo} alt="Nike Logo" className="w-24 h-auto" />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-6 lg:space-x-8 text-base lg:text-lg font-semibold">
          {navLinks.map(item =>
            item.submenu ? (
              <div key={item.title} className="relative" ref={productDropdownRef}>
                <button onClick={() => setOpenDropdown(openDropdown === 'product' ? null : 'product')}
                  className="flex items-center space-x-1 relative after:content-[''] after:absolute after:left-0 after:bottom-[-2px] after:w-0 after:h-[2px] after:bg-white after:transition-all after:duration-300 hover:after:w-full">
                  <span className='hidden xl:inline-block'>{item.title}</span>
                  <ChevronDown size={16} className={`${openDropdown === 'product' ? 'rotate-180' : ''} transition-transform`} />
                </button>

                {/* The dropdown menu itself, shown conditionally */}
                {openDropdown === 'product' && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-48 bg-white text-gray-800 rounded-md shadow-lg py-2 z-30 animate-fade-in-fast ">
                    {item.submenu.map(subItem => (
                      <Link key={subItem.title} to={subItem.href}
                        className="block px-4 py-2 hover:bg-gray-100">{subItem.title}</Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link key={item.title} to={item.href}
                className="relative after:content-[''] after:absolute after:left-0 after:bottom-[-2px] after:w-0 after:h-[2px] after:bg-white after:transition-all hover:after:w-full">
                <span className='hidden md:inline-block'>{item.title}</span>
              </Link>
            )
          )}
        </nav>

        {/* Right-side icons: Search, Cart, etc. */}
        <div className="flex items-center space-x-4 sm:space-x-6">
          <Search size={20} className="cursor-pointer" onClick={() => setIsSearchOpen(true)} />
          <Link to="/cart" className="relative">
            <ShoppingCart size={20} />
            {totalCartItems > 0 && (
              <span className="absolute -top-2 -right-3 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center border-2 border-gray-800">
                {totalCartItems}
              </span>
            )}
          </Link>

          <div className="relative" ref={profileDropdownRef}>
            <button onClick={() => setOpenDropdown(openDropdown === 'profile' ? null : 'profile')} className="cursor-pointer">
              <User size={20} />
            </button>
            {openDropdown === 'profile' && (
              <div className="absolute top-full right-0 mt-3 w-60 bg-white text-gray-800 rounded-md shadow-lg py-2 z-30 animate-fade-in-fast">
                <Link to="/your-account" className="flex items-center px-4 py-2 hover:bg-gray-100"><User size={16} className="mr-3" />Your account</Link>
                <Link to="/cart" className="flex items-center px-4 py-2 hover:bg-gray-100"><ShoppingBag size={16} className="mr-3" />Your order</Link>
                <hr className="my-2" />
                <Link to="/signup" className="flex items-center px-4 py-2 hover:bg-gray-100"><UserPlus size={16} className="mr-3" />Sign Up</Link>
                <Link to="/signin" className="flex items-center px-4 py-2 hover:bg-gray-100"><LogIn size={16} className="mr-3" />Sign In</Link>
                <hr className="my-2" />
                <Link to="/edit-profile" className="flex items-center px-4 py-2 hover:bg-gray-100"><Edit size={16} className="mr-3" />Edit Profile Details</Link>
                <Link to="/track-order" className="flex items-center px-4 py-2 hover:bg-gray-100"><Truck size={16} className="mr-3" />Track Your Order</Link>
                <Link to="/wishlist" className="flex items-center px-4 py-2 hover:bg-gray-100"><Heart size={16} className="mr-3" />Your Wishlist</Link>
              </div>
            )}
          </div>

        </div>
      </header>

      {/* Mobile-only Navigation Bar */}
      <nav className="md:hidden flex flex-col items-center py-2 text-white text-sm font-medium bg-black/20 backdrop-blur-sm">
        <div className="flex justify-around w-full">
          {navLinks.map(item => (
            <div key={item.title} className="relative flex flex-col items-center">
              {item.submenu ? (
                <button onClick={() => setOpenMobileSubmenu(openMobileSubmenu === item.title ? null : item.title)} className="flex flex-col items-center space-y-1">
                  {item.icon}
                  <span>{item.title}</span>
                </button>
              ) : (
                <Link to={item.href || '#'} className="flex flex-col items-center space-y-1">
                  {item.icon}
                  <span>{item.title}</span>
                </Link>
              )}
            </div>
          ))}
        </div>
        {openMobileSubmenu && (
          <div className="w-full bg-black/50 mt-2 p-2 rounded-md">
            <ul className="flex flex-col items-center space-y-2">
              {navLinks.find(item => item.title === openMobileSubmenu)?.submenu.map(subItem => (
                <li key={subItem.title}><Link to={subItem.href} className="block py-1 px-4 hover:bg-gray-700 rounded-md">{subItem.title}</Link></li>
              ))}
            </ul>
          </div>
        )}
      </nav>

      {/* The Search Overlay is now its own component */}
      <SearchOverlay
        isSearchOpen={isSearchOpen}
        setIsSearchOpen={setIsSearchOpen}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        addSearchToHistory={addSearchToHistory}
        recentSearches={recentSearches}
        setRecentSearches={setRecentSearches}
        onProductSelect={onProductSelect}
      />
    </div>
  );
};

Navbar.propTypes = {
  searchQuery: PropTypes.string,
  setSearchQuery: PropTypes.func.isRequired,
  isSearchOpen: PropTypes.bool.isRequired,
  setIsSearchOpen: PropTypes.func.isRequired,
  onProductSelect: PropTypes.func,
};

export default Navbar;
