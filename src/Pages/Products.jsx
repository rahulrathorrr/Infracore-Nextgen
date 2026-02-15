import React from 'react';
import { motion } from 'framer-motion';
import { 
  Cpu, Activity, ShieldCheck, Database, 
  AlertTriangle, CheckCircle2, Layers, Zap, Network, ShieldAlert, Target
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

const cardHover = "border border-gray-800 bg-gray-950/50 backdrop-blur-md hover:border-green-500/50 hover:shadow-[0_0_30px_rgba(0,255,0,0.15)] transition-all duration-500";

const Products = () => {
  return (
    <div className="min-h-screen bg-black text-gray-300 font-sans selection:bg-green-500 selection:text-black overflow-hidden pt-24">
      
      {/* PAGE HEADER */}
      <section className="relative py-20 px-4 text-center border-b border-gray-900">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-green-900/10 rounded-full blur-[120px] pointer-events-none"></div>
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tight">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-700">Products</span>
          </h1>
          <p className="text-xl text-gray-400 leading-relaxed">
            Proprietary platforms engineered by <span className="text-green-500 font-semibold">INFRACORE NEXTGEN</span> to enable organizations to deploy, govern, and scale intelligent systems securely.
          </p>
        </motion.div>
      </section>

      {/* 1. NEXCORE AI ENGINE */}
      <section className="py-32 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="mb-16">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full border border-green-500/30 bg-green-500/10 mb-6">
              <Cpu className="w-5 h-5 text-green-500" />
              <span className="text-green-400 font-semibold text-sm tracking-wider uppercase">AI Orchestration & Model Lifecycle</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">NEXCORE AI ENGINE™</h2>
            <p className="text-xl text-gray-400 max-w-3xl">Designed to centralize and automate the entire AI model lifecycle.</p>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-12">
            {/* Left Col - Problem & Use Cases */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="lg:col-span-4 space-y-8">
              <div className="p-8 rounded-2xl border border-red-900/30 bg-red-950/10">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center"><AlertTriangle className="mr-3 text-red-500"/> Problem It Solves</h3>
                <ul className="space-y-3 text-gray-400">
                  {["Model version conflicts", "High inference costs", "Poor monitoring visibility", "Data drift failures", "Deployment inconsistencies"].map((item, i) => (
                    <li key={i} className="flex items-start"><span className="text-red-500 mr-2">•</span> {item}</li>
                  ))}
                </ul>
              </div>
              <div className={`${cardHover} p-8 rounded-2xl`}>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center"><Target className="mr-3 text-green-500"/> Target Use Cases</h3>
                <ul className="space-y-3 text-gray-300 font-medium">
                  {["AI SaaS startups", "FinTech fraud detection systems", "Recommendation engines", "Predictive analytics platforms", "Enterprise decision-support systems"].map((item, i) => (
                    <li key={i} className="flex items-center"><CheckCircle2 className="w-4 h-4 text-green-500 mr-3"/> {item}</li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Right Col - Core Architecture */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="lg:col-span-8">
              <h3 className="text-2xl font-bold text-white mb-8 flex items-center"><Layers className="mr-3 text-green-500"/> Core Architecture Layers</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { num: "1", title: "Model Registry Layer", points: ["Centralized model version control", "Metadata tagging & audit history", "Deployment compatibility tracking"] },
                  { num: "2", title: "Inference Routing Engine", points: ["Intelligent request routing across models", "Cost-aware compute allocation", "Performance-based dynamic switching"] },
                  { num: "3", title: "Monitoring & Drift Detection", points: ["Real-time accuracy tracking", "Statistical anomaly detection", "Automated retraining triggers"] },
                  { num: "4", title: "Optimization Engine", points: ["Model compression recommendations", "Load balancing optimization", "Response latency reduction"] },
                  { num: "5", title: "API Deployment Gateway", points: ["Secure REST & event-based APIs", "Access control enforcement", "Rate-limiting & security throttling"] }
                ].map((layer, i) => (
                  <motion.div key={i} variants={fadeUp} className={`${cardHover} p-6 rounded-xl relative overflow-hidden group`}>
                    <div className="absolute -right-4 -top-4 text-6xl font-black text-gray-900 group-hover:text-green-900/20 transition-colors z-0">{layer.num}</div>
                    <div className="relative z-10">
                      <h4 className="text-lg font-bold text-green-400 mb-4">{layer.title}</h4>
                      <ul className="space-y-2 text-sm text-gray-400">
                        {layer.points.map((pt, idx) => <li key={idx} className="flex items-start"><div className="w-1.5 h-1.5 rounded-full bg-gray-600 mt-1.5 mr-2"></div>{pt}</li>)}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent max-w-7xl mx-auto"></div>

      {/* 2. INFRAFLOW */}
      <section className="py-32 px-4 relative">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-green-900/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="mb-16 text-right">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full border border-green-500/30 bg-green-500/10 mb-6 justify-end">
              <span className="text-green-400 font-semibold text-sm tracking-wider uppercase">Autonomous Cloud Infrastructure Intelligence</span>
              <Activity className="w-5 h-5 text-green-500" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">INFRAFLOW™</h2>
            <p className="text-xl text-gray-400 max-w-3xl ml-auto">Introduces predictive automation to infrastructure management.</p>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-12">
             {/* Left Col - Core Components (Flipped for layout variety) */}
             <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="lg:col-span-8 order-2 lg:order-1">
              <h3 className="text-2xl font-bold text-white mb-8 flex items-center"><Zap className="mr-3 text-green-500"/> Core Components</h3>
              <div className="space-y-6">
                {[
                  { title: "Predictive Scaling Engine", desc: "Uses historical workload patterns to forecast resource demand before traffic spikes occur." },
                  { title: "Cost Optimization Module", desc: "Identifies underutilized compute/storage resources and suggests or applies automated adjustments." },
                  { title: "Deployment Intelligence Layer", desc: "Analyzes CI/CD pipelines to detect inefficient build or deployment processes." },
                  { title: "Failure Prediction System", desc: "Uses anomaly detection algorithms to flag potential system breakdowns before they escalate." },
                  { title: "Uptime Governance Dashboard", desc: "Enterprise-grade monitoring with real-time visibility into Latency, Throughput, Error rates, and Infrastructure health." }
                ].map((comp, i) => (
                  <motion.div key={i} variants={fadeUp} className={`${cardHover} p-6 rounded-xl flex flex-col md:flex-row md:items-center gap-4`}>
                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-green-500/10 border border-green-500/30 text-green-500 font-bold text-xl shrink-0">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white mb-1">{comp.title}</h4>
                      <p className="text-sm text-gray-400">{comp.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Col - Problem & Impact */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="lg:col-span-4 space-y-8 order-1 lg:order-2">
              <div className="p-8 rounded-2xl border border-red-900/30 bg-red-950/10">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center"><AlertTriangle className="mr-3 text-red-500"/> Problem It Solves</h3>
                <ul className="space-y-3 text-gray-400">
                  {["Over-provisioned resources", "Unexpected outages", "High operational overhead", "Manual scaling decisions", "Delayed incident response"].map((item, i) => (
                    <li key={i} className="flex items-start"><span className="text-red-500 mr-2">•</span> {item}</li>
                  ))}
                </ul>
              </div>
              <div className={`${cardHover} p-8 rounded-2xl`}>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center"><Activity className="mr-3 text-green-500"/> Business Impact</h3>
                <ul className="space-y-3 text-gray-300 font-medium">
                  {["Reduced infrastructure waste", "Improved SLA compliance", "Lower downtime risk", "Scalable cloud growth"].map((item, i) => (
                    <li key={i} className="flex items-center"><CheckCircle2 className="w-4 h-4 text-green-500 mr-3"/> {item}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent max-w-7xl mx-auto"></div>

      {/* 3. SENTRIX AI */}
      <section className="py-32 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="mb-16">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full border border-green-500/30 bg-green-500/10 mb-6">
              <ShieldCheck className="w-5 h-5 text-green-500" />
              <span className="text-green-400 font-semibold text-sm tracking-wider uppercase">AI Governance & Explainability</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">SENTRIX AI™</h2>
            <p className="text-xl text-gray-400 max-w-3xl">Embeds accountability directly into AI systems.</p>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-12">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="lg:col-span-4 space-y-8">
              <div className="p-8 rounded-2xl border border-red-900/30 bg-red-950/10">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center"><ShieldAlert className="mr-3 text-red-500"/> Problem It Solves</h3>
                <ul className="space-y-3 text-gray-400">
                  {["Lack of decision traceability", "Regulatory exposure", "Ethical concerns", "Internal compliance risks"].map((item, i) => (
                    <li key={i} className="flex items-start"><span className="text-red-500 mr-2">•</span> {item}</li>
                  ))}
                </ul>
              </div>
              <div className={`${cardHover} p-8 rounded-2xl`}>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center"><CheckCircle2 className="mr-3 text-green-500"/> Ideal For</h3>
                <ul className="space-y-3 text-gray-300 font-medium">
                  {["BFSI institutions", "HealthTech platforms", "GovTech systems", "Enterprise AI adoption"].map((item, i) => (
                    <li key={i} className="flex items-center"><div className="w-1.5 h-1.5 rounded-full bg-green-500 mr-3"></div> {item}</li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="lg:col-span-8">
              <h3 className="text-2xl font-bold text-white mb-8 flex items-center"><Network className="mr-3 text-green-500"/> Functional Modules</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { title: "Decision Audit Layer", desc: "Logs every AI decision with input data references, model version identification, confidence scores, and timestamp tracking." },
                  { title: "Explainability Engine", desc: "Generates simplified explanation outputs for complex model decisions." },
                  { title: "Risk Scoring Framework", desc: "Evaluates AI outputs against predefined governance thresholds." },
                  { title: "Access Governance", desc: "Implements tier-based permissioning and system-level restrictions." },
                  { title: "Compliance Reporting Suite", desc: "Generates audit-ready documentation for internal or regulatory review." }
                ].map((mod, i) => (
                  <motion.div key={i} variants={fadeUp} className={`${cardHover} p-6 rounded-xl border-t-4 border-t-green-500/50`}>
                    <h4 className="text-lg font-bold text-white mb-3">{mod.title}</h4>
                    <p className="text-sm text-gray-400 leading-relaxed">{mod.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent max-w-7xl mx-auto"></div>

      {/* 4. NEXTGEN DATA FABRIC */}
      <section className="py-32 px-4 relative">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-green-900/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="mb-16 text-right">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full border border-green-500/30 bg-green-500/10 mb-6 justify-end">
              <span className="text-green-400 font-semibold text-sm tracking-wider uppercase">Distributed Data Engineering Backbone</span>
              <Database className="w-5 h-5 text-green-500" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">NEXTGEN DATA FABRIC™</h2>
            <p className="text-xl text-gray-400 max-w-3xl ml-auto">Creates a unified, scalable data backbone for AI systems.</p>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-12">
             <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="lg:col-span-8 order-2 lg:order-1">
              <h3 className="text-2xl font-bold text-white mb-8 flex items-center"><Layers className="mr-3 text-green-500"/> Architectural Components</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { title: "Ingestion Layer", points: ["Real-time streaming data", "Batch ingestion", "API-based ingestion"] },
                  { title: "Processing Engine", points: ["Event-driven transformations", "Data normalization", "Schema harmonization"] },
                  { title: "Secure Storage Abstraction", points: ["Distributed storage architecture", "Encryption-by-default", "Access-controlled retrieval"] },
                  { title: "AI-Ready Data Layer", points: ["Pre-structured datasets optimized for model training and inference."] },
                  { title: "Lifecycle Automation", points: ["Automated archiving, retention, and deletion policies."] }
                ].map((comp, i) => (
                  <motion.div key={i} variants={fadeUp} className={`${cardHover} p-6 rounded-xl`}>
                    <h4 className="text-lg font-bold text-green-400 mb-4">{comp.title}</h4>
                    <ul className="space-y-2 text-sm text-gray-400">
                      {comp.points.map((pt, idx) => <li key={idx} className="flex items-start"><div className="w-1.5 h-1.5 rounded-full bg-gray-600 mt-1.5 mr-2"></div>{pt}</li>)}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="lg:col-span-4 space-y-8 order-1 lg:order-2">
              <div className="p-8 rounded-2xl border border-red-900/30 bg-red-950/10">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center"><AlertTriangle className="mr-3 text-red-500"/> Problem It Solves</h3>
                <ul className="space-y-3 text-gray-400">
                  {["Fragmented data environments", "Inconsistent ingestion pipelines", "Poor synchronization", "Storage inefficiencies"].map((item, i) => (
                    <li key={i} className="flex items-start"><span className="text-red-500 mr-2">•</span> {item}</li>
                  ))}
                </ul>
              </div>
              <div className={`${cardHover} p-8 rounded-2xl`}>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center"><Database className="mr-3 text-green-500"/> Designed For</h3>
                <ul className="space-y-3 text-gray-300 font-medium">
                  {["AI-first SaaS platforms", "Data-heavy enterprises", "Analytics companies", "Real-time digital systems"].map((item, i) => (
                    <li key={i} className="flex items-center"><CheckCircle2 className="w-4 h-4 text-green-500 mr-3"/> {item}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Products;