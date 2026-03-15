import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Instagram } from 'lucide-react';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3">
              <Logo className="w-12 h-12 text-white" />
              <span className="font-bold text-2xl tracking-tight">JOHAN PISCINES</span>
            </Link>
            <p className="text-gray-300 max-w-sm">
              Conception, rénovation piscines, recherche de fuite, dépannage, pose liner membrane armée.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com/johanpiscines" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="https://instagram.com/johanpiscines" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-secondary">Liens Rapides</h3>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-gray-300 hover:text-white transition-colors">À propos</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white transition-colors">Prestations</Link></li>
              <li><Link to="/booking" className="text-gray-300 hover:text-white transition-colors">Réservation</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-secondary">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-300">
                <MapPin className="w-5 h-5 text-secondary shrink-0 mt-1" />
                <span>14 ch. de l'Hort<br />34490 Murviel-Lès-Béziers</span>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <Phone className="w-5 h-5 text-secondary shrink-0" />
                <a href="tel:0772269814" className="hover:text-white transition-colors">07 72 26 98 14</a>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <Mail className="w-5 h-5 text-secondary shrink-0" />
                <a href="mailto:johanpiscines@gmail.com" className="hover:text-white transition-colors">johanpiscines@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Johan Piscines. Tous droits réservés.
          </p>
          <div className="flex space-x-6 text-sm text-gray-400">
            <Link to="/mentions-legales" className="hover:text-white transition-colors">Mentions légales</Link>
            <Link to="/confidentialite" className="hover:text-white transition-colors">Politique de confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
