'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { 
  ChefHat, 
  Mail, 
  Phone, 
  Instagram, 
  MapPin, 
  Calendar, 
  Languages, 
  GraduationCap, 
  Briefcase, 
  Car, 
  Sprout,
  MessageSquare,
  ExternalLink
} from 'lucide-react';

export default function PortfolioPage() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <main className="min-h-screen w-full max-w-[100vw] overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full max-w-[100vw] flex items-center justify-center bg-stone-900 text-stone-50 overflow-hidden">
        <div className="absolute inset-0 opacity-40">
           <Image 
            src="https://picsum.photos/seed/kitchen/1920/1080?blur=2" 
            alt="Kitchen Background" 
            fill
            className="object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-8 inline-block"
          >
            <div className="w-32 h-32 md:w-48 md:h-48 rounded-full border-4 border-stone-50 overflow-hidden mx-auto shadow-2xl relative">
              <Image 
                src="/Picture.jpeg" 
                alt="Jahirul Islam" 
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-7xl font-serif mb-4"
          >
            Jahirul Islam
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl md:text-2xl font-light tracking-widest uppercase text-stone-300"
          >
            Professional Chef & Kitchen Helper
          </motion.p>
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-8 flex flex-wrap justify-center gap-4"
          >
            <a href="#contact" className="px-8 py-3 bg-stone-50 text-stone-900 rounded-full font-medium hover:bg-stone-200 transition-colors">
              Get in Touch
            </a>
            <a href="#experience" className="px-8 py-3 border border-stone-50 rounded-full font-medium hover:bg-stone-50/10 transition-colors">
              View Experience
            </a>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 w-full max-w-[100vw] md:max-w-4xl mx-auto overflow-hidden">
        <motion.div {...fadeIn} className="text-center mb-16">
          <h2 className="text-sm uppercase tracking-[0.3em] text-stone-500 mb-4">About Me</h2>
          <p className="text-3xl md:text-4xl font-serif leading-relaxed">
            &quot;I am a very dedicated and punctual individual. I am a fast learner and always eager to improve my skills. I work well in a team and can adapt quickly to new environments.&quot;
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div {...fadeIn} className="space-y-6">
            <h3 className="text-xl font-serif border-b border-stone-200 pb-2">Personal Details</h3>
            <ul className="space-y-4 text-stone-600">
              <li className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-stone-400" />
                <span>Born: 16 May 1981 in Gazipur, Bangladesh</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-stone-400" />
                <span>Nationality: Bangladeshi</span>
              </li>
              <li className="flex items-center gap-3">
                <ChefHat className="w-5 h-5 text-stone-400" />
                <span>Specialization: Kitchen Operations & Food Prep</span>
              </li>
            </ul>
          </motion.div>

          <motion.div {...fadeIn} className="space-y-6">
            <h3 className="text-xl font-serif border-b border-stone-200 pb-2">Rongin Fashion</h3>
            <p className="text-stone-600 leading-relaxed">
              In addition to my culinary expertise, I am the founder of <strong>Rongin Fashion</strong>, representing my commitment to quality and style in all my endeavors.
            </p>
            <div className="flex gap-4">
               <a href="https://instagram.com/ronginfashion310" target="_blank" className="flex items-center gap-2 text-stone-900 hover:underline">
                <Instagram className="w-5 h-5" />
                <span>@ronginfashion310</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-stone-100 px-4 w-full max-w-[100vw] overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <motion.div {...fadeIn} className="mb-16">
            <h2 className="text-sm uppercase tracking-[0.3em] text-stone-500 mb-4">Work Experience</h2>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
                <div>
                  <h3 className="text-2xl font-serif">Kitchen Helper</h3>
                  <p className="text-stone-500">CAIS DO TEJO RESTAURANT AND BAR</p>
                </div>
                <div className="text-right">
                  <span className="px-4 py-1 bg-stone-100 rounded-full text-sm font-medium">2010 — Present</span>
                  <p className="text-sm text-stone-400 mt-1">Lisbon, Portugal</p>
                </div>
              </div>
              <ul className="space-y-3 text-stone-600 list-disc list-inside">
                <li>Assisted in comprehensive food preparation and kitchen operations.</li>
                <li>Maintained rigorous cleanliness and hygiene standards.</li>
                <li>Provided dedicated support to chefs and senior kitchen staff.</li>
                <li>Adapted to fast-paced restaurant environments in Lisbon.</li>
              </ul>
            </div>
          </motion.div>

          <motion.div {...fadeIn}>
             <h2 className="text-sm uppercase tracking-[0.3em] text-stone-500 mb-4">Education</h2>
             <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200">
               <div className="flex items-start gap-4">
                 <GraduationCap className="w-8 h-8 text-stone-400 mt-1" />
                 <div>
                   <h3 className="text-xl font-serif">Higher Secondary Certificate</h3>
                   <p className="text-stone-500">Dhaka Education Board | 2014 — 2015</p>
                   <p className="text-sm text-stone-400 mt-2">Field of study: Arts and Humanities</p>
                 </div>
               </div>
             </div>
          </motion.div>
        </div>
      </section>

      {/* Skills & Languages */}
      <section className="py-24 px-4 w-full max-w-[100vw] lg:max-w-6xl mx-auto overflow-hidden">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Skills */}
          <motion.div {...fadeIn} className="md:col-span-2">
            <h2 className="text-sm uppercase tracking-[0.3em] text-stone-500 mb-8">Professional Skills</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                "Food Preparation", "Kitchen Operations", "Hygiene Standards", 
                "Teamwork", "Time Management", "Microsoft Office", 
                "Google Drive", "Excel", "PowerPoint", "Driving"
              ].map((skill) => (
                <div key={skill} className="p-4 bg-white border border-stone-100 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <p className="text-sm font-medium text-stone-700">{skill}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-12 p-6 bg-stone-900 text-stone-50 rounded-2xl flex items-center gap-6">
              <Car className="w-12 h-12 text-stone-400" />
              <div>
                <h3 className="font-serif text-lg">Driving Licences</h3>
                <p className="text-stone-400 text-sm">AM, A1, A2, A, B1, B</p>
                <p className="text-xs text-stone-500 mt-1">ID: GP00065791CL0001</p>
              </div>
            </div>
          </motion.div>

          {/* Languages */}
          <motion.div {...fadeIn}>
            <h2 className="text-sm uppercase tracking-[0.3em] text-stone-500 mb-8">Languages</h2>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-medium">Bengali</span>
                  <span className="text-stone-400 text-sm">Native</span>
                </div>
                <div className="h-2 bg-stone-200 rounded-full overflow-hidden">
                  <div className="h-full bg-stone-900 w-full"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-medium">English</span>
                  <span className="text-stone-400 text-sm">A1 Level</span>
                </div>
                <div className="h-2 bg-stone-200 rounded-full overflow-hidden">
                  <div className="h-full bg-stone-900 w-[20%]"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-medium">Portuguese</span>
                  <span className="text-stone-400 text-sm">A1 Level</span>
                </div>
                <div className="h-2 bg-stone-200 rounded-full overflow-hidden">
                  <div className="h-full bg-stone-900 w-[20%]"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-medium">Hindi</span>
                  <span className="text-stone-400 text-sm">A1 Level</span>
                </div>
                <div className="h-2 bg-stone-200 rounded-full overflow-hidden">
                  <div className="h-full bg-stone-900 w-[20%]"></div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Hobbies Section */}
      <section className="py-24 bg-stone-900 text-stone-50 px-4 w-full max-w-[100vw] overflow-hidden">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <motion.div {...fadeIn} className="flex-1">
            <h2 className="text-sm uppercase tracking-[0.3em] text-stone-400 mb-4">Interests</h2>
            <h3 className="text-4xl font-serif mb-6 flex items-center gap-4">
              <Sprout className="w-10 h-10 text-emerald-500" />
              Gardening
            </h3>
            <p className="text-stone-400 text-lg leading-relaxed">
              &quot;I love gardening. I have grown a revenue garden, combining my passion for nature with productivity and care.&quot;
            </p>
          </motion.div>
          <motion.div {...fadeIn} className="flex-1 relative aspect-video">
            <Image 
              src="https://picsum.photos/seed/garden/800/600" 
              alt="Gardening" 
              fill
              className="rounded-3xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 w-full max-w-[100vw] md:max-w-4xl mx-auto overflow-hidden">
        <motion.div {...fadeIn} className="text-center mb-16">
          <h2 className="text-sm uppercase tracking-[0.3em] text-stone-500 mb-4">Contact</h2>
          <h3 className="text-4xl font-serif">Let&apos;s Connect</h3>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.a 
            href="mailto:ronginfashion310@gmail.com"
            whileHover={{ y: -5 }}
            className="p-8 bg-white border border-stone-200 rounded-2xl flex items-center gap-6 group"
          >
            <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center group-hover:bg-stone-900 group-hover:text-stone-50 transition-colors">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-stone-400 uppercase tracking-wider">Email</p>
              <p className="font-medium">ronginfashion310@gmail.com</p>
            </div>
          </motion.a>

          <motion.a 
            href="tel:+351920637839"
            whileHover={{ y: -5 }}
            className="p-8 bg-white border border-stone-200 rounded-2xl flex items-center gap-6 group"
          >
            <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center group-hover:bg-stone-900 group-hover:text-stone-50 transition-colors">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-stone-400 uppercase tracking-wider">Phone (Mobile)</p>
              <p className="font-medium">(+351) 920637839</p>
            </div>
          </motion.a>

          <motion.a 
            href="https://wa.me/8801816593911"
            target="_blank"
            whileHover={{ y: -5 }}
            className="p-8 bg-white border border-stone-200 rounded-2xl flex items-center gap-6 group"
          >
            <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-colors">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-stone-400 uppercase tracking-wider">WhatsApp</p>
              <p className="font-medium">+8801816593911</p>
            </div>
          </motion.a>

          <div className="p-8 bg-white border border-stone-200 rounded-2xl flex items-center gap-6">
            <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-stone-400 uppercase tracking-wider">Address</p>
              <p className="font-medium">Rua da damasceno monteiro 67. E 1 , 1170-110 Lisboa, Portugal</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-stone-200 text-center text-stone-400 text-sm w-full max-w-[100vw] overflow-hidden">
        <p>© {new Date().getFullYear()} Jahirul Islam. All rights reserved.</p>
        <p className="mt-2 font-serif italic text-stone-500">Rongin Fashion</p>
      </footer>
    </main>
  );
}
