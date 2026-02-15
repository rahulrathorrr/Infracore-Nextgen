import React from 'react';
import { motion } from 'framer-motion';
import { 
  Briefcase, Cpu, Cloud, Terminal, 
  Settings, ShieldAlert, Microscope, ChevronRight 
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

const Careers = () => {
  const roles = [
    { title: "AI Engineers", icon: <Cpu className="w-6 h-6 text-green-500" /> },
    { title: "Cloud Infrastructure Architects", icon: <Cloud className="w-6 h-6 text-green-500" /> },
    { title: "Backend Engineers", icon: <Terminal className="w-6 h-6 text-green-500" /> },
    { title: "DevOps Specialists", icon: <Settings className="w-6 h-6 text-green-500" /> },
    { title: "Security Analysts", icon: <ShieldAlert className="w-6 h-6 text-green-500" /> },
    { title: "Research Interns", icon: <Microscope className="w-6 h-6 text-green-500" /> }
  ];

  return (
    <div className="min-h-screen bg-black text-gray-300 font-sans selection:bg-green-500 selection:text-black overflow-hidden pt-32 pb-40 relative">
      
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-green-900/10 rounded-full blur-[200px] pointer-events-none z-0"></div>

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
            <Briefcase className="w-5 h-5 text-green-500" />
            <span className="text-green-400 font-bold tracking-widest uppercase text-sm">Careers</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tight">
            Build the <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-700">Core</span>
          </h1>
          <div className="max-w-4xl mx-auto p-8 rounded-3xl border border-gray-800 bg-gray-900/30 backdrop-blur-sm mt-10">
            <p className="text-2xl md:text-3xl text-gray-300 leading-relaxed font-light">
              We are hiring engineers who want to build <br className="hidden md:block"/>
              <span className="text-green-500 font-bold">infrastructure-level systems</span> <br className="hidden md:block"/>
              - not surface-level applications.
            </p>
          </div>
        </motion.section>

        {/* OPEN ROLES GRID */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }} 
          variants={staggerContainer}
          className="max-w-5xl mx-auto"
        >
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-white border-b border-gray-800 pb-4 inline-block">
              Open Roles:
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {roles.map((role, index) => (
              <motion.div 
                key={index} 
                variants={fadeUp} 
                className={`${cardHover} p-6 rounded-2xl flex items-center justify-between group cursor-pointer`}
              >
                <div className="flex items-center space-x-5">
                  <div className="p-4 bg-black border border-gray-800 rounded-xl group-hover:border-green-500/50 transition-all duration-300">
                    {role.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-200 group-hover:text-white transition-colors">
                    {role.title}
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center group-hover:border-green-500 group-hover:bg-green-500/10 transition-all duration-300">
                  <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-green-500 transition-colors" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

      </div>
    </div>
  );
};

export default Careers;