/* eslint-disable no-unused-vars */
import React, { useState } from "react";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Navbar from "./components/Navbar";
import Community from "./components/Community";
import CartPage from "./components/CartPage";
import ShopMens from "./components/ShopMens";
import NikeSneakers from "./components/NikeSneakers";
import MensTshirts from "./components/MensTshirts";
import MensLowerpant from "./components/MensLowerpant";
import Bags from "./components/Bags";
import NikeShoesGloves from "./components/NikeShoesGloves";
import NikeBottles from "./components/NikeBottles";
import NikeJacket from "./components/NikeJacket";
import ScrollToTop from "./components/ScrollToTop";
import NewReleases from "./components/NewReleases";
import JordanCollection from "./components/JordanCollection";
import JordanShoesCollection from "./components/JordanShoesCollection";
import JordanLowerpant from "./components/JordanLowerpant";
import JordanTshirts from "./components/JordanTshirts";
import JordanBottle from "./components/JordanBottle";
import SportsBand from "./components/SportsBand";
import NikeWatches from "./components/NikeWatches";
import SportsEquipments from "./components/SportsEquipments";
import YourAccount from "./components/YourAccount";

//Women Section Import
import WomenShoes from "./components/WomenShoes";
import WomenTshirt from "./components/WomenTshirt";
import WomenLower from "./components/WomenLower";
import WomenBags from "./components/WomenBags";
import Hero from "./components/Hero";
//Kids Section Import
import Kids from "./components/Kids";
import KidsShoes from "./components/KidsShoes";
import KidsTshirts from "./components/KidsTshirts";
import KidsJoggersPant from "./components/KidsJoggersPant";
import KidsRunning from "./components/KidsRunning";
import KidsStellar from "./components/KidsStellar";
import LeBron from "./components/LeBron";
import Footer from "./components/Footer";

//Footer Files
import Member from "./components/footer-files/Member";
import Feedback from "./components/footer-files/Feedback";
import OrderStatus from "./components/footer-files/OrderStatus";
import Delivery from "./components/footer-files/Delivery";
import Returns from "./components/footer-files/Returns";
import PaymentOption from "./components/footer-files/PaymentOption";
import ContactUs from "./components/footer-files/ContactUs";
import TermsOfSale from "./components/footer-files/TermsOfSale";
import Guides from "./components/footer-files/Guides";
import PrivacyPolicy from "./components/footer-files/PrivacyPolicy";

import News from "./components/About/News"
import Careers from "./components/About/Careers";
import Investor from "./components/About/Investor";
import Sustainability from "./components/About/Sustainability";

import NikeVapour from "./components/NikeVapour";
import ComingSoon from "./components/ComingSoon";

import SignIn from "./components/SignIn";
import SignUp from "./components/SignUp";
import Wishlist from "./components/Wishlist";
import TrackOrder from "./components/TrackOrder";
import EditProfile from "./components/EditProfile";


const AnimatedRoutes = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const navBarProps = {
    searchQuery,
    setSearchQuery,
    isSearchOpen,
    setIsSearchOpen,
  };

  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Hero />} />
        <Route path="/community" element={<Community />} />
        <Route path="/new-releases" element={<NewReleases />} />
        <Route path="/nike-sneakers" element={<NikeSneakers />} />
        <Route path="/shop-mens" element={<ShopMens />} />
        <Route path="/mens-tshirts" element={<MensTshirts />} />
        <Route path="/mens-lowerpant" element={<MensLowerpant />} />
        <Route path="/bags" element={<Bags />} />
        <Route path="/nike-waterbottle" element={<NikeBottles />} />
        <Route  path="/nike-footballer-shoes-gloves" element={<NikeShoesGloves />} />
        <Route path="/nike-jackets" element={<NikeJacket />} />
        <Route path="/jordan-collection/*" element={<JordanCollection />} />
        <Route path="/jordan-collection/shoes" element={<JordanShoesCollection />}/>
        <Route path="/jordan-collection/lowerpants" element={<JordanLowerpant />}/>
        <Route path="/jordan-collection/tshirts" element={<JordanTshirts />} />
        <Route path="/jordan-collection/bottles" element={<JordanBottle />} />
        <Route path="/sports-bands" element={<SportsBand />} />
        <Route path="/smart-watches" element={<NikeWatches />} />
        <Route path="/sports-equipments" element={<SportsEquipments />} />
        <Route path="/your-account" element={<YourAccount />} />


        // Women Section Routes
        <Route path="/women-shoes" element={<WomenShoes />} />
        <Route path="/women-tshirts" element={<WomenTshirt />} />
        <Route path="/women-lower" element={<WomenLower />} />
        <Route path="/women-bags" element={<WomenBags />} />
        //kids section routes
        <Route path="/kids" element={<Kids />} />
        <Route path="/kids-shoes" element={<KidsShoes />} />
        <Route path="/kids-tshirts" element={<KidsTshirts />} />
        <Route path="/kids-joggers-pant" element={<KidsJoggersPant />} />
        <Route path="/kids-running" element={<KidsRunning />} />
        <Route path="/kids-stellar" element={<KidsStellar />} /> {/* This route makes the new page accessible */}
        <Route path="/kids-lebron" element={<LeBron />} />

        // Footer Routes
        <Route path="/member" element={<Member />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/delivery" element={<Delivery />} />
        <Route path="/returns" element={<Returns />} />
        <Route path="/payment-options" element={<PaymentOption />} />
        <Route path="/order-status" element={<OrderStatus />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/terms-of-sale" element={<TermsOfSale />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/news" element={<News />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/investors" element={<Investor />} />
        <Route path="/sustainability" element={<Sustainability />} />

        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/track-order" element={<TrackOrder />} />
        <Route path="/edit-profile" element={<EditProfile />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/nike-vapour" element={<NikeVapour />} />
        <Route path="/coming-soon" element={<ComingSoon />} />
        <Route path="/guides" element={<Guides />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <>
      <ScrollToTop />
      <AnimatedRoutes />
      <Footer />
    </>
  );
}

export default App;
