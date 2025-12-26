import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Activity, Trophy, Users, ArrowLeft, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';

// Placeholder images - you can replace these with your actual assets.
// I'm using an existing image for the hero and placeholders for others.
import RunClubImg from '../assets/community/run-club.webp';
import TrainingClubImg from '../assets/community/training-club.avif';
import SNKRSImg from '../assets/community/snkrs-app.avif';
import Story1Img from '../assets/community/story1.webp';
import Story2Img from '../assets/community/story2.avif';

const stories = [
  {
    id: 1,
    image: Story1Img,
    title: "Breaking Barriers in Marathon Running",
    author: "A Story of Human Potential by Eliud Kipchoge",
    content: "The quest to break the two-hour marathon barrier was long considered the final frontier of human distance running, a feat many experts deemed physiologically impossible. It was our generation's four-minute mile. Yet, on a crisp October morning in Vienna, we proved that 'No Human Is Limited.' The INEOS 1:59 Challenge was more than a race; it was a meticulously orchestrated symphony of human potential, scientific innovation, and unwavering belief. Our team selected the Prater park in Vienna for its long, flat straights and protective tree cover, creating a near-perfect environment. The real magic, however, was in the collaboration. A rotating team of 41 of the world's most elite runners, a 'who's who' of track and field, served as my pacemakers. They formed a precise V-shape, a human shield modeled after cycling pelotons and migrating birds, to slice through the air and minimize wind resistance. An electric pace car projected a green laser grid onto the road, a futuristic guide ensuring we never strayed from the daunting required pace of 2:50 per kilometer. The technology extended to my feet, with a prototype of the Nike Alphafly NEXT% shoes, engineered to maximize energy return. But technology and perfect conditions can only take you so far. The true engine was the collective spirit. With every kilometer, I drew energy from the pacemakers who sacrificed their own race to be part of this shared dream, and from the roar of the thousands of fans who lined the course, their cheers a constant source of fuel. In those final moments, as I broke away from the pacemakers and sprinted towards the finish line, I was running on pure belief. Crossing the line in 1:59:40 was not just a personal victory; it was a 'moon landing' moment for our sport, a testament to what humanity can achieve when we unite for a singular goal. It was a message to every person, in every walk of life, that the barriers we perceive are often just illusions waiting to be shattered."
  },
  {
    id: 2,
    image: Story2Img,
    title: "The Art of the Comeback",
    author: "A Story of Resilience by Serena Williams",
    content: "In sports, a career is often defined by championships, but sometimes, it's the comebacks that tell the truest story of an athlete's greatness. My journey has been a series of returns, each one demanding a deeper level of resilience and a redefinition of what it means to be strong. After establishing my presence on the tour, I faced career-threatening injuries and personal losses that forced me away from the court. But the most formidable challenge came in 2011, when a pulmonary embolism left me fighting not just for my career, but for my life. The road back was a grueling, uncertain climb, built on sheer will and a refusal to let my story end there. Yet, that battle was eclipsed by what I faced after the birth of my daughter, Olympia, in 2017. The joy of motherhood was met with a terrifying series of postpartum complications, including another embolism, that required multiple surgeries. I was bedridden for weeks, physically and emotionally drained. The challenge was no longer just about regaining the physical form of a world-class athlete; it was about navigating the profound identity shift of becoming a mother while reclaiming my place at the pinnacle of my sport. There were days of overwhelming exhaustion, when the court felt a million miles away, and the voices of doubt—both internal and external—were deafening. But my love for the game, and the new, powerful inspiration I found in my daughter, became my anchors. I learned to listen to my body in a new way, to celebrate the small victories, and to embrace the vulnerability of the process. Returning to the tour and reaching four Grand Slam finals as a mother was about more than just tennis. It was a statement. It was for every mother who has been told her career is over, for every woman who has had to fight her way back from a setback. My comebacks are a testament to the idea that our greatest adversities can forge our greatest strengths. They are a story of the human spirit's unyielding capacity to overcome, to show up even when it's hard, and to prove, time and again, that we are always stronger than we think."
  }
];

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

// Reusable Card Component for the "Find Your Community" Section
const CommunityCard = ({ image, title, description, buttonText, icon: Icon }) => (
  <motion.div
    variants={fadeInUp}
    className="group relative flex flex-col overflow-hidden rounded-xl bg-gray-50 transition-all hover:shadow-xl"
  >
    <div className="relative h-64 overflow-hidden">
      <img src={image} alt={title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300" />
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-2 rounded-full text-black shadow-sm">
        <Icon size={20} />
      </div>
    </div>
    <div className="flex flex-1 flex-col p-6 md:p-8">
      <h3 className="mb-3 text-xl font-bold uppercase tracking-tight text-gray-900">{title}</h3>
      <p className="mb-6 flex-1 text-base leading-relaxed text-gray-600">{description}</p>
      <button className="group flex items-center text-sm font-bold uppercase tracking-wider text-black transition-colors hover:text-gray-600">
        {buttonText}
        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>
    </div>
  </motion.div>
);

// Reusable Card Component for the Stories Section
const StoryCard = ({ image, title, author, onClick }) => (
  <motion.div
    onClick={onClick}
    variants={fadeInUp}
    className="relative rounded-xl overflow-hidden group h-[400px] flex items-end p-8 text-white shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer"
  >
    <img src={image} alt={title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90" />
    <div className="relative z-10 transform transition-transform duration-300 group-hover:-translate-y-2">
      <h3 className="text-2xl md:text-3xl font-bold leading-tight">{title}</h3>
      <p className="mt-2 text-gray-300">{author}</p>
      <div className="mt-4 flex items-center font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm uppercase tracking-wide">
        Read Story <ArrowRight className="ml-2 h-4 w-4" />
      </div>
    </div>
  </motion.div>
);

const JoinUsForm = ({ onClose }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
    onClick={onClose}
  >
    <motion.div
      initial={{ scale: 0.95, opacity: 0, y: 20 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.95, opacity: 0, y: 20 }}
      transition={{ type: "spring", duration: 0.5 }}
      className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
      onClick={(e) => e.stopPropagation()}
    >
      <button 
        onClick={onClose}
        className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors z-10"
      >
        <X size={20} className="text-gray-500" />
      </button>
      
      <div className="p-8 md:p-10">
        {isSubmitted ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8"
          >
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600">
              <Activity size={40} />
            </div>
            <h2 className="text-3xl font-black uppercase tracking-tighter text-black mb-4">Welcome!</h2>
            <p className="text-gray-500 text-lg mb-8">Thank you for joining our Nike Community.</p>
            <button 
              onClick={onClose}
              className="w-full bg-black text-white font-bold py-4 rounded-full uppercase tracking-wider hover:bg-gray-800 transition-transform active:scale-95"
            >
              Continue
            </button>
          </motion.div>
        ) : (
          <>
            <div className="text-center mb-8">
              <h2 className="text-3xl font-black uppercase tracking-tighter text-black mb-2">Join Us</h2>
              <p className="text-gray-500">Unlock the best of Nike.</p>
            </div>
            
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">First Name</label>
                  <input required type="text" className="w-full px-4 py-3 bg-gray-50 rounded-lg border border-transparent focus:bg-white focus:border-black focus:ring-0 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">Last Name</label>
                  <input required type="text" className="w-full px-4 py-3 bg-gray-50 rounded-lg border border-transparent focus:bg-white focus:border-black focus:ring-0 outline-none transition-all" />
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">Email Address</label>
                <input 
                  required
                  type="email" 
                  className="w-full px-4 py-3 bg-gray-50 rounded-lg border border-transparent focus:bg-white focus:border-black focus:ring-0 outline-none transition-all"
                />
              </div>
              
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wide">Password</label>
                <input 
                  required
                  type="password" 
                  className="w-full px-4 py-3 bg-gray-50 rounded-lg border border-transparent focus:bg-white focus:border-black focus:ring-0 outline-none transition-all"
                />
              </div>

              <div className="text-xs text-gray-500 leading-relaxed">
                By creating an account, you agree to Nike's <a href="#" className="underline">Privacy Policy</a> and <a href="#" className="underline">Terms of Use</a>.
              </div>
              
              <button type="submit" className="w-full bg-black text-white font-bold py-4 rounded-full uppercase tracking-wider hover:bg-gray-800 transition-transform active:scale-95 shadow-lg hover:shadow-xl">
                Join Us
              </button>
            </form>
            
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-500">
                Already a member? <Link to="/signin" className="text-black font-bold underline ml-1">Sign In</Link>
              </p>
            </div>
          </>
        )}
      </div>
    </motion.div>
  </motion.div>
  );
};

const StoryPage = ({ story, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[60] bg-white text-black overflow-y-auto p-4 md:p-8"
    >
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center py-4">
            <button
              onClick={onClose}
              aria-label="Back to Community"
              className="group flex items-center text-sm font-bold uppercase tracking-wider text-gray-600 transition-colors hover:text-black"
            >
              <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to Community
            </button>
            <button onClick={onClose} aria-label="Close story" className="p-2 rounded-full text-gray-500 hover:bg-gray-100 hover:text-black transition-colors">
              <X size={24} />
            </button>
        </header>
        <main>
          <article>
          
          <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-black mb-4">{story.title}</motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-gray-500 mb-8">{story.author}</motion.p>
            
            <motion.div variants={fadeInUp} className="relative h-72 md:h-96 rounded-xl overflow-hidden mb-12 shadow-lg">
              <img src={story.image} alt={story.title} className="w-full h-full object-cover" />
            </motion.div>
            
            <motion.div variants={fadeInUp} className="prose prose-lg max-w-none text-gray-700 leading-relaxed md:leading-loose space-y-6">
              {story.content.split('\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </motion.div>
          </motion.div>
          </article>
        </main>
      </div>
    </motion.div>
  );
};

const Community = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedStory, setSelectedStory] = useState(null);
  const [isJoinFormOpen, setIsJoinFormOpen] = useState(false);

  const navBarProps = {
    searchQuery,
    setSearchQuery,
    isSearchOpen,
    setIsSearchOpen,
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white text-black min-h-screen"
    >
      {/* Consistent Navbar */}
      <div className="fixed top-0 left-0 w-full z-50 bg-gray-800/80 backdrop-blur-md shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Navbar {...navBarProps} />
        </div>
      </div>

      <main className="pt-16">
        {/* Hero Section - Clean & Professional */}
        <section className="px-4 pt-24 pb-16 md:pt-32 md:pb-24 text-center bg-white">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="mx-auto max-w-5xl"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter text-black mb-6"
            >
              Community
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="max-w-2xl mx-auto text-lg md:text-xl text-gray-500 leading-relaxed"
            >
              Connect with a global community of athletes. Share your journey, get inspired, and move the world forward together.
            </motion.p>
          </motion.div>
        </section>

        {/* Find Your Community Section */}
        <section className="py-16 md:py-24 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              <CommunityCard
                image={RunClubImg}
                title="Nike Run Club"
                description="Your perfect running partner. Track runs, get coaching, and join challenges."
                buttonText="Explore NRC"
                icon={Activity}
              />
              <CommunityCard
                image={TrainingClubImg}
                title="Nike Training Club"
                description="Access a world of workouts, programs, and wellness tips from world-class trainers."
                buttonText="Explore NTC"
                icon={Trophy}
              />
              <CommunityCard
                image={SNKRSImg}
                title="SNKRS"
                description="The ultimate sneaker source. Get the stories behind your favorite shoes and access the latest drops."
                buttonText="Explore SNKRS"
                icon={Users}
              />
            </motion.div>
          </div>
        </section>

        {/* Featured Stories Section */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-black text-left mb-12 uppercase tracking-tight"
            >
              Community Stories
            </motion.h2>
            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {stories.map(story => (
                <StoryCard
                  key={story.id}
                  image={story.image}
                  title={story.title}
                  author={story.author}
                  onClick={() => setSelectedStory(story)}
                />
              ))}
            </motion.div>
          </div>
        </section>

        {/* Join Us Section */}
        <section className="bg-black text-white py-24 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8"
          >
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">Become a Member</h2>
            <p className="mt-6 text-xl text-gray-400 max-w-xl mx-auto">
              Get member-exclusive products, rewards, and experiences. It’s free to join.
            </p>
            <button 
              onClick={() => setIsJoinFormOpen(true)}
              className="mt-10 bg-white text-black font-bold py-4 px-12 rounded-full uppercase tracking-wider hover:bg-gray-200 transition-all duration-300 hover:scale-105"
            >
              Join Us
            </button>
          </motion.div>
        </section>
      </main>

      <AnimatePresence>
        {selectedStory && <StoryPage story={selectedStory} onClose={() => setSelectedStory(null)} />}
        {isJoinFormOpen && <JoinUsForm onClose={() => setIsJoinFormOpen(false)} />}
      </AnimatePresence>
    </motion.div>
  );
};

export default Community;