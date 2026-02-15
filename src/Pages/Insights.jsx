import React from 'react';
import { motion } from 'framer-motion';
import { 
  Lightbulb, FileText, Layers, Rocket, 
  TrendingUp, Shield, ArrowUpRight 
} from 'lucide-react';

// Animation Variants
const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const cardHover = "border border-gray-800 bg-gray-950/60 backdrop-blur-md hover:border-green-500/50 hover:shadow-[0_0_40px_rgba(0,255,0,0.15)] transition-all duration-500";

const Insights = () => {
  const insightsList = [
    { title: "Technical whitepapers", icon: <FileText className="w-8 h-8 text-green-500" /> },
    { title: "Architecture case studies", icon: <Layers className="w-8 h-8 text-green-500" /> },
    { title: "AI deployment guides", icon: <Rocket className="w-8 h-8 text-green-500" /> },
    { title: "Infrastructure optimization research", icon: <TrendingUp className="w-8 h-8 text-green-500" /> },
    { title: "Governance design frameworks", icon: <Shield className="w-8 h-8 text-green-500" /> }
  ];

  return (
    <div className="min-h-screen bg-black text-gray-300 font-sans selection:bg-green-500 selection:text-black overflow-hidden pt-32 pb-40 relative">
      
      {/* Background Ambience */}
      <div className="absolute top-1/3 left-0 w-[600px] h-[800px] bg-green-900/10 rounded-full blur-[200px] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* HEADER SECTION */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          variants={fadeUp} 
          className="text-center mb-32"
        >
          <div className="inline-flex items-center space-x-3 px-6 py-2.5 rounded-full border border-green-500/30 bg-green-500/10 mb-8 shadow-[0_0_20px_rgba(0,255,0,0.1)]">
            <Lightbulb className="w-5 h-5 text-green-500" />
            <span className="text-green-400 font-bold tracking-widest uppercase text-sm">Insights</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tight">
            Knowledge & <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-700">Engineering Depth</span>
          </h1>
          <p className="text-2xl text-gray-400 mt-6 max-w-3xl mx-auto leading-relaxed font-light">
            This section will feature deep-dives into our research and architecture methodologies.
          </p>
        </motion.section>

        {/* INSIGHTS FEATURES GRID */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }} 
          variants={staggerContainer}
          className="max-w-6xl mx-auto"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {insightsList.map((item, index) => (
              <motion.div 
                key={index} 
                variants={fadeUp} 
                className={`${cardHover} p-10 rounded-3xl group flex flex-col justify-between cursor-pointer min-h-[250px] relative overflow-hidden`}
              >
                {/* Decorative Tech Lines */}
                <div className="absolute top-0 right-10 w-px h-16 bg-gradient-to-b from-green-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div>
                  <div className="mb-8 opacity-80 group-hover:opacity-100 group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-500 transform origin-left">
                    {item.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-200 group-hover:text-white transition-colors pr-8">
                    {item.title}
                  </h3>
                </div>

                <div className="absolute bottom-8 right-8 w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  <ArrowUpRight className="w-5 h-5 text-green-400" />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Coming Soon Indicator */}
          <motion.div 
            variants={fadeUp} 
            className="mt-20 text-center"
          >
            <div className="inline-block p-[1px] rounded-full bg-gradient-to-r from-transparent via-green-500/50 to-transparent">
              <div className="px-8 py-3 bg-black rounded-full border border-gray-900/50">
                <p className="text-gray-400 font-medium tracking-wide">
                  <span className="text-green-500 mr-2">●</span> Publishing Soon
                </p>
              </div>
            </div>
          </motion.div>
        </motion.section>

      </div>
    </div>
  );
};

export default Insights;