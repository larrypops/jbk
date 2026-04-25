"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Mail,
  MessageCircle,
  Smartphone,
  Users,
  Video,
} from "lucide-react";
import { EQUIPMENT, SERVICES, STATS } from "../constants";

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero-image.jpg"
            alt="Hero background"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-linear-to-b from-noir-deep/80 via-noir-deep/40 to-noir-deep"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="inline-block bg-gold/10 border border-gold/30 text-gold px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-6"
          >
            Production & Casting • Cameroun
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-8xl font-display font-bold tracking-tight mb-8"
          >
            L&apos;excellence <br />
            <span className="text-gold italic">cinematographique</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-text-para max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            JBK FILMS accompagne marques, artistes et evenements avec des contenus visuels professionnels et impactants.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link
              href="/contact"
              className="group gold-gradient text-noir-deep px-8 py-4 rounded-full font-bold flex items-center gap-3 transition-all transform hover:scale-105 gold-glow"
            >
              Demander un devis
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/contact"
              className="bg-noir-card border border-white/10 text-white px-8 py-4 rounded-full font-bold flex items-center gap-3 hover:bg-gris-sep transition-all"
            >
              Notre materiel
              <Camera className="w-4 h-4 text-gold" />
            </Link>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
            <div className="w-1.5 h-1.5 bg-gold rounded-full"></div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-noir-deep border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {STATS.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="text-4xl md:text-5xl font-display font-bold text-gold mb-2">{stat.value}</div>
                <div className="text-text-soft text-sm uppercase tracking-widest font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
          <div className="mt-20 text-center">
            <h2 className="text-2xl md:text-4xl font-display italic text-text-main max-w-2xl mx-auto">
              "On ne filme pas juste des images. <br />
              <span className="text-gold">On cree de l&apos;impact.</span>"
            </h2>
          </div>
        </div>
      </section>

      <section className="py-32 bg-noir-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-xl">
              <span className="text-gold font-bold tracking-widest uppercase text-sm block mb-4">Notre Expertise</span>
              <h2 className="text-4xl md:text-6xl font-display font-bold">Nos Services</h2>
            </div>
            <p className="text-text-para max-w-sm mb-2">
              Des solutions audiovisuelles completes adaptees a vos besoins specifiques.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group bg-noir-deep border border-white/5 p-10 rounded-3xl hover:border-gold/50 transition-all duration-500 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                  {service.icon === "Video" && <Video className="w-24 h-24" />}
                  {service.icon === "Camera" && <Camera className="w-24 h-24" />}
                  {service.icon === "Users" && <Users className="w-24 h-24" />}
                  {service.icon === "Smartphone" && <Smartphone className="w-24 h-24" />}
                </div>

                <div className="relative z-10">
                  <div className="w-14 h-14 bg-gold rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-gold/20">
                    {service.icon === "Video" && <Video className="w-7 h-7 text-noir-deep" />}
                    {service.icon === "Camera" && <Camera className="w-7 h-7 text-noir-deep" />}
                    {service.icon === "Users" && <Users className="w-7 h-7 text-noir-deep" />}
                    {service.icon === "Smartphone" && <Smartphone className="w-7 h-7 text-noir-deep" />}
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                  <p className="text-text-para mb-8 max-w-xs">{service.description}</p>
                  <ul className="space-y-3">
                    {service.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-text-para text-sm">
                        <CheckCircle2 className="w-4 h-4 text-gold" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 bg-noir-deep">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20 text-center">
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 italic">
              Nos materiels en <span className="text-gold">vente</span>
            </h2>
            <div className="w-20 h-1.5 bg-gold mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {EQUIPMENT.map((item) => (
              <motion.div
                key={item.id}
                whileHover={{ scale: 1.05 }}
                className="group relative h-96 rounded-2xl overflow-hidden bg-noir-card border border-white/5 shadow-2xl"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-noir-deep/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link href="/contact" className="inline-flex items-center gap-2 text-text-main font-bold group">
              NOUS CONTACTER POUR L&apos;ACHAT
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform text-gold" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-40 relative overflow-hidden gold-gradient">
        <div className="absolute inset-0 opacity-10">
          <img src="/images/image.jpg" alt="Vision Background" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-7xl font-display font-bold text-noir-deep leading-tight mb-12">
            Une image professionnelle <br /> change tout
          </h2>
          <p className="text-noir-deep/80 text-xl md:text-2xl max-w-3xl mx-auto font-medium leading-relaxed">
            Dans un monde visuel, la qualite de votre image determine votre impact.
            JBK FILMS vous aide a produire du contenu qui attire, engage et convertit.
          </p>
        </div>
      </section>

      <section className="py-32 bg-noir-card">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-7xl font-display font-bold mb-16 text-text-main">
            Parlons de <span className="text-gold italic">votre projet</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href="https://wa.me/23778032746?text=Bonjour%20JBK%20FILMS%2C%20je%20souhaite%20un%20devis%20pour%20un%20projet%20audiovisuel."
              className="bg-[#25D366] text-white p-8 rounded-3xl flex flex-col items-center gap-4 hover:scale-105 transition-transform shadow-lg shadow-green-500/20"
            >
              <MessageCircle className="w-10 h-10" />
              <span className="font-bold">WhatsApp</span>
            </a>
            <a
              href="tel:678032746"
              className="bg-text-main text-noir-deep p-8 rounded-3xl flex flex-col items-center gap-4 hover:scale-105 transition-transform"
            >
              <Smartphone className="w-10 h-10" />
              <span className="font-bold">Appeler</span>
            </a>
            <a
              href="mailto:jbkfilms2014@gmail.com"
              className="gold-gradient text-noir-deep p-8 rounded-3xl flex flex-col items-center gap-4 hover:scale-105 transition-transform gold-glow"
            >
              <Mail className="w-10 h-10" />
              <span className="font-bold">Email</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
