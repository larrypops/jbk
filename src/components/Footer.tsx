import Link from "next/link";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Youtube,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-noir-card border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center space-x-3 mb-6">
              <img
                src="/images/logo.jpg"
                alt="Logo JBK FILMS"
                className="w-12 h-12 rounded-lg object-cover border border-gold/30"
              />
              <span className="font-display font-bold text-3xl tracking-tighter text-text-main">
                JBK <span className="text-gold">FILMS</span>
              </span>
            </Link>
            <p className="text-text-para max-w-sm text-lg leading-relaxed mb-8">
              Expert en production audiovisuelle et casting au Cameroun.
              Nous transformons vos visions en realites cinematographiques.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-noir-deep p-3 rounded-full hover:bg-gold transition-colors group">
                <Instagram className="w-5 h-5 text-text-soft group-hover:text-noir-deep" />
              </a>
              <a href="#" className="bg-noir-deep p-3 rounded-full hover:bg-gold transition-colors group">
                <Facebook className="w-5 h-5 text-text-soft group-hover:text-noir-deep" />
              </a>
              <a href="#" className="bg-noir-deep p-3 rounded-full hover:bg-gold transition-colors group">
                <Youtube className="w-5 h-5 text-text-soft group-hover:text-noir-deep" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-text-main font-bold mb-6 uppercase tracking-widest text-sm">Navigation</h4>
            <ul className="space-y-4 text-text-soft">
              <li>
                <Link href="/" className="hover:text-gold transition-colors">Accueil</Link>
              </li>
              <li>
                <Link href="/a-propos" className="hover:text-gold transition-colors">A Propos</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold transition-colors">Contact</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold transition-colors">Devis</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-text-main font-bold mb-6 uppercase tracking-widest text-sm">Contact</h4>
            <ul className="space-y-4 text-text-soft">
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-gold" />
                <span>6 78 03 27 46</span>
              </li>
              <li className="flex items-center space-x-3">
                <MessageCircle className="w-5 h-5 text-gold" />
                <span>+237 780 32 746</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-gold" />
                <span>jbkfilms2014@gmail.com</span>
              </li>
              <li className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-gold" />
                <a href="https://jbk-films.com" className="hover:text-text-main transition-colors">
                  jbk-films.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-text-soft text-sm">
          <p>© {new Date().getFullYear()} JBK FILMS. Tous droits reserves.</p>
          <p className="mt-4 md:mt-0">Design & Impact au Cameroun</p>
        </div>
      </div>
    </footer>
  );
}
