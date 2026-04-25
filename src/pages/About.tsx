"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Eye, Quote, Target, Users2, Workflow } from "lucide-react";

export default function About() {
  const expertise = [
    { title: "Production video", icon: Workflow },
    { title: "Couverture evenementielle", icon: Eye },
    { title: "Casting & direction artistique", icon: Users2 },
    { title: "Equipements professionnels", icon: Target },
  ];

  const team = ["Realisateurs", "Cadreurs", "Monteurs", "Acteurs"];

  return (
    <div className="pt-32 pb-24">
      <section className="mb-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <span className="text-gold font-bold tracking-widest uppercase text-sm block mb-4">Qui sommes-nous</span>
              <h1 className="text-5xl md:text-7xl font-display font-bold mb-8">
                JBK <span className="text-gold">FILMS</span>
              </h1>
              <p className="text-xl text-text-para leading-relaxed max-w-xl">
                JBK FILMS est une agence de production audiovisuelle basee au Cameroun,
                specialisee dans la creation de contenus visuels professionnels pour entreprises,
                artistes et evenements.
              </p>
            </div>
            <div className="relative">
              <img
                src="/images/image.jpg"
                alt="Studio setup"
                className="rounded-3xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 w-full h-auto"
              />
              <div className="absolute -bottom-10 -left-10 gold-gradient p-12 rounded-3xl hidden md:block gold-glow">
                <p className="text-noir-deep font-display font-bold text-4xl">Since 2014</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-noir-card border-y border-white/5">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <Target className="w-12 h-12 text-gold mx-auto mb-8" />
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-8">Notre Mission</h2>
          <p className="text-2xl text-text-soft italic">
            "Aider nos clients a ameliorer leur image grace a des productions de qualite,
            modernes et adaptees aux standards actuels."
          </p>
        </div>
      </section>

      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-display font-bold mb-20 text-center uppercase tracking-tighter">Notre Expertise</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {expertise.map((item, idx) => (
              <div
                key={idx}
                className="bg-noir-card p-8 rounded-3xl border border-white/5 hover:border-gold transition-colors"
              >
                <item.icon className="w-10 h-10 text-gold mb-6" />
                <h3 className="text-xl font-bold">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 bg-noir-deep relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-20">
            <div className="flex-1 order-2 md:order-1">
              <div className="grid grid-cols-2 gap-4">
                {team.map((member, i) => (
                  <div
                    key={i}
                    className="bg-gris-sep p-10 rounded-2xl border border-white/5 text-center transition-transform hover:-translate-y-2"
                  >
                    <span className="text-gold font-bold uppercase tracking-widest">{member}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 order-1 md:order-2">
              <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">Notre Equipe</h2>
              <p className="text-lg text-text-para mb-8 leading-relaxed">
                Une equipe passionnee composee de realisateurs, cadreurs, monteurs et acteurs
                devoues a la reussite de vos projets.
              </p>
              <div className="w-full h-1.5 bg-gold/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  className="h-full bg-gold"
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-noir-card">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Quote className="w-16 h-16 text-gold mx-auto mb-12 opacity-30" />
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">Notre Vision</h2>
          <p className="text-2xl text-text-main mb-16 leading-relaxed">
            Devenir une reference en Afrique dans la production audiovisuelle et la creation de contenus impactants.
          </p>
          <div className="bg-text-main text-noir-deep px-10 py-6 rounded-2xl inline-block font-display font-bold text-xl uppercase tracking-widest">
            "Votre image merite une production professionnelle."
          </div>
        </div>
      </section>

      <div className="text-center pb-20">
        <Link
          href="/contact"
          className="gold-gradient text-noir-deep px-12 py-5 rounded-full font-bold text-lg uppercase transition-all gold-glow hover:scale-105"
        >
          Demarrer un projet ensemble
        </Link>
      </div>
    </div>
  );
}
