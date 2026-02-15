import React from 'react';
import { motion } from 'framer-motion';
import { 
  Eye, Cpu, ShieldCheck, Server, Layers, GitBranch, 
  CheckCircle, XCircle, MapPin, Target, Workflow, Lock 
} from 'lucide-react';

// Animation Variants
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const cardHover = "border border-gray-800 bg-gray-950/40 backdrop-blur-sm hover:border-green-500/50 hover:shadow-[0_0_30px_rgba(0,255,0,0.15)] transition-all duration-500";

const VisionAndAbout = () => {
  return (
    <div className="min-h-screen bg-black text-gray-300 font-sans selection:bg-green-500 selection:text-black overflow-hidden">
      
      {/* 1. HERO SECTION - THE VISION */}
      <section className="relative w-full min-h-screen flex flex-col justify-center items-center text-center px-4 py-32">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-green-900/10 rounded-full blur-[150px] pointer-events-none"></div>
        
        <motion.div 
          initial="hidden" animate="visible" variants={fadeUp}
          className="relative z-10 max-w-5xl mx-auto"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full border border-green-500/30 bg-green-500/10 mb-8">
            <Eye className="w-5 h-5 text-green-500" />
            <span className="text-green-400 font-semibold tracking-widest uppercase text-sm">The Vision</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-tight tracking-tight">
            Intelligence Requires <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-700">Infrastructure</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed">
            Artificial intelligence without robust infrastructure becomes unstable, expensive, and risky.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-4xl mx-auto mb-16">
            {[
              "AI workloads scale automatically",
              "Infrastructure optimizes itself",
              "AI decisions remain explainable",
              "Governance is embedded in system design",
              "Enterprises can trust automated systems"
            ].map((item, i) => (
              <div key={i} className="flex items-center space-x-3 bg-gray-900/30 p-4 rounded-lg border border-gray-800">
                <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                <span className="text-gray-200">{item}</span>
              </div>
            ))}
          </div>

          <p className="text-2xl font-bold text-white">
            <span className="text-green-500">AROMATICS TECHNOSOFT</span> is building the underlying digital backbone required to make this possible.
          </p>
        </motion.div>
      </section>

      {/* 2. ABOUT US & ORIGIN */}
      <section className="py-32 bg-gradient-to-b from-black to-gray-950 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-4xl font-bold text-white mb-6">About Us</h2>
            <h3 className="text-2xl text-green-400 mb-6 font-semibold">Engineering the Core Infrastructure of the AI-First Economy</h3>
            <p className="text-lg leading-relaxed mb-6">
              AROMATICS TECHNOSOFT was founded with a clear technical thesis: Artificial intelligence will define the next digital era - but only organizations with resilient infrastructure will survive it.
            </p>
            <p className="text-lg leading-relaxed mb-6">
              While many companies focus on AI applications, very few focus on the underlying systems that make AI operational at scale. We exist to solve that foundational challenge.
            </p>
            <p className="text-lg leading-relaxed text-gray-200 font-medium">
              We are building infrastructure-level platforms that enable intelligent systems to function reliably, securely, and efficiently in real-world environments.
            </p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className={`${cardHover} p-10 rounded-2xl`}>
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center"><Target className="mr-3 text-green-500" /> Our Origin</h2>
            <p className="text-lg mb-6">
              Incorporated in January 2026 in Gurgaon, Haryana, with a long-term objective: To become a core technology infrastructure company supporting AI-native enterprises globally.
            </p>
            <div className="space-y-4">
              <p className="text-green-400 font-semibold">We tackle three major industry gaps:</p>
              <ul className="space-y-3">
                <li className="flex items-start"><XCircle className="w-5 h-5 text-red-500 mr-3 mt-1 flex-shrink-0"/> AI deployment chaos across production environments</li>
                <li className="flex items-start"><XCircle className="w-5 h-5 text-red-500 mr-3 mt-1 flex-shrink-0"/> Rising infrastructure costs without optimization intelligence</li>
                <li className="flex items-start"><XCircle className="w-5 h-5 text-red-500 mr-3 mt-1 flex-shrink-0"/> Lack of built-in governance mechanisms for automated systems</li>
              </ul>
            </div>
            <div className="mt-8 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
              <p className="text-white font-semibold text-center">We decided to build structured platforms - not short-term service contracts.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. WHAT WE ARE VS WHAT WE ARE NOT */}
      <section className="py-32 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid md:grid-cols-2 gap-10">
            
            <motion.div variants={fadeUp} className="p-10 rounded-2xl border border-green-500/30 bg-gradient-to-br from-green-900/20 to-black hover:shadow-[0_0_40px_rgba(0,255,0,0.2)] transition-all">
              <h3 className="text-3xl font-bold text-white mb-8 flex items-center"><CheckCircle className="mr-3 text-green-500 w-8 h-8"/> We Are</h3>
              <ul className="space-y-5 text-lg">
                {[
                  "A product-focused AI infrastructure company",
                  "A systems engineering organization",
                  "A research-driven technology builder",
                  "A long-term intellectual property creator"
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-gray-200"><div className="w-2 h-2 bg-green-500 rounded-full mr-4"></div>{item}</li>
                ))}
              </ul>
            </motion.div>

            <motion.div variants={fadeUp} className="p-10 rounded-2xl border border-red-500/20 bg-gradient-to-br from-red-900/10 to-black">
              <h3 className="text-3xl font-bold text-white mb-8 flex items-center"><XCircle className="mr-3 text-red-500 w-8 h-8"/> We Are Not</h3>
              <ul className="space-y-5 text-lg">
                {[
                  "A freelance development agency",
                  "A short-term outsourcing vendor",
                  "A generic software contractor"
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-gray-400"><div className="w-2 h-2 bg-red-500 rounded-full mr-4"></div>{item}</li>
                ))}
              </ul>
            </motion.div>

          </motion.div>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center text-xl text-green-400 font-semibold mt-12">
            Our aim is platform ownership, architectural depth, and scalable deployment frameworks.
          </motion.p>
        </div>
      </section>

      {/* 4. OUR CORE PHILOSOPHY */}
      <section className="py-32 bg-gray-950 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-4xl md:text-5xl font-bold text-center text-white mb-20">
            Our Core Philosophy
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-10">
            {[
              { title: "Infrastructure First", icon: <Server className="w-8 h-8 text-green-500 mb-4"/>, desc: "Applications evolve. Infrastructure sustains. Our architecture anticipates scale and complexity from day one.", points: ["Growth is inevitable", "Traffic will spike", "Models will drift", "Security threats will emerge"] },
              { title: "Intelligence Must Be Governed", icon: <ShieldCheck className="w-8 h-8 text-green-500 mb-4"/>, desc: "AI systems without traceability introduce risk. Governance is embedded at system level - not added later.", points: ["Monitoring", "Logging", "Audit layers", "Access control", "Decision traceability"] },
              { title: "Automation Over Manual", icon: <Cpu className="w-8 h-8 text-green-500 mb-4"/>, desc: "Manual cloud management is inefficient. We build systems that optimize without human micromanagement.", points: ["Predict workload spikes", "Adjust resources automatically", "Detect anomalies", "Optimize cost"] },
              { title: "Long-Term Technical Assets", icon: <Layers className="w-8 h-8 text-green-500 mb-4"/>, desc: "We focus on creating proprietary frameworks that evolve over time.", points: ["Modular architecture", "Versioned upgrades", "Backward compatibility", "Enterprise extensibility"] }
            ].map((phil, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp} className={`${cardHover} p-8 rounded-2xl group`}>
                {phil.icon}
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors">{phil.title}</h3>
                <p className="text-gray-400 mb-6">{phil.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {phil.points.map((pt, idx) => (
                    <span key={idx} className="px-3 py-1 text-xs font-medium bg-gray-900 border border-gray-700 rounded-full text-gray-300">{pt}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WORKFLOW (PHASES) */}
      <section className="py-32 px-4 relative">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">How We Work</h2>
            <p className="text-xl text-green-400">A structured execution model.</p>
          </div>

          <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-green-500 before:via-gray-800 before:to-transparent">
            {[
              { phase: "Phase 1", title: "Research & Problem Definition", desc: "We do not build speculative products. We build solutions to structural inefficiencies.", points: ["Analyze real-world bottlenecks", "Study failure patterns", "Evaluate cost inefficiencies", "Map friction points"] },
              { phase: "Phase 2", title: "Architecture Blueprinting", desc: "Every product begins as a systems architecture document.", points: ["Data flow mapping", "Dependency modeling", "Risk assessment", "Performance benchmarking", "Security modeling"] },
              { phase: "Phase 3", title: "Modular Development", desc: "This ensures flexibility and long-term upgradeability.", points: ["Core engine layer", "Monitoring systems", "API gateways", "Interface dashboards", "Security wrappers"] },
              { phase: "Phase 4", title: "Internal Stress Testing", desc: "We measure performance under stress - not just normal conditions.", points: ["Load simulation", "Failure injection", "Cost stress modeling", "Latency benchmarking", "Security validation"] },
              { phase: "Phase 5", title: "Controlled Deployment", desc: "Products are first deployed in controlled environments.", points: ["Stability", "Scalability", "Governance reliability", "Resource efficiency"] },
              { phase: "Phase 6", title: "Continuous Optimization", desc: "After deployment, our systems evolve.", points: ["Feedback refinement", "Monitoring analytics", "Performance recalibration", "Cost tuning"] },
            ].map((step, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-black bg-green-500 text-black font-bold shadow-[0_0_20px_rgba(0,255,0,0.5)] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  {i + 1}
                </div>
                <div className={`w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] ${cardHover} p-6 rounded-2xl`}>
                  <span className="text-green-500 font-bold text-sm uppercase tracking-wider">{step.phase}</span>
                  <h3 className="text-2xl font-bold text-white mt-2 mb-4">{step.title}</h3>
                  <ul className="list-disc list-inside text-gray-400 space-y-2 mb-4">
                    {step.points.map((pt, idx) => <li key={idx}>{pt}</li>)}
                  </ul>
                  <p className="text-gray-300 font-medium italic border-t border-gray-800 pt-4">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ORG STRUCTURE & SECURITY */}
      <section className="py-32 bg-gray-950 px-4">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center"><Workflow className="mr-4 text-green-500"/> Organizational Structure</h2>
            <div className="space-y-6">
              {[
                { title: "Engineering Division", desc: "Responsible for architecture, system design, and infrastructure development." },
                { title: "AI Research Division", desc: "Focuses on model optimization, efficiency algorithms, and orchestration intelligence." },
                { title: "Infrastructure & DevOps", desc: "Handles automation frameworks and deployment systems." },
                { title: "Security & Governance", desc: "Implements compliance-ready architecture and audit mechanisms." },
                { title: "Product Strategy", desc: "Aligns technology development with long-term platform goals." }
              ].map((org, i) => (
                <div key={i} className="p-5 bg-black border border-gray-800 rounded-xl hover:border-green-500/30 transition-colors">
                  <h4 className="text-xl font-bold text-gray-200 mb-2">{org.title}</h4>
                  <p className="text-gray-500">{org.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <div className={`${cardHover} p-10 rounded-2xl mb-10`}>
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center"><Lock className="mr-4 text-green-500"/> Commitment to Security</h2>
              <p className="text-gray-300 mb-6 font-medium">We operate under a security-by-design methodology. Security is integrated across:</p>
              <ul className="space-y-3 text-gray-400">
                {["Encrypted communication protocols", "Access control enforcement", "Role-based permissioning", "Secure API gateway design", "Continuous monitoring systems"].map((item, i) => (
                  <li key={i} className="flex items-center"><div className="w-1.5 h-1.5 bg-green-500 mr-3"></div>{item}</li>
                ))}
              </ul>
            </div>

            <div className={`${cardHover} p-10 rounded-2xl`}>
              <h2 className="text-3xl font-bold text-white mb-6">Innovation Direction (2026–2028)</h2>
              <p className="text-green-400 mb-6 font-medium">Our long-term goal is to develop intellectual property in AI infrastructure optimization.</p>
              <div className="flex flex-wrap gap-3">
                {["Cost-aware AI inference routing", "Infrastructure anomaly forecasting", "Autonomous scaling intelligence", "Model lifecycle governance", "AI audit automation systems"].map((tag, i) => (
                  <span key={i} className="px-4 py-2 bg-gray-900 border border-gray-800 rounded-md text-sm text-gray-300">{tag}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 7. FOOTER AREA (LOCATION & LOOKING FORWARD) */}
      <section className="py-32 relative flex flex-col items-center text-center px-4 border-t border-gray-900">
        <div className="absolute inset-0 bg-gradient-to-t from-green-900/10 to-transparent pointer-events-none"></div>
        
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-4xl z-10 mb-20">
          <h2 className="text-5xl font-black text-white mb-8">Looking Forward</h2>
          <p className="text-2xl text-gray-300 leading-relaxed mb-6">
            AROMATICS TECHNOSOFT is at the beginning of its journey. We are building foundational systems designed to support the next generation of AI-native companies - not just in India, but globally.
          </p>
          <p className="text-3xl font-bold text-green-500 mt-10">
            The next decade will belong to organizations that control their infrastructure layer. <br/><span className="text-white">We intend to be one of them.</span>
          </p>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="flex flex-col items-center p-8 border border-gray-800 rounded-2xl bg-black/50 backdrop-blur-md z-10">
          <MapPin className="w-8 h-8 text-green-500 mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">AROMATICS TECHNOSOFT</h3>
          <p className="text-gray-400">86, Hewo Apartment, Sector-31-32A</p>
          <p className="text-gray-400">Gurgaon, Sadar Bazar, Haryana, India – 122001</p>
          <div className="mt-4 pt-4 border-t border-gray-800 w-full">
            <p className="text-sm text-gray-500 uppercase tracking-widest">Incorporated: 2 January 2026</p>
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default VisionAndAbout;