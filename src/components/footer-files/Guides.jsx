import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../Navbar';



import { BookOpen, Wrench, Cpu, Footprints, X } from 'lucide-react';

const Guides = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedGuide, setSelectedGuide] = useState(null);

  // Added icons and color schemes to the guides data for a richer UI
  const guides = [
    {
      title: "Finding Your Perfect Fit",
      category: "Sizing",
      description: "Learn how to measure your feet and choose the right size for different Nike shoe models.",
      longDescription: "Finding the perfect fit for your Nike shoes is crucial not just for comfort, but for preventing injury and maximizing performance. Whether you are a professional athlete or a casual walker, the right size ensures your feet are supported correctly. Here is a comprehensive guide to help you find your ideal fit.\n\nFirst, it is important to understand that foot size can change over time due to age, weight changes, or pregnancy. Therefore, measuring your feet regularly is recommended. The best time to measure your feet is in the evening. Throughout the day, your feet swell slightly due to walking and standing, so measuring them when they are at their largest ensures your shoes won't feel too tight later in the day.\n\nTo measure your feet at home, you will need a piece of paper, a pen, and a ruler. Tape the paper to the floor against a wall. Stand on the paper with your heel against the wall. Mark the tip of your longest toe on the paper. Do this for both feet, as it is common for one foot to be slightly larger than the other. Always choose the size that fits your larger foot. Measure the distance from the wall to the mark in centimeters or inches and compare it to Nike's size chart.\n\nWhen trying on shoes, wear the same type of socks you intend to wear with the shoes. For running shoes, you might prefer thinner, moisture-wicking socks, while for basketball, you might want thicker, cushioned socks. This thickness can affect the fit.\n\nA general rule of thumb is to leave about a thumb's width (approximately 1-1.5 cm) of space between the end of your longest toe and the front of the shoe. This space allows your toes to splay naturally when you walk or run and prevents black toenails or blisters.\n\nKeep in mind that different Nike models fit differently. For example, Nike Huaraches are known to run small, so you might need to size up, while Air Force 1s often run slightly large. Performance shoes like soccer cleats or track spikes are designed to fit snugly for better control, whereas lifestyle shoes might have a more relaxed fit. Always check the specific product page for sizing recommendations or read user reviews to see if a shoe runs true to size.\n\nFinally, consider the width of your feet. If you have wide feet, look for models available in wide or extra-wide options, or choose styles known for a wider toe box, such as the Nike Pegasus or Air Monarch. Conversely, if you have narrow feet, look for shoes that offer a more locked-down fit, like the Nike Flyknit series.",
      date: "Oct 12, 2023",
      icon: <Footprints size={28} />,
      colors: {
        iconBg: 'bg-blue-500/10',
        iconText: 'text-blue-400',
        tagBg: 'bg-blue-500/10',
        tagText: 'text-blue-400',
        hoverText: 'group-hover:text-blue-400',
      }
    },
    {
      title: "Shoe Care 101",
      category: "Maintenance",
      description: "Tips and tricks to keep your sneakers looking fresh and lasting longer.",
      longDescription: "Keeping your Nike sneakers fresh and clean extends their lifespan and keeps them looking brand new. Proper maintenance involves regular cleaning, correct storage, and knowing what to avoid. Here is your ultimate guide to shoe care.\n\nThe golden rule of sneaker maintenance is to clean them as soon as they get dirty. Allowing mud or stains to set makes them much harder to remove later. For basic cleaning, start by removing loose dirt from the outsole and upper using a soft-bristled shoe brush or an old toothbrush. This prevents you from rubbing dirt deeper into the material during the wet cleaning process.\n\nCreate a gentle cleaning solution by mixing warm water with a small amount of mild laundry detergent or dish soap. Avoid harsh chemicals or bleach, as these can damage the materials and cause colors to fade. Remove the shoelaces and insoles; these can often be washed separately in a mesh laundry bag in the washing machine on a delicate cycle, or hand-washed.\n\nDip a soft cloth or sponge into your cleaning solution and gently scrub the uppers. For knit materials like Flyknit, be gentle to avoid snagging the fabric. For leather, you can use a bit more pressure, but be careful not to scratch the surface. Use a \"magic eraser\" sponge for the midsoles to remove scuffs and stubborn dirt effectively.\n\nOnce you have scrubbed the shoes, wipe them down with a damp cloth to remove any soap residue. Soap left on the shoe can attract more dirt or cause yellowing over time.\n\nDrying is a critical step. Never put your shoes in a dryer or place them near a heater or radiator. High heat can warp the rubber, melt adhesives, and shrink the materials. Instead, let them air dry at room temperature. You can stuff the shoes with paper towels or newspaper to help them keep their shape and absorb moisture from the inside. Change the paper periodically to speed up the drying process.\n\nFor suede or nubuck shoes, water can be damaging. Use a specialized suede brush and cleaner. Brushing the nap in one direction helps remove dirt and restores the texture.\n\nFinally, storage matters. Store your shoes in a cool, dry place away from direct sunlight, which can cause discoloration and degrade the rubber. If you are a collector, keeping them in their original boxes or clear drop-front boxes helps protect them from dust and oxidation. Rotating your shoes and not wearing the same pair two days in a row allows the foam cushioning to decompress and dry out, prolonging the shoe's structural integrity.",
      date: "Sep 28, 2023",
      icon: <Wrench size={28} />,
      colors: {
        iconBg: 'bg-green-500/10',
        iconText: 'text-green-400',
        tagBg: 'bg-green-500/10',
        tagText: 'text-green-400',
        hoverText: 'group-hover:text-green-400',
      }
    },
    {
      title: "Understanding Nike Air Technology",
      category: "Technology",
      description: "A deep dive into the history and mechanics of Nike Air cushioning.",
      longDescription: "Nike Air technology is one of the most iconic and revolutionary innovations in the history of footwear. Since its debut in the Nike Air Tailwind in 1978, it has redefined cushioning and performance. But what exactly is it, and how does it work?\n\nAt its core, Nike Air consists of pressurized air inside a tough, flexible urethane pouch. This is known as an Air-Sole unit. The science behind it is fascinating: the gas is dense enough that it cannot escape the bag, but the bag is flexible enough to compress under pressure. When your foot hits the ground, the Air unit compresses to absorb the impact force. It then immediately returns to its original shape and volume, ready for the next step. This energy return helps reduce fatigue and protects your muscles, joints, and tendons from the stress of running or jumping.\n\nOne of the key benefits of Nike Air is its lightweight nature. By replacing heavier foam materials with air, the overall weight of the shoe is reduced without sacrificing performance. This is crucial for athletes who need speed and agility. Additionally, unlike foam, which can break down and compress over time (known as \"bottoming out\"), Air units maintain their cushioning properties for the entire life of the shoe.\n\nOver the decades, Nike Air has evolved into various forms to suit different needs. \"Encapsulated Air\" is hidden within the midsole foam, providing subtle, low-profile comfort. \"Max Air,\" introduced with the Air Max 1 in 1987, features larger Air units that are visible through a window in the midsole. This was designed to provide maximum impact protection for runners. \"Zoom Air\" is designed for speed and responsiveness. It uses tightly stretched tensile fibers inside the Air unit. When compressed, these fibers snap back instantly, providing a snappy, propulsive feel ideal for sprinters and basketball players.\n\nThe manufacturing of Nike Air is also a feat of engineering. Nike has made significant strides in sustainability, with a large percentage of Air-Sole units being made from recycled manufacturing waste. The innovation continues today with models like the Air VaporMax, where the Air unit acts as the outsole itself, removing the need for foam and rubber layers, providing the purest sensation of walking on air.\n\nUnderstanding the type of Air technology in your shoes can help you choose the right model for your activity. Whether you need the soft, bouncy ride of Max Air for daily wear or the responsive snap of Zoom Air for your next race, there is a Nike Air solution designed to elevate your performance.",
      date: "Nov 05, 2023",
      icon: <Cpu size={28} />,
      colors: {
        iconBg: 'bg-purple-500/10',
        iconText: 'text-purple-400',
        tagBg: 'bg-purple-500/10',
        tagText: 'text-purple-400',
        hoverText: 'group-hover:text-purple-400',
      }
    },
    {
      title: "Running Shoe Buying Guide",
      category: "Performance",
      description: "What to look for when buying running shoes based on your running style and terrain.",
      longDescription: "Choosing the right running shoe is a personal journey that depends on your unique biomechanics, running goals, and the terrain you tackle. With so many options available, navigating the choices can be overwhelming. This guide breaks down the essential factors to consider to ensure you find the perfect partner for your miles.\n\nFirst, consider the surface you run on most frequently. Road running shoes are designed for pavement and hard surfaces. They typically feature flatter, smoother outsoles for traction on asphalt and more cushioning to absorb the repetitive impact on hard ground. Trail running shoes, on the other hand, are built for off-road terrain. They have aggressive lugs on the outsole for grip on mud, rocks, and uneven surfaces, along with reinforced uppers to protect your feet from debris. If you run on a track or cross-country course, you might need spikes or racing flats, which are lightweight and minimal.\n\nNext, understand your pronation and arch type. Pronation is the natural inward roll of your foot as it strikes the ground. Neutral runners have a normal arch and their foot rolls inward slightly to absorb shock. They typically need \"Neutral\" shoes like the Nike Pegasus, which offer a balance of cushioning and support. Overpronators have low arches or flat feet, and their feet roll inward excessively. This can lead to injuries. They benefit from \"Stability\" shoes like the Nike Structure, which have firmer foam on the medial side to prevent excessive rolling. Underpronators (supinators) have high arches and their feet roll outward. They need shoes with high cushioning to absorb shock, such as the Nike Invincible Run.\n\nThink about your running goals and mileage. Are you training for a marathon, or running a few miles a week for fitness? High-mileage runners often prefer shoes with maximum cushioning to protect their legs over long distances. If you are doing speed work or racing, a lightweight, responsive shoe like the Nike Zoom Fly or Vaporfly might be better. These shoes often feature carbon fiber plates for energy return.\n\nCushioning preference is subjective. Some runners like a plush, soft feel (like walking on clouds), while others prefer a firm, responsive feel that lets them feel the ground. Nike offers a range of foams, from the ultra-soft ZoomX to the durable React foam.\n\nFinally, always try the shoes on. Your feet swell during a run, so ensure there is about a thumb's width of space at the toe. The heel should be locked down with no slipping, and the midfoot should feel secure but not constricting. Test them on a treadmill if possible. Remember, the most expensive shoe isn't always the best one for you; the best shoe is the one that fits your foot and your running style perfectly.",
      date: "Aug 15, 2023",
      icon: <BookOpen size={28} />,
      colors: {
        iconBg: 'bg-red-500/10',
        iconText: 'text-red-400',
        tagBg: 'bg-red-500/10',
        tagText: 'text-red-400',
        hoverText: 'group-hover:text-red-400',
      }
    }
  ];

  // Animation variants for a staggered effect
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } },
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] font-sans text-gray-100 selection:bg-blue-500/30">
      <div className="fixed top-0 left-0 w-full z-50 bg-black/60 backdrop-blur-xl border-b border-white/5">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
          <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} isSearchOpen={isSearchOpen} setIsSearchOpen={setIsSearchOpen} />
        </div>
      </div>

      <div className={`pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto ${isSearchOpen ? 'opacity-50' : ''}`}>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-black text-white tracking-tighter drop-shadow-2xl">
            Nike Guides
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
            Everything you need to know, from finding your fit to caring for your gear.
          </p>
        </motion.div>
          
        <motion.div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3" variants={containerVariants} initial="hidden" animate="visible">
          {guides.map((guide, index) => {
            const iconWithColor = React.cloneElement(guide.icon, { className: guide.colors.iconText });
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-gray-900/50 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden group transform transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border border-white/10 hover:border-blue-500/50"
              >
                <div className="p-6 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${guide.colors.iconBg}`}>{iconWithColor}</div>
                    <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-full ${guide.colors.tagBg} ${guide.colors.tagText}`}>{guide.category}</span>
                  </div>
                  <h2 className="text-xl font-bold text-white mb-2">{guide.title}</h2>
                  <p className="text-gray-400 mb-4 flex-grow">{guide.description}</p>
                  <div className="mt-auto flex justify-between items-center">
                    <span className="text-gray-500 text-sm">{guide.date}</span>
                    <button onClick={() => setSelectedGuide(guide)} className={`font-semibold text-white ${guide.colors.hoverText} transition-colors duration-300`}>
                      Read More <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedGuide(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gray-900 border border-white/10 rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedGuide(null)}
                className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
              >
                <X size={20} />
              </button>
              
              <div className="p-8">
                <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 ${selectedGuide.colors.iconBg}`}>
                  {React.cloneElement(selectedGuide.icon, { className: selectedGuide.colors.iconText, size: 32 })}
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-full ${selectedGuide.colors.tagBg} ${selectedGuide.colors.tagText}`}>
                    {selectedGuide.category}
                  </span>
                  <span className="text-gray-400 text-sm">{selectedGuide.date}</span>
                </div>
                <h2 className="text-3xl font-bold text-white mb-4">{selectedGuide.title}</h2>
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  {selectedGuide.description}
                </p>
                <div className="prose prose-invert max-w-none">
                  <p className="text-gray-400 leading-relaxed">
                    {selectedGuide.longDescription}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Guides;