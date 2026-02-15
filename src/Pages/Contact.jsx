import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Send, CheckCircle2, Building2 } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const Contact = () => {
  const [formState, setFormState] = useState('idle'); // 'idle', 'submitting', 'success'
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    brief: '',
    email: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormState('submitting');
    
    // Simulate API call/Network request delay
    setTimeout(() => {
      setFormState('success');
      // Optional: Reset form after some time
      setTimeout(() => {
        setFormState('idle');
        setFormData({ name: '', company: '', brief: '', email: '' });
      }, 5000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-black text-gray-300 font-sans selection:bg-green-500 selection:text-black overflow-hidden pt-32 pb-40 relative">
      
      {/* Background Ambience */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-green-900/10 rounded-full blur-[200px] pointer-events-none z-0"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-green-900/5 rounded-full blur-[150px] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* LEFT COLUMN - CONTACT INFO */}
          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={fadeUp} 
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <div className="inline-flex items-center space-x-3 px-5 py-2.5 rounded-full border border-green-500/30 bg-green-500/10 mb-8 w-fit shadow-[0_0_20px_rgba(0,255,0,0.1)]">
              <Mail className="w-5 h-5 text-green-500" />
              <span className="text-green-400 font-bold tracking-widest uppercase text-sm">Contact Us</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black text-white mb-10 tracking-tight">
              Get in <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-700">Touch.</span>
            </h1>

            <div className="space-y-10 mt-8">
              {/* Company & Address */}
              <div className="flex items-start group">
                <div className="p-4 bg-gray-900/50 border border-gray-800 rounded-xl mr-6 group-hover:border-green-500/50 group-hover:bg-green-500/10 transition-colors duration-300">
                  <MapPin className="w-8 h-8 text-green-500" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 flex items-center">
                    <Building2 className="w-5 h-5 mr-2 text-gray-500" /> 
                    INFRACORE NEXTGEN
                  </h3>
                  <p className="text-gray-400 leading-relaxed font-medium">
                    PRIVATE LIMITED<br />
                    86, Hewo Apartment, Sector-31-32A<br />
                    Gurgaon, Haryana – 122001<br />
                    India
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start group">
                <div className="p-4 bg-gray-900/50 border border-gray-800 rounded-xl mr-6 group-hover:border-green-500/50 group-hover:bg-green-500/10 transition-colors duration-300">
                  <Mail className="w-8 h-8 text-green-500" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Official Support</h3>
                  <a href="mailto:hello@nextgeninfra.in" className="text-green-400 hover:text-green-300 text-lg font-medium transition-colors">
                    hello@nextgeninfra.in
                  </a>
                </div>
              </div>
            </div>
          </motion.div>


          {/* RIGHT COLUMN - CONVERSATIONAL FORM */}
          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={fadeUp} 
            className="lg:col-span-7 relative"
          >
            <div className="bg-gray-950/40 backdrop-blur-xl border border-gray-800 p-8 md:p-14 rounded-[2.5rem] relative overflow-hidden shadow-2xl">
              
              {/* Glowing Top Border */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent opacity-50"></div>

              {formState === 'success' ? (
                // SUCCESS STATE UI
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  className="flex flex-col items-center justify-center text-center h-full min-h-[500px] py-20"
                >
                  <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mb-8 relative">
                    <div className="absolute inset-0 border-2 border-green-500 rounded-full animate-ping opacity-20"></div>
                    <CheckCircle2 className="w-12 h-12 text-green-500" />
                  </div>
                  <h3 className="text-4xl font-bold text-white mb-4">Message Sent!</h3>
                  <p className="text-xl text-gray-400 max-w-md">
                    Thank you for reaching out to INFRACORE NEXTGEN. Our team will get back to you shortly.
                  </p>
                </motion.div>
              ) : (
                // CONVERSATIONAL FORM UI
                <form onSubmit={handleSubmit} className="space-y-12">
                  
                  {/* Field 1 */}
                  <div className="relative group">
                    <label className="text-3xl md:text-[2.5rem] font-serif text-white leading-tight block mb-4">
                      Hello Team <span className="text-green-500">INFRACORE</span>, <br className="hidden md:block"/> my name is
                    </label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="TYPE YOUR NAME" 
                      className="w-full bg-transparent border-b border-gray-800 pb-3 text-sm md:text-base font-sans uppercase tracking-widest text-green-400 focus:border-green-500 focus:outline-none transition-colors placeholder-gray-700"
                    />
                  </div>

                  {/* Field 2 */}
                  <div className="relative group">
                    <label className="text-3xl md:text-[2.5rem] font-serif text-white leading-tight block mb-4">
                      and I <span className="text-green-500">work</span> in
                    </label>
                    <input 
                      type="text" 
                      name="company"
                      required
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="TYPE YOUR COMPANY" 
                      className="w-full bg-transparent border-b border-gray-800 pb-3 text-sm md:text-base font-sans uppercase tracking-widest text-green-400 focus:border-green-500 focus:outline-none transition-colors placeholder-gray-700"
                    />
                  </div>

                  {/* Field 3 */}
                  <div className="relative group">
                    <label className="text-3xl md:text-[2.5rem] font-serif text-white leading-tight block mb-4">
                      <span className="text-green-500">Also,</span> here's my brief
                    </label>
                    <textarea 
                      name="brief"
                      required
                      rows="1"
                      value={formData.brief}
                      onChange={handleChange}
                      placeholder="TYPE YOUR MESSAGE" 
                      className="w-full bg-transparent border-b border-gray-800 pb-3 text-sm md:text-base font-sans uppercase tracking-widest text-green-400 focus:border-green-500 focus:outline-none transition-colors placeholder-gray-700 resize-none overflow-hidden min-h-[40px]"
                      onInput={(e) => {
                        e.target.style.height = 'auto';
                        e.target.style.height = (e.target.scrollHeight) + 'px';
                      }}
                    ></textarea>
                  </div>

                  {/* Field 4 */}
                  <div className="relative group">
                    <label className="text-3xl md:text-[2.5rem] font-serif text-white leading-tight block mb-4">
                      You can reach me by <span className="text-green-500">email</span> at
                    </label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="TYPE YOUR EMAIL ADDRESS" 
                      className="w-full bg-transparent border-b border-gray-800 pb-3 text-sm md:text-base font-sans uppercase tracking-widest text-green-400 focus:border-green-500 focus:outline-none transition-colors placeholder-gray-700"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-8">
                    <button 
                      type="submit" 
                      disabled={formState === 'submitting'}
                      className="group flex items-center justify-center space-x-3 w-full md:w-auto px-10 py-5 bg-green-500 text-black font-bold text-lg rounded-full hover:bg-green-400 hover:shadow-[0_0_30px_rgba(0,255,0,0.3)] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      <span>{formState === 'submitting' ? 'SENDING...' : 'SEND MESSAGE'}</span>
                      {formState !== 'submitting' && (
                        <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      )}
                    </button>
                  </div>

                </form>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Contact;