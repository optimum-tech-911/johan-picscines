import React from 'react';
import { Droplets, Search, Wrench, ShieldCheck, CheckCircle2 } from 'lucide-react';

export function Services() {
  const services = [
    {
      id: 'conception',
      title: 'Conception & Rénovation',
      description: 'Nous vous accompagnons de A à Z dans la création de votre piscine ou la rénovation complète de votre bassin existant.',
      icon: <Droplets className="w-10 h-10 text-secondary" />,
      features: [
        'Étude personnalisée de votre projet',
        'Choix des matériaux et finitions',
        'Rénovation de bassins anciens',
        'Mise aux normes de sécurité'
      ],
      image: 'https://images.unsplash.com/photo-1572331165267-854da2b10ccc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'fuite',
      title: 'Recherche de Fuite',
      description: 'Grâce à des équipements de pointe, nous détectons et réparons les fuites sur votre installation, même les plus difficiles à trouver.',
      icon: <Search className="w-10 h-10 text-secondary" />,
      features: [
        'Détection non destructive',
        'Inspection vidéo des canalisations',
        'Test de pression',
        'Réparation ciblée et durable'
      ],
      image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'depannage',
      title: 'Dépannage & Entretien',
      description: 'Nous intervenons rapidement pour tout problème technique sur vos équipements de filtration, pompes, ou systèmes de traitement.',
      icon: <Wrench className="w-10 h-10 text-secondary" />,
      features: [
        'Remplacement de pompe de filtration',
        'Réparation de système au sel',
        'Changement de sable/verre filtrant',
        'Contrats d\'entretien annuel'
      ],
      image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 'liner',
      title: 'Pose Liner & Membrane Armée',
      description: 'Spécialistes de l\'étanchéité, nous installons des liners classiques et des membranes armées (PVC armé) pour une durabilité maximale.',
      icon: <ShieldCheck className="w-10 h-10 text-secondary" />,
      features: [
        'Prise de cotes précise',
        'Soudure de membrane armée sur site',
        'Large choix de coloris et motifs',
        'Garantie décennale sur l\'étanchéité'
      ],
      image: 'https://images.unsplash.com/photo-1519302959554-a75be0afc82a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    }
  ];

  return (
    <div className="bg-background min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">Nos Prestations</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez l'ensemble de nos services dédiés à la création, l'entretien et la rénovation de votre piscine.
          </p>
        </div>

        <div className="space-y-24">
          {services.map((service, index) => (
            <div key={service.id} className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-20 items-center`}>
              <div className="lg:w-1/2">
                <div className="relative">
                  <div className="absolute inset-0 bg-secondary/10 rounded-[3rem] transform translate-x-4 translate-y-4 -z-10" />
                  <img
                    src={service.image}
                    alt={service.title}
                    className="rounded-[3rem] shadow-xl object-cover h-[450px] w-full"
                  />
                </div>
              </div>
              
              <div className="lg:w-1/2 space-y-8">
                <div className="w-20 h-20 bg-accent rounded-3xl flex items-center justify-center shadow-sm">
                  {service.icon}
                </div>
                
                <h2 className="text-3xl font-bold text-primary">{service.title}</h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-6 pt-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-secondary shrink-0" />
                      <span className="text-gray-700 font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
