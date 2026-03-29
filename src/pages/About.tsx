import React from 'react';
import { motion } from 'motion/react';

const About = () => {
  return (
    <div className="pb-24">
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-stone-900">
        <img
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=1920"
          alt="Office"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="relative z-10 text-center text-white px-4">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl md:text-8xl font-serif font-bold mb-6"
          >
            Notre Histoire
          </motion.h1>
          <div className="w-24 h-1 bg-white mx-auto"></div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-serif font-bold">Une Vision, Une Passion</h2>
            <p className="text-stone-600 text-lg leading-relaxed">
              Fondée sur des principes d'excellence et d'intégrité, notre agence s'est imposée comme une référence dans l'accompagnement des entreprises d'exception.
            </p>
            <p className="text-stone-600 text-lg leading-relaxed">
              Nous croyons que chaque projet mérite une attention particulière et une expertise sur mesure. Notre équipe multidisciplinaire travaille avec passion pour transformer vos idées en réalités tangibles et durables.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-stone-200">
              <div>
                <h4 className="text-4xl font-serif font-bold text-stone-900">10+</h4>
                <p className="text-sm uppercase tracking-widest text-stone-400 font-bold">Années d'expertise</p>
              </div>
              <div>
                <h4 className="text-4xl font-serif font-bold text-stone-900">250+</h4>
                <p className="text-sm uppercase tracking-widest text-stone-400 font-bold">Projets réalisés</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[3/4] rounded-[60px] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
                alt="Team"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-stone-100 rounded-[40px] -z-10 hidden md:block"></div>
          </div>
        </div>
      </section>

      <section className="bg-stone-50 py-24 mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif font-bold mb-4">Nos Valeurs</h2>
            <p className="text-stone-500">Ce qui nous définit et guide chacune de nos actions.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "Excellence", desc: "Nous visons la perfection dans chaque détail de notre travail." },
              { title: "Innovation", desc: "Nous explorons sans cesse de nouvelles voies pour vous surprendre." },
              { title: "Engagement", desc: "Votre succès est notre priorité absolue et notre plus grande fierté." }
            ].map((val, i) => (
              <div key={i} className="bg-white p-10 rounded-3xl shadow-sm border border-stone-100 text-center">
                <h4 className="text-xl font-serif font-bold mb-4">{val.title}</h4>
                <p className="text-stone-600 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
