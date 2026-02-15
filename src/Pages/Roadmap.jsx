import React from 'react';
import { motion } from 'framer-motion';
import { 
  Rocket, Building, TestTube, ShieldCheck, 
  Globe2, Zap, Cpu, Users, Network, Map 
} from 'lucide-react';

// Animation Variants
const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const cardHover = "border border-gray-800 bg-gray-950/60 backdrop-blur-xl hover:border-green-500/50 hover:shadow-[0_0_50px_rgba(0,255,0,0.15)] transition-all duration-500";

const Roadmap = () => {
  const roadmapData = [
    {
      year: "2026",
      title: "Foundation & MVP",
      items: [
        { text: "Platform MVP deployment", icon: <Rocket className="w-6 h-6 text-green-500" /> },
        { text: "Pilot enterprise integrations", icon: <Building className="w-6 h-6 text-green-500" /> },
        { text: "Core research validation", icon: <TestTube className="w-6 h-6 text-green-500" /> }
      ]
    },
    {
      year: "2027",
      title: "Scale & Expansion",
      items: [
        { text: "Advanced governance engine", icon: <ShieldCheck className="w-6 h-6 text-green-500" /> },
        { text: "Multi-region infrastructure", icon: <Globe2 className="w-6 h-6 text-green-500" /> },
        { text: "AI efficiency optimization release", icon: <Zap className="w-6 h-6 text-green-500" /> }
      ]
    },
    {
      year: "2028",
      title: "Autonomy & Ecosystem",
      items: [
        { text: "Autonomous infrastructure release", icon: <Cpu className="w-6 h-6 text-green-500" /> },
        { text: "Global partnerships", icon: <Users className="w-6 h-6 text-green-500" /> },
        { text: "Ecosystem platform integrations", icon: <Network className="w-6 h-6 text-green-500" /> }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-black text-gray-300 font-sans selection:bg-green-500 selection:text-black overflow-hidden pt-32 pb-40 relative">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-green-900/10 rounded-full blur-[200px] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* HERO SECTION */}
        <motion.section 
          initial="hidden" 
          animate="visible" 
          variants={fadeUp} 
          className="min-h-[50vh] flex flex-col justify-center items-center text-center mb-32"
        >
          <div className="inline-flex items-center space-x-3 px-6 py-2 rounded-full border border-green-500/30 bg-green-500/10 mb-8 shadow-[0_0_20px_rgba(0,255,0,0.1)]">
            <Map className="w-5 h-5 text-green-500" />
            <span className="text-green-400 font-bold tracking-widest uppercase text-sm">Strategic Trajectory</span>
          </div>
          <h1 className="text-7xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-green-900 tracking-tighter uppercase drop-shadow-[0_0_40px_rgba(0,255,0,0.2)]">
            Roadmap
          </h1>
          <p className="text-2xl text-gray-400 mt-8 max-w-3xl leading-relaxed font-light">
            The multi-year evolution of <span className="text-green-500 font-semibold">INFRACORE NEXTGEN</span> infrastructure intelligence.
          </p>
        </motion.section>

        {/* TIMELINE SECTION */}
        <div className="relative">
          {/* Central Vertical Line (Desktop only, hidden on mobile for better layout) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-green-500 via-green-900/40 to-transparent -translate-x-1/2 z-0"></div>

          <div className="space-y-32">
            {roadmapData.map((phase, index) => (
              <motion.div 
                key={index}
                initial="hidden" 
                whileInView="visible" 
                viewport={{ once: true, margin: "-150px" }} 
                variants={fadeUp}
                className={`relative flex flex-col md:flex-row items-center justify-between group ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                
                {/* Year Node (Center on Desktop, Top on Mobile) */}
                <div className="absolute left-1/2 -translate-x-1/2 md:flex hidden flex-col items-center justify-center w-32 h-32 rounded-full border-4 border-black bg-gradient-to-br from-green-900 to-black z-10 shadow-[0_0_30px_rgba(0,255,0,0.4)] group-hover:scale-110 group-hover:border-green-500 transition-all duration-500">
                  <span className="text-3xl font-black text-white tracking-wider">{phase.year}</span>
                </div>

                {/* Content Box */}
                <div className="w-full md:w-[45%] z-10">
                  
                  {/* Mobile Year display */}
                  <div className="md:hidden flex items-center justify-center w-24 h-24 rounded-full border-2 border-green-500 bg-black shadow-[0_0_20px_rgba(0,255,0,0.3)] mx-auto mb-8">
                    <span className="text-2xl font-black text-white">{phase.year}</span>
                  </div>

                  <div className={`${cardHover} p-10 md:p-12 rounded-[2rem] relative overflow-hidden`}>
                    
                    {/* Background faint year for aesthetic */}
                    <div className="absolute -right-6 -bottom-10 text-[10rem] font-black text-white/[0.02] select-none pointer-events-none group-hover:text-green-500/[0.05] transition-colors duration-500 z-0">
                      {phase.year}
                    </div>

                    <div className="relative z-10">
                      <h3 className="text-3xl font-bold text-white mb-10 border-b border-gray-800 pb-6 group-hover:border-green-500/30 transition-colors">
                        {phase.title}
                      </h3>
                      
                      <div className="space-y-8">
                        {phase.items.map((item, idx) => (
                          <div key={idx} className="flex items-center group/item cursor-pointer">
                            <div className="p-4 rounded-xl bg-black border border-gray-800 mr-6 group-hover/item:border-green-500 group-hover/item:shadow-[0_0_15px_rgba(0,255,0,0.3)] transition-all duration-300">
                              {item.icon}
                            </div>
                            <span className="text-xl text-gray-300 group-hover/item:text-green-400 font-medium transition-colors">
                              {item.text}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>

                {/* Empty space for the other side to keep flex balanced */}
                <div className="hidden md:block w-[45%]"></div>

              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Roadmap;