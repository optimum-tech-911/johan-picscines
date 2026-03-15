import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

export function About() {
  return (
    <div className="bg-background min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">À Propos de Nous</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Johan Piscines est votre partenaire de confiance pour tous vos projets de piscine dans la région de Béziers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
              alt="Notre équipe au travail"
              className="rounded-3xl shadow-xl object-cover h-[500px] w-full"
            />
          </div>
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-primary">Notre Histoire & Notre Mission</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Basés à Murviel-Lès-Béziers, nous mettons notre expertise au service des particuliers et des professionnels pour la conception, la rénovation et l'entretien de piscines.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Notre objectif est de vous offrir un bassin esthétique, durable et parfaitement fonctionnel. Nous privilégions la qualité des matériaux et la rigueur de nos interventions, qu'il s'agisse d'une simple recherche de fuite ou de la pose complexe d'une membrane armée.
            </p>
            <div className="pt-6 border-t border-gray-200">
              <h3 className="text-xl font-semibold text-primary mb-4">Nos Valeurs</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <li className="flex items-center gap-3 text-gray-700">
                  <div className="w-2 h-2 bg-secondary rounded-full" />
                  Professionnalisme
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <div className="w-2 h-2 bg-secondary rounded-full" />
                  Réactivité
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <div className="w-2 h-2 bg-secondary rounded-full" />
                  Transparence
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <div className="w-2 h-2 bg-secondary rounded-full" />
                  Satisfaction Client
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Localisation */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">Notre Zone d'Intervention</h2>
              <p className="text-gray-600 text-lg mb-8">
                Nous intervenons principalement autour de Murviel-Lès-Béziers et dans toute la région biterroise.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-primary">Adresse</h4>
                    <p className="text-gray-600">14 ch. de l'Hort<br />34490 Murviel-Lès-Béziers</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-primary">Téléphone</h4>
                    <p className="text-gray-600">07 72 26 98 14</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-primary">Email</h4>
                    <p className="text-gray-600">johanpiscines@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="h-[400px] rounded-2xl overflow-hidden shadow-inner bg-gray-100">
              {/* Placeholder for Map - In a real app, use Google Maps or Leaflet */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2891.123456789!2d3.1415926535!3d43.4412345678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12b1000000000000%3A0x0000000000000000!2sMurviel-l%C3%A8s-B%C3%A9ziers!5e0!3m2!1sfr!2sfr!4v1600000000000!5m2!1sfr!2sfr" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Carte de localisation"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
