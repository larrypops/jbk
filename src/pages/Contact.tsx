"use client";

import { motion } from "motion/react";
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

export default function Contact() {
  const demandTypes = [
    "Clip musical",
    "Video entreprise",
    "Evenement",
    "Casting",
    "Location materiel",
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-8xl font-display font-bold mb-6">
            Contactez-<span className="text-gold">nous</span>
          </h1>
          <p className="text-xl text-text-para max-w-2xl mx-auto">
            Vous avez un projet ? Nous avons l&apos;expertise pour le realiser. Parlons-en des aujourd&apos;hui.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div className="bg-noir-card border border-white/5 p-10 rounded-3xl">
              <h2 className="text-2xl font-bold mb-10 flex items-center gap-3 italic">
                <div className="w-1 h-8 bg-gold"></div>
                Informations Directes
              </h2>

              <div className="space-y-8">
                <a href="tel:678032746" className="flex items-start gap-6 group">
                  <div className="bg-gold/10 p-4 rounded-2xl group-hover:bg-gold transition-colors">
                    <Phone className="w-6 h-6 text-gold group-hover:text-noir-deep" />
                  </div>
                  <div>
                    <span className="block text-text-soft text-sm uppercase tracking-widest font-bold mb-1">Telephone</span>
                    <span className="text-xl font-bold text-text-main">6 78 03 27 46</span>
                  </div>
                </a>

                <a href="https://wa.me/23778032746" className="flex items-start gap-6 group">
                  <div className="bg-gold/10 p-4 rounded-2xl group-hover:bg-[#25D366] transition-colors">
                    <MessageCircle className="w-6 h-6 text-gold group-hover:text-white" />
                  </div>
                  <div>
                    <span className="block text-text-soft text-sm uppercase tracking-widest font-bold mb-1">WhatsApp</span>
                    <span className="text-xl font-bold text-text-main">+237 780 32 746</span>
                  </div>
                </a>

                <a href="mailto:jbkfilms2014@gmail.com" className="flex items-start gap-6 group">
                  <div className="bg-gold/10 p-4 rounded-2xl group-hover:bg-gold transition-colors">
                    <Mail className="w-6 h-6 text-gold group-hover:text-noir-deep" />
                  </div>
                  <div>
                    <span className="block text-text-soft text-sm uppercase tracking-widest font-bold mb-1">Email</span>
                    <span className="text-xl font-bold text-text-main">jbkfilms2014@gmail.com</span>
                  </div>
                </a>

                <div className="flex items-start gap-6">
                  <div className="bg-gold/10 p-4 rounded-2xl">
                    <MapPin className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <span className="block text-text-soft text-sm uppercase tracking-widest font-bold mb-1">Localisation</span>
                    <span className="text-xl font-bold text-text-main">Cameroun • Sur rendez-vous</span>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="bg-gold/10 p-4 rounded-2xl">
                    <Clock className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <span className="block text-text-soft text-sm uppercase tracking-widest font-bold mb-1">Disponibilite</span>
                    <span className="text-xl font-bold text-text-main">Disponible sur rendez-vous</span>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="bg-gold/10 p-4 rounded-2xl">
                    <MapPin className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <span className="block text-text-soft text-sm uppercase tracking-widest font-bold mb-1">Site Web</span>
                    <span className="text-xl font-bold text-text-main">jbk-films.com</span>
                  </div>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/23778032746?text=Bonjour%20JBK%20FILMS%2C%20je%20souhaite%20un%20devis%20pour%20un%20projet%20audiovisuel."
              className="w-full bg-[#25D366] text-white py-6 rounded-2xl font-bold text-center flex items-center justify-center gap-3 hover:opacity-90 transition-opacity shadow-lg shadow-green-500/20"
            >
              <MessageCircle className="w-6 h-6" />
              DISCUTER SUR WHATSAPP
            </a>
          </div>

          <div className="bg-noir-deep border border-white/5 p-10 rounded-3xl flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-display font-bold mb-10">Nos domaines d&apos;intervention</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {demandTypes.map((type, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center gap-4 bg-noir-card p-6 rounded-2xl border border-white/5 hover:border-gold/50 transition-colors"
                  >
                    <CheckCircle2 className="w-6 h-6 text-gold" />
                    <span className="font-bold uppercase tracking-wide text-sm">{type}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mt-16 gold-gradient p-8 rounded-2xl text-noir-deep gold-glow">
              <h3 className="text-2xl font-bold mb-4 uppercase">Besoin d&apos;un devis ?</h3>
              <p className="font-medium opacity-80 leading-relaxed mb-6">
                Precisez votre type de demande (Clip, Corporate, Mariage...) et nous vous repondrons avec une proposition adaptee a votre budget et vos objectifs.
              </p>
              <div className="flex items-center gap-2 font-bold text-sm">
                <div className="w-2 h-2 bg-noir-deep rounded-full animate-pulse"></div>
                DISPONIBLE IMMEDIATEMENT
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
