import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Building2, Workflow, Plus, ArrowRight, Layers } from 'lucide-react';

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

const Solutions = () => {
  const solutionsData = [
    {
      id: "01",
      title: "AI SaaS Acceleration Framework",
      action: "Combine:",
      products: ["NEXCORE", "DATA FABRIC", "INFRAFLOW"],
      outcome: "To launch AI-native SaaS products rapidly.",
      icon: <Rocket className="w-12 h-12 text-green-500" />
    },
    {
      id: "02",
      title: "Enterprise Modernization Program",
      action: "Integrate:",
      products: ["SENTRIX", "INFRAFLOW", "DATA FABRIC"],
      outcome: "To convert legacy infrastructure into AI-ready systems.",
      icon: <Building2 className="w-12 h-12 text-green-500" />
    },
    {
      id: "03",
      title: "Autonomous Operations Deployment",
      action: "Enable intelligent workflow automation using:",
      products: ["NEXCORE", "Infrastructure Intelligence"],
      outcome: "For end-to-end intelligent workflow automation.",
      icon: <Workflow className="w-12 h-12 text-green-500" />
    }
  ];

  return (
    <div className="min-h-screen bg-black text-gray-300 font-sans selection:bg-green-500 selection:text-black overflow-hidden pt-32 pb-20 relative">
      
      {/* Background Central Line for visual connection */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-green-900/30 to-transparent -translate-x-1/2 pointer-events-none hidden md:block z-0"></div>

      {/* HEADER SECTION */}
      <section className="relative px-4 text-center mb-40 z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-900/10 rounded-full blur-[150px] pointer-events-none"></div>
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="max-w-4xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full border border-green-500/30 bg-green-500/10 mb-8">
            <Layers className="w-5 h-5 text-green-500" />
            <span className="text-green-400 font-semibold tracking-widest uppercase text-sm">Application of Products</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tight uppercase">
            Solutions
          </h1>
          <p className="text-2xl text-gray-400 leading-relaxed font-light">
            We deploy our platforms across <span className="text-green-500 font-semibold">real-world business contexts.</span>
          </p>
        </motion.div>
      </section>

      {/* SOLUTIONS LIST - Spread out over massive vertical space */}
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {solutionsData.map((sol, index) => (
          <motion.section 
            key={index}
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, margin: "-200px" }} 
            variants={staggerContainer}
            className="min-h-[70vh] flex flex-col justify-center items-center text-center mb-32 last:mb-0"
          >
            {/* Massive faded number in background */}
            <div className="absolute text-[20rem] font-black text-white/[0.02] select-none pointer-events-none z-0 tracking-tighter">
              {sol.id}
            </div>

            <motion.div variants={fadeUp} className="relative z-10 w-full max-w-5xl bg-gray-950/40 backdrop-blur-md border border-gray-800 rounded-3xl p-10 md:p-20 hover:border-green-500/50 hover:shadow-[0_0_60px_rgba(0,255,0,0.1)] transition-all duration-700 group">
              
              <div className="flex justify-center mb-10">
                <div className="p-6 bg-black border border-gray-800 rounded-2xl group-hover:border-green-500/50 group-hover:scale-110 transition-all duration-500 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
                  {sol.icon}
                </div>
              </div>

              <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-green-400 transition-all duration-500">
                {sol.title}
              </h2>

              <div className="flex flex-col items-center">
                <p className="text-xl text-gray-500 uppercase tracking-widest font-semibold mb-8">
                  {sol.action}
                </p>

                {/* Products Combination Nodes */}
                <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 mb-16">
                  {sol.products.map((prod, i) => (
                    <React.Fragment key={i}>
                      <div className="px-6 py-4 bg-green-950/20 border border-green-500/30 rounded-xl text-green-400 font-bold text-lg md:text-xl tracking-wide shadow-[0_0_15px_rgba(0,255,0,0.05)] group-hover:shadow-[0_0_25px_rgba(0,255,0,0.2)] transition-shadow duration-500">
                        {prod}
                      </div>
                      {i < sol.products.length - 1 && (
                        <Plus className="w-8 h-8 text-gray-600" />
                      )}
                    </React.Fragment>
                  ))}
                </div>

                {/* Outcome Box */}
                <div className="w-full max-w-3xl flex flex-col md:flex-row items-center justify-center bg-black/50 border border-gray-800 rounded-2xl p-8 group-hover:border-green-500/20 transition-colors duration-500">
                  <ArrowRight className="w-8 h-8 text-green-500 mb-4 md:mb-0 md:mr-6 shrink-0 md:animate-pulse" />
                  <p className="text-2xl text-gray-300 font-medium leading-relaxed">
                    {sol.outcome}
                  </p>
                </div>
              </div>

            </motion.div>
          </motion.section>
        ))}
      </div>
      
    </div>
  );
};

export default Solutions;