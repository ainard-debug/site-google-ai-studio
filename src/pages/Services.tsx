import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: "Conseil Stratégique",
      description: "Accompagnement personnalisé pour définir et atteindre vos objectifs les plus ambitieux.",
      features: ["Analyse de marché", "Planification stratégique", "Optimisation des ressources"],
      image: "https://images.unsplash.com/photo-1454165833767-027ff33027ef?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Gestion de Projet",
      description: "Une coordination experte pour garantir le succès de vos initiatives complexes.",
      features: ["Suivi rigoureux", "Gestion des risques", "Reporting détaillé"],
      image: "https://images.unsplash.com/photo-1507207611509-af012a3413c9?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Design & Identité",
      description: "Création d'univers visuels forts et élégants qui reflètent vos valeurs.",
      features: ["Branding", "Design UI/UX", "Supports de communication"],
      image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Solutions Digitales",
      description: "Développement de plateformes modernes et performantes adaptées à vos besoins.",
      features: ["Sites vitrines", "E-commerce", "Applications métiers"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <div className="pb-24">
      <section className="bg-stone-900 text-white py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif font-bold mb-6"
          >
            Nos Prestations
          </motion.h1>
          <p className="text-stone-400 max-w-2xl mx-auto text-lg">
            Une gamme complète de services haut de gamme conçus pour répondre aux exigences des professionnels les plus pointus.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 space-y-32">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-16 items-center`}
          >
            <div className="flex-1 space-y-8">
              <span className="text-stone-400 font-mono text-sm">0{index + 1}</span>
              <h2 className="text-4xl font-serif font-bold">{service.title}</h2>
              <p className="text-stone-600 text-lg leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-4">
                {service.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center space-x-3 text-stone-700">
                    <CheckCircle2 className="text-stone-900" size={20} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex-1 w-full">
              <div className="aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </motion.div>
        ))}
      </section>
    </div>
  );
};

export default Services;
