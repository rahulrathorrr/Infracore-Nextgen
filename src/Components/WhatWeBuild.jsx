import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Network, ShieldCheck, Database, Cloud } from 'lucide-react';

const buildItems = [
  {
    title: "AI orchestration engines",
    icon: <Cpu className="w-6 h-6 text-green-500" />,
  },
  {
    title: "Autonomous infrastructure systems",
    icon: <Network className="w-6 h-6 text-green-500" />,
  },
  {
    title: "AI governance layers",
    icon: <ShieldCheck className="w-6 h-6 text-green-500" />,
  },
  {
    title: "Distributed data fabrics",
    icon: <Database className="w-6 h-6 text-green-500" />,
  },
  {
    title: "Scalable SaaS backbone frameworks",
    icon: <Cloud className="w-6 h-6 text-green-500" />,
  }
];

// Container variants for staggered animation
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
};

const WhatWeBuild = () => {
  return (
    <section className="relative w-full min-h-screen bg-black py-24 overflow-hidden flex items-center">
      
      {/* Abstract Glowing Web/Grid Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-500/10 rounded-full blur-[120px]"></div>
        <div 
          className="w-full h-full opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 255, 0, 1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 0, 1) 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column - Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              What We <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600">Actually Build</span>
            </h2>
            
            <p className="text-gray-400 text-lg md:text-xl mb-8 leading-relaxed">
              Unlike consulting firms or generic development agencies, we are a product engineering company focused on building:
            </p>

            <div className="mt-12 p-6 rounded-2xl border border-green-500/30 bg-green-900/10 backdrop-blur-sm relative group">
              <div className="absolute inset-0 bg-green-500/5 rounded-2xl blur-md group-hover:bg-green-500/10 transition-all duration-500"></div>
              <h3 className="relative text-white text-xl font-semibold mb-3">
                Our goal is simple:
              </h3>
              <p className="relative text-green-400 text-lg md:text-xl font-medium leading-relaxed">
                Make AI deployment predictable, secure, and economically scalable.
              </p>
            </div>
          </motion.div>

          {/* Right Column - Glowing List Items */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-4 lg:pl-10"
          >
            {buildItems.map((item, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02, x: 10 }}
                className="flex items-center space-x-4 p-5 rounded-xl border border-gray-800 bg-gray-950/50 backdrop-blur-md hover:border-green-500/50 hover:shadow-[0_0_20px_rgba(0,255,0,0.15)] transition-all duration-300 cursor-pointer group"
              >
                <div className="p-3 rounded-lg bg-black border border-gray-800 group-hover:border-green-500/50 group-hover:shadow-[0_0_15px_rgba(0,255,0,0.3)] transition-all duration-300">
                  {item.icon}
                </div>
                <h4 className="text-gray-200 text-lg font-medium group-hover:text-white transition-colors">
                  {item.title}
                </h4>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default WhatWeBuild;