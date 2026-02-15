import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, Cpu, Server, ShieldCheck, Target, 
  Microscope 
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

const Team = () => {
  const teamDivisions = [
    { title: "AI Systems Engineering", icon: <Cpu className="w-8 h-8 text-green-500" /> },
    { title: "Distributed Infrastructure", icon: <Server className="w-8 h-8 text-green-500" /> },
    { title: "Security Architecture", icon: <ShieldCheck className="w-8 h-8 text-green-500" /> },
    { title: "Product Strategy", icon: <Target className="w-8 h-8 text-green-500" /> },
    { title: "Research & Optimization", icon: <Microscope className="w-8 h-8 text-green-500" /> }
  ];

  return (
    <div className="min-h-screen bg-black text-gray-300 font-sans selection:bg-green-500 selection:text-black overflow-hidden pt-32 pb-40 relative">
      
      {/* Background Ambience */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-green-900/10 rounded-full blur-[200px] pointer-events-none z-0"></div>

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
            <Users className="w-5 h-5 text-green-500" />
            <span className="text-green-400 font-bold tracking-widest uppercase text-sm">Our Team</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tight">
            The Minds Behind the <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-700">Infrastructure</span>
          </h1>
          <p className="text-2xl text-gray-400 mt-6 max-w-3xl mx-auto leading-relaxed font-light">
            We are assembling a specialized group of engineers, researchers, and strategists.
          </p>
        </motion.section>

        {/* TEAM DIVISIONS GRID */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }} 
          variants={staggerContainer}
          className="mb-40"
        >
          <div className="flex justify-center mb-16">
            <h2 className="text-3xl font-bold text-white border-b border-gray-800 pb-4">
              We are assembling a team across:
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            {teamDivisions.map((division, index) => (
              <motion.div 
                key={index} 
                variants={fadeUp} 
                className={`${cardHover} w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] p-10 rounded-3xl group flex flex-col items-center text-center cursor-pointer`}
              >
                <div className="p-6 bg-black border border-gray-800 rounded-2xl mb-8 group-hover:border-green-500/50 group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(0,255,0,0.2)] transition-all duration-500 relative overflow-hidden">
                  <div className="absolute inset-0 bg-green-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  {division.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-200 group-hover:text-green-400 transition-colors duration-300">
                  {division.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* EXPANSION BANNER (Center Aligned, No Button) */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }} 
          variants={fadeUp}
          className="relative"
        >
          {/* Neon Border Wrapper */}
          <div className="absolute inset-0 bg-gradient-to-r from-green-500/40 via-green-900/40 to-black rounded-[2.5rem] blur-md opacity-60"></div>
          
          <div className="relative bg-black/90 backdrop-blur-2xl border border-green-500/30 p-12 md:p-20 rounded-[2.5rem] flex flex-col items-center text-center group overflow-hidden">
            
            {/* Tech Pattern overlay */}
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: `linear-gradient(rgba(0, 255, 0, 1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 0, 1) 1px, transparent 1px)`, backgroundSize: '40px 40px' }}></div>

            <div className="relative z-10 max-w-4xl mx-auto">
              <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-bold uppercase tracking-widest mb-6">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span>Incorporated 2026</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Expanding Our Technical Leadership & Research Division
              </h2>
              <p className="text-xl text-gray-400 leading-relaxed font-light">
                As a newly incorporated startup, we are actively looking for visionaries who want to build the foundational infrastructure of the AI-first economy.
              </p>
            </div>

          </div>
        </motion.section>

      </div>
    </div>
  );
};

export default Team;