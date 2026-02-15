import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Cookie, Briefcase, ChevronRight } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-black text-gray-300 font-sans selection:bg-green-500 selection:text-black overflow-hidden pt-32 pb-40 relative">
      
      {/* Background Glow */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-green-900/10 rounded-full blur-[200px] pointer-events-none z-0"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="mb-16">
          <div className="inline-flex items-center space-x-3 px-5 py-2 rounded-full border border-green-500/30 bg-green-500/10 mb-6">
            <ShieldCheck className="w-5 h-5 text-green-500" />
            <span className="text-green-400 font-bold tracking-widest uppercase text-xs">Legal Documentation</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
            Privacy <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-700">Policy</span>
          </h1>
          <p className="text-gray-400 text-lg">
            Effective Date: <span className="text-white font-medium">2 January 2026</span><br/>
            Last Updated: <span className="text-white font-medium">[Insert Date]</span>
          </p>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="space-y-16">
          
          {/* Main Privacy Policy Section */}
          <div className="prose prose-invert max-w-none">
            <p className="text-xl text-gray-300 leading-relaxed mb-10">
              <span className="text-green-500 font-bold">INFRACORE NEXTGEN PRIVATE LIMITED</span> (“Company”, “we”, “our”, “us”) is committed to protecting the privacy and security of individuals who visit our website or engage with our services. This Privacy Policy explains how we collect, use, disclose, store, and safeguard personal information.
            </p>

            <div className="space-y-10">
              <section>
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center"><ChevronRight className="text-green-500 mr-2"/> 1. Information We Collect</h2>
                <p className="text-gray-400 mb-4">We may collect the following categories of information:</p>
                
                <h3 className="text-lg font-semibold text-gray-200 mt-4 mb-2">A. Information You Voluntarily Provide</h3>
                <ul className="list-none space-y-2 pl-4 border-l border-gray-800 mb-6">
                  {["Full name", "Email address", "Phone number", "Company name", "Job title", "Project details or inquiries", "Resume/CV (for careers page submissions)"].map((item, i) => <li key={i} className="text-gray-400 flex items-center"><div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-3"></div>{item}</li>)}
                </ul>

                <h3 className="text-lg font-semibold text-gray-200 mt-4 mb-2">B. Automatically Collected Information</h3>
                <ul className="list-none space-y-2 pl-4 border-l border-gray-800 mb-6">
                  {["IP address", "Browser type and version", "Device identifiers", "Operating system", "Referring website", "Pages visited and time spent", "Cookies and tracking technologies"].map((item, i) => <li key={i} className="text-gray-400 flex items-center"><div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-3"></div>{item}</li>)}
                </ul>

                <h3 className="text-lg font-semibold text-gray-200 mt-4 mb-2">C. Business Information</h3>
                <p className="text-gray-400 pl-4 border-l border-gray-800">If you engage with us for services, we may collect contractual, billing, and project-related information.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center"><ChevronRight className="text-green-500 mr-2"/> 2. How We Use Your Information</h2>
                <p className="text-gray-400 mb-4">We process information for legitimate business purposes, including:</p>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                  {["Responding to inquiries", "Evaluating partnership opportunities", "Recruitment and hiring processes", "Improving website functionality", "Maintaining system security", "Preventing fraud or misuse", "Complying with legal obligations"].map((item, i) => (
                    <li key={i} className="bg-gray-900/50 border border-gray-800 p-3 rounded-lg text-gray-400 text-sm flex items-center"><div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-3"></div>{item}</li>
                  ))}
                </ul>
                <p className="text-green-400 font-medium">We do not sell personal data to third parties.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center"><ChevronRight className="text-green-500 mr-2"/> 3. Legal Basis for Processing</h2>
                <ul className="flex flex-wrap gap-3">
                  {["Consent", "Performance of a contract", "Compliance with legal obligations", "Legitimate business interests"].map((item, i) => (
                    <li key={i} className="px-4 py-2 rounded-full border border-gray-700 bg-gray-900 text-gray-300 text-sm">{item}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center"><ChevronRight className="text-green-500 mr-2"/> 4. Data Retention</h2>
                <p className="text-gray-400 mb-4">We retain personal data only for as long as necessary to:</p>
                <ul className="list-disc list-inside space-y-2 text-gray-400">
                  <li>Fulfill the purpose for which it was collected</li>
                  <li>Comply with regulatory requirements</li>
                  <li>Resolve disputes</li>
                  <li>Enforce agreements</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center"><ChevronRight className="text-green-500 mr-2"/> 5. Data Security</h2>
                <p className="text-gray-400 mb-4">We implement technical and organizational safeguards including:</p>
                <ul className="list-disc list-inside space-y-2 text-gray-400 mb-4">
                  <li>Encryption protocols</li>
                  <li>Access control restrictions</li>
                  <li>Secure hosting environments</li>
                  <li>Role-based data access</li>
                  <li>Continuous monitoring mechanisms</li>
                </ul>
                <p className="text-gray-500 italic">However, no online transmission method is 100% secure.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center"><ChevronRight className="text-green-500 mr-2"/> 6. Cookies & Tracking</h2>
                <p className="text-gray-400 mb-2">Our website may use cookies to improve user experience, analyze traffic patterns, and store preferences.</p>
                <p className="text-gray-400">Users may disable cookies via browser settings.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center"><ChevronRight className="text-green-500 mr-2"/> 7. Third-Party Links</h2>
                <p className="text-gray-400">Our website may contain links to external websites. We are not responsible for the privacy practices of those third parties.</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center"><ChevronRight className="text-green-500 mr-2"/> 8. Your Rights</h2>
                <p className="text-gray-400 mb-4">Depending on jurisdiction, users may have the right to: Access personal data, Correct inaccurate data, Request deletion, Restrict processing, or Withdraw consent.</p>
                <p className="text-gray-400">Requests may be submitted via: <a href="mailto:hello@nextgeninfra.in" className="text-green-400 hover:underline">hello@nextgeninfra.in</a></p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center"><ChevronRight className="text-green-500 mr-2"/> 9. Policy Updates</h2>
                <p className="text-gray-400">We reserve the right to update this Privacy Policy periodically. Continued use of the website constitutes acceptance of changes.</p>
              </section>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-gray-800 my-16"></div>

          {/* Additional Policies Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            
            {/* Cookie Policy Card */}
            <div className="bg-gray-900/40 border border-gray-800 p-8 rounded-2xl hover:border-green-500/30 transition-colors">
              <Cookie className="w-8 h-8 text-green-500 mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">Cookie Policy</h3>
              <p className="text-gray-400 mb-4">INFRACORE NEXTGEN PRIVATE LIMITED uses cookies to enhance website functionality and improve user experience.</p>
              <h4 className="text-white font-semibold mb-2">Types We May Use:</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-400 mb-4 text-sm">
                <li>Essential cookies</li>
                <li>Performance analytics cookies</li>
                <li>Functional preference cookies</li>
              </ul>
              <p className="text-gray-500 text-sm">Users may disable cookies via browser settings. Disabling cookies may affect website performance.</p>
            </div>

            {/* Recruitment Policy Card */}
            <div className="bg-gray-900/40 border border-gray-800 p-8 rounded-2xl hover:border-green-500/30 transition-colors">
              <Briefcase className="w-8 h-8 text-green-500 mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">Recruitment Privacy</h3>
              <p className="text-gray-400 mb-4">When applying for roles:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-400 mb-6 text-sm">
                <li>Resumes and personal details are collected solely for recruitment evaluation</li>
                <li>Information is reviewed by authorized personnel only</li>
                <li>Data may be retained for future hiring considerations</li>
                <li>Candidates may request deletion of their application data</li>
              </ul>
              <p className="text-gray-500 text-sm italic">No recruitment decision is guaranteed until formal employment documentation is executed.</p>
            </div>

          </div>

        </motion.div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;