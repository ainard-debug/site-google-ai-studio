import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star, Shield, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1920"
            alt="Hero background"
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-50/0 to-stone-50"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="text-sm uppercase tracking-[0.3em] font-semibold text-stone-500 mb-6 block">
              L'excellence au quotidien
            </span>
            <h1 className="text-6xl md:text-8xl font-serif font-bold text-stone-900 leading-[1.1] mb-8">
              Redéfinir le <span className="italic font-normal">Prestige</span>
            </h1>
            <p className="text-xl text-stone-600 mb-10 leading-relaxed max-w-xl">
              Nous créons des expériences uniques alliant savoir-faire traditionnel et innovation moderne pour sublimer vos projets les plus ambitieux.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
              <Link
                to="/services"
                className="bg-stone-900 text-white px-10 py-4 rounded-full text-sm uppercase tracking-widest font-bold hover:bg-stone-800 transition-all flex items-center justify-center group"
              >
                Nos prestations
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
              </Link>
              <Link
                to="/about"
                className="border border-stone-300 text-stone-900 px-10 py-4 rounded-full text-sm uppercase tracking-widest font-bold hover:bg-stone-100 transition-all flex items-center justify-center"
              >
                En savoir plus
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="space-y-6">
            <div className="w-12 h-12 bg-stone-100 rounded-2xl flex items-center justify-center text-stone-900">
              <Star size={24} />
            </div>
            <h3 className="text-2xl font-serif font-bold">Qualité Premium</h3>
            <p className="text-stone-600 leading-relaxed">
              Chaque détail est soigneusement étudié pour garantir une satisfaction totale et des résultats irréprochables.
            </p>
          </div>
          <div className="space-y-6">
            <div className="w-12 h-12 bg-stone-100 rounded-2xl flex items-center justify-center text-stone-900">
              <Shield size={24} />
            </div>
            <h3 className="text-2xl font-serif font-bold">Confidentialité</h3>
            <p className="text-stone-600 leading-relaxed">
              Nous traitons vos projets avec la plus grande discrétion et un professionnalisme sans faille.
            </p>
          </div>
          <div className="space-y-6">
            <div className="w-12 h-12 bg-stone-100 rounded-2xl flex items-center justify-center text-stone-900">
              <Clock size={24} />
            </div>
            <h3 className="text-2xl font-serif font-bold">Réactivité</h3>
            <p className="text-stone-600 leading-relaxed">
              Notre équipe est à votre disposition pour répondre à vos besoins dans les plus brefs délais.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="bg-stone-100 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">Nos Prestations Phares</h2>
            <div className="w-20 h-1 bg-stone-900 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2].map((i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="group relative h-[400px] overflow-hidden rounded-3xl cursor-pointer"
              >
                <img
                  src={`https://images.unsplash.com/photo-${i === 1 ? '1486406146926-c627a92ad1ab' : '1497215728101-856f4ea42174'}?auto=format&fit=crop&q=80&w=800`}
                  alt="Service"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
                <div className="absolute bottom-0 left-0 p-8 text-white">
                  <h3 className="text-2xl font-serif font-bold mb-2">Service d'Exception {i}</h3>
                  <p className="text-sm opacity-80 mb-4">Découvrez notre approche unique pour ce service.</p>
                  <span className="text-xs uppercase tracking-widest font-bold border-b border-white pb-1">En savoir plus</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
