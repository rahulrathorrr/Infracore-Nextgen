import React from 'react';
import { motion } from 'framer-motion';
import { 
  Server, Layers, Network, Lock, Zap, Terminal, 
  Activity, ShieldCheck, Key, TrendingUp, Cpu 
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

const cardHover = "border border-gray-800 bg-gray-950/50 backdrop-blur-md hover:border-green-500/50 hover:shadow-[0_0_40px_rgba(0,255,0,0.15)] transition-all duration-500";

const Technology = () => {
  const stackItems = [
    { title: "High-availability distributed systems", icon: <Server className="w-8 h-8 text-green-500" /> },
    { title: "Containerized deployments", icon: <Layers className="w-8 h-8 text-green-500" /> },
    { title: "Secure multi-tenant architectures", icon: <Network className="w-8 h-8 text-green-500" /> },
    { title: "Encrypted data pipelines", icon: <Lock className="w-8 h-8 text-green-500" /> },
    { title: "Event-driven microservices", icon: <Zap className="w-8 h-8 text-green-500" /> },
    { title: "Infrastructure-as-Code automation", icon: <Terminal className="w-8 h-8 text-green-500" /> }
  ];

  const priorities = [
    { title: "Performance.", icon: <Activity className="w-12 h-12 text-green-400" /> },
    { title: "Resilience.", icon: <ShieldCheck className="w-12 h-12 text-green-400" /> },
    { title: "Security.", icon: <Key className="w-12 h-12 text-green-400" /> },
    { title: "Scalability.", icon: <TrendingUp className="w-12 h-12 text-green-400" /> }
  ];

  return (
    <div className="min-h-screen bg-black text-gray-300 font-sans selection:bg-green-500 selection:text-black overflow-hidden pt-32 pb-32 relative">
      
      {/* Massive Background Glowing Orbs for that Tech Feel */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-green-900/10 rounded-full blur-[150px] pointer-events-none z-0"></div>
      <div className="absolute bottom-10 right-0 w-[500px] h-[500px] bg-green-900/5 rounded-full blur-[120px] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* HEADER SECTION */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          variants={fadeUp} 
          className="text-center mb-40"
        >
          <div className="inline-flex items-center space-x-3 px-5 py-2.5 rounded-full border border-green-500/30 bg-green-500/10 mb-8 shadow-[0_0_20px_rgba(0,255,0,0.1)]">
            <Cpu className="w-5 h-5 text-green-500" />
            <span className="text-green-400 font-bold tracking-widest uppercase text-sm">Technology</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tight">
            Built for the <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-700">Next Digital Era</span>
          </h1>
        </motion.section>

        {/* ENGINEERING STACK SECTION */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }} 
          variants={staggerContainer}
          className="mb-48"
        >
          <div className="flex justify-center mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-white border-b-2 border-green-500 pb-4 inline-block">
              Our engineering stack supports:
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {stackItems.map((item, index) => (
              <motion.div 
                key={index} 
                variants={fadeUp} 
                className={`${cardHover} p-10 rounded-3xl group flex flex-col items-center text-center cursor-pointer`}
              >
                <div className="p-5 bg-black border border-gray-800 rounded-2xl mb-8 group-hover:border-green-500/50 group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(0,255,0,0.2)] transition-all duration-500">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-200 group-hover:text-green-400 transition-colors duration-300 leading-snug">
                  {item.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* WE PRIORITIZE SECTION */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }} 
          variants={fadeUp}
          className="relative"
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-500 uppercase tracking-widest">
              We Prioritize
            </h2>
          </div>

          {/* Large Priority Blocks */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {priorities.map((priority, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -10 }}
                className="bg-gradient-to-b from-green-950/40 to-black border border-green-500/20 p-12 rounded-[2rem] flex flex-col items-center text-center hover:border-green-400 hover:shadow-[0_20px_50px_rgba(0,255,0,0.15)] transition-all duration-500 group relative overflow-hidden"
              >
                {/* Subtle background number */}
                <div className="absolute -right-4 -top-8 text-[8rem] font-black text-white/[0.02] select-none pointer-events-none group-hover:text-green-500/[0.05] transition-colors duration-500">
                  0{index + 1}
                </div>

                <div className="relative z-10">
                  <div className="mb-8 opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500">
                    {priority.icon}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black text-white group-hover:text-green-400 transition-colors duration-300">
                    {priority.title}
                  </h3>
                </div>
                
                {/* Glowing bottom line */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </motion.div>
            ))}
          </div>
        </motion.section>

      </div>
    </div>
  );
};

export default Technology;