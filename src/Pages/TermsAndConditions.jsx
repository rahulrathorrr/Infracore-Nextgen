import React from 'react';
import { motion } from 'framer-motion';
import { FileText, AlertTriangle, Copyright, Ban, ChevronRight } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const TermsAndConditions = () => {
  return (
    <div className="min-h-screen bg-black text-gray-300 font-sans selection:bg-green-500 selection:text-black overflow-hidden pt-32 pb-40 relative">
      
      {/* Background Glow */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-green-900/10 rounded-full blur-[180px] pointer-events-none z-0"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="mb-16 border-b border-gray-800 pb-10">
          <div className="inline-flex items-center space-x-3 px-5 py-2 rounded-full border border-green-500/30 bg-green-500/10 mb-6">
            <FileText className="w-5 h-5 text-green-500" />
            <span className="text-green-400 font-bold tracking-widest uppercase text-xs">Legal Documentation</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
            Terms & <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-700">Conditions</span>
          </h1>
          <p className="text-gray-400 text-lg mb-6">
            Effective Date: <span className="text-white font-medium">2 January 2026</span>
          </p>
          <p className="text-xl text-gray-300 leading-relaxed">
            These Terms & Conditions govern your access to and use of <span className="text-green-500 font-medium">nextgeninfra.in</span> operated by <span className="font-bold text-white">INFRACORE NEXTGEN PRIVATE LIMITED</span>. By accessing this website, you agree to comply with these terms.
          </p>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="space-y-16">
          
          {/* Main Terms Section */}
          <div className="space-y-12">
            
            <section>
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center"><ChevronRight className="text-green-500 mr-2"/> 1. Website Purpose</h2>
              <p className="text-gray-400 mb-4">This website provides:</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                {["Information about our products and services", "Company updates and research insights", "Career opportunities", "Contact and partnership forms"].map((item, i) => (
                  <li key={i} className="bg-gray-900/40 border border-gray-800 p-3 rounded-lg text-gray-400 text-sm flex items-center"><div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-3"></div>{item}</li>
                ))}
              </ul>
              <p className="text-gray-500 italic">All content is for informational purposes only.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center"><ChevronRight className="text-green-500 mr-2"/> 2. Acceptable Use</h2>
              <p className="text-gray-400 mb-4">Users agree not to:</p>
              <ul className="list-none space-y-2 pl-4 border-l-2 border-red-500/50">
                {["Attempt unauthorized system access", "Introduce malicious code", "Disrupt website functionality", "Misrepresent identity", "Submit false or misleading information"].map((item, i) => <li key={i} className="text-gray-300">{item}</li>)}
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center"><ChevronRight className="text-green-500 mr-2"/> 3. Intellectual Property</h2>
              <p className="text-gray-400 mb-4">All content including Text, Logos, Product names, Design elements, Technical descriptions, and Graphics are the intellectual property of INFRACORE NEXTGEN PRIVATE LIMITED unless otherwise stated.</p>
              <p className="text-red-400 font-medium">Unauthorized reproduction, distribution, or modification is prohibited.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center"><ChevronRight className="text-green-500 mr-2"/> 4. Product & Service Information</h2>
              <p className="text-gray-400 mb-4">Descriptions of products or solutions on the website are for general informational purposes and may evolve as part of our ongoing development roadmap. We reserve the right to modify product features without prior notice.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center"><ChevronRight className="text-green-500 mr-2"/> 5. User Submissions</h2>
              <p className="text-gray-400 mb-4">Information submitted through forms does not create: A contractual relationship, An employment guarantee, or A partnership agreement.</p>
              <p className="text-gray-300 font-medium">Formal agreements must be executed in writing.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center"><ChevronRight className="text-green-500 mr-2"/> 6. Limitation of Liability</h2>
              <p className="text-gray-400 mb-4">To the fullest extent permitted by law, the Company shall not be liable for:</p>
              <ul className="flex flex-wrap gap-3 mb-4">
                {["Indirect damages", "Business interruption", "Data loss", "Reliance on website content"].map((item, i) => (
                  <li key={i} className="px-4 py-2 rounded-md border border-gray-800 bg-gray-900/50 text-gray-400 text-sm">{item}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center"><ChevronRight className="text-green-500 mr-2"/> 7. Governing Law</h2>
              <p className="text-gray-400">These Terms shall be governed by and interpreted in accordance with the laws of India. Any disputes shall be subject to jurisdiction in Haryana, India.</p>
            </section>
            
          </div>

          {/* Additional Notices Section */}
          <div className="mt-20 pt-16 border-t border-gray-800 space-y-8">
            
            {/* Disclaimer */}
            <div className="bg-gray-900/30 border border-gray-800 p-6 rounded-2xl flex flex-col md:flex-row gap-6 items-start">
              <div className="p-4 bg-black rounded-xl border border-gray-700 shrink-0"><AlertTriangle className="w-6 h-6 text-yellow-500" /></div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Disclaimer</h3>
                <p className="text-gray-400 text-sm mb-3">The information provided on nextgeninfra.in is for general informational purposes only. While we strive to ensure accuracy, we make no warranties regarding: Completeness, Reliability, Technical accuracy, or Future product performance.</p>
                <p className="text-gray-500 text-sm italic">Product roadmaps and forward-looking statements represent current development intentions and may change. The Company is not responsible for decisions made based on website content.</p>
              </div>
            </div>

            {/* Acceptable Use */}
            <div className="bg-gray-900/30 border border-gray-800 p-6 rounded-2xl flex flex-col md:flex-row gap-6 items-start">
              <div className="p-4 bg-black rounded-xl border border-gray-700 shrink-0"><Ban className="w-6 h-6 text-red-500" /></div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Acceptable Use Policy</h3>
                <p className="text-gray-400 text-sm mb-3">Users must not: Reverse engineer website components, Attempt scraping of proprietary information, Engage in automated attacks, or Use the website for unlawful activities.</p>
                <p className="text-red-400 text-sm font-medium">Violation may result in restricted access and legal action.</p>
              </div>
            </div>

            {/* Copyright */}
            <div className="bg-black border border-gray-800 p-6 rounded-2xl flex items-center gap-4">
              <Copyright className="w-6 h-6 text-green-500 shrink-0" />
              <p className="text-gray-400 font-medium">
                © 2026 INFRACORE NEXTGEN PRIVATE LIMITED. All rights reserved.
              </p>
            </div>

          </div>

        </motion.div>
      </div>
    </div>
  );
};

export default TermsAndConditions;