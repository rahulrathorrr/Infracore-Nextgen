import React from 'react';
import { motion } from 'framer-motion';
import { 
  Microscope, TrendingDown, Activity, RefreshCcw, 
  ShieldCheck, Network, FileBadge, Cpu, Zap, Lock 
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

const Research = () => {
  const rdFocusAreas = [
    {
      title: "Reducing inference cost",
      desc: "by optimizing compute allocation",
      icon: <TrendingDown className="w-8 h-8 text-green-500" />
    },
    {
      title: "Adaptive scaling",
      desc: "algorithms for real-time traffic",
      icon: <Activity className="w-8 h-8 text-green-500" />
    },
    {
      title: "Infrastructure self-healing",
      desc: "mechanisms to prevent downtime",
      icon: <RefreshCcw className="w-8 h-8 text-green-500" />
    },
    {
      title: "AI audit transparency",
      desc: "models for clear governance",
      icon: <ShieldCheck className="w-8 h-8 text-green-500" />
    },
    {
      title: "Distributed resilience",
      desc: "architecture for extreme scale",
      icon: <Network className="w-8 h-8 text-green-500" />
    }
  ];

  const ipAreas = [
    { title: "Cost-aware AI routing", icon: <Cpu className="w-6 h-6 text-green-400" /> },
    { title: "Infrastructure anomaly forecasting", icon: <Zap className="w-6 h-6 text-green-400" /> },
    { title: "Governance automation systems", icon: <Lock className="w-6 h-6 text-green-400" /> }
  ];

  return (
    <div className="min-h-screen bg-black text-gray-300 font-sans selection:bg-green-500 selection:text-black overflow-hidden pt-32 pb-20 relative">
      
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-green-900/10 rounded-full blur-[150px] pointer-events-none z-0"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-green-900/5 rounded-full blur-[120px] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* HEADER SECTION */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          variants={fadeUp} 
          className="text-center mb-32"
        >
          <div className="inline-flex items-center space-x-3 px-5 py-2.5 rounded-full border border-green-500/30 bg-green-500/10 mb-8 shadow-[0_0_20px_rgba(0,255,0,0.1)]">
            <Microscope className="w-5 h-5 text-green-500" />
            <span className="text-green-400 font-bold tracking-widest uppercase text-sm">Research & Innovation</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tight">
            Pushing the Boundaries of <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-700">Infrastructure Intelligence</span>
          </h1>
        </motion.section>

        {/* R&D FOCUS AREAS */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }} 
          variants={staggerContainer}
          className="mb-40"
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Our internal R&D is focused on:
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {rdFocusAreas.map((item, index) => (
              <motion.div 
                key={index} 
                variants={fadeUp} 
                className={`${cardHover} w-full md:w-[calc(50%-1.5rem)] lg:w-[calc(33.333%-1rem)] p-8 rounded-3xl group flex flex-col items-center text-center`}
              >
                <div className="p-4 bg-black border border-gray-800 rounded-2xl mb-6 group-hover:border-green-500/50 group-hover:-translate-y-2 transition-all duration-500 shadow-lg">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-green-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-500 font-medium">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* INTELLECTUAL PROPERTY SECTION (Highlighted) */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }} 
          variants={fadeUp}
          className="relative"
        >
          {/* Neon Border Wrapper */}
          <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-900 rounded-[2.5rem] blur-sm opacity-50"></div>
          
          <div className="relative bg-black/80 backdrop-blur-xl border border-green-500/50 p-10 md:p-16 rounded-[2.5rem] text-center overflow-hidden">
            
            {/* Inner background grid for tech feel */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `linear-gradient(rgba(0, 255, 0, 1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 0, 1) 1px, transparent 1px)`, backgroundSize: '30px 30px' }}></div>

            <div className="relative z-10">
              <div className="flex justify-center mb-6">
                <FileBadge className="w-16 h-16 text-green-500 drop-shadow-[0_0_15px_rgba(0,255,0,0.5)]" />
              </div>
              
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Patent-Potential Intellectual Property
              </h2>
              <p className="text-xl text-gray-400 mb-16 max-w-2xl mx-auto">
                We are actively building and securing proprietary frameworks around:
              </p>

              <div className="grid md:grid-cols-3 gap-6">
                {ipAreas.map((ip, index) => (
                  <motion.div 
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className="bg-green-950/20 border border-green-500/30 p-6 rounded-2xl flex flex-col items-center hover:bg-green-900/40 hover:border-green-400 hover:shadow-[0_0_25px_rgba(0,255,0,0.2)] transition-all cursor-pointer"
                  >
                    <div className="mb-4 p-3 bg-black/50 rounded-xl">
                      {ip.icon}
                    </div>
                    <h3 className="text-lg font-bold text-green-100">
                      {ip.title}
                    </h3>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

      </div>
    </div>
  );
};

export default Research;