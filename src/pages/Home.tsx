import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Droplets, Wrench, Search, ShieldCheck } from 'lucide-react';

export function Home() {
  const services = [
    {
      title: 'Conception & Rénovation',
      description: 'Création de piscines sur-mesure et rénovation complète de bassins existants.',
      icon: <Droplets className="w-8 h-8 text-secondary" />,
    },
    {
      title: 'Recherche de Fuite',
      description: 'Détection précise et réparation rapide de fuites pour préserver votre installation.',
      icon: <Search className="w-8 h-8 text-secondary" />,
    },
    {
      title: 'Dépannage',
      description: 'Intervention rapide pour tout problème technique sur vos équipements.',
      icon: <Wrench className="w-8 h-8 text-secondary" />,
    },
    {
      title: 'Pose Liner & Membrane',
      description: 'Installation professionnelle de liner et membrane armée pour une étanchéité parfaite.',
      icon: <ShieldCheck className="w-8 h-8 text-secondary" />,
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-primary text-white py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1576013551627-11971f36e411?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-8 leading-tight">
              L'Expertise de votre <span className="text-secondary">Piscine</span>
            </h1>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed">
              Johan Piscines vous accompagne dans la conception, la rénovation et l'entretien de votre bassin à Murviel-Lès-Béziers et ses environs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/booking"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-secondary rounded-full hover:bg-secondary/90 transition-all shadow-lg hover:shadow-xl"
              >
                Prendre Rendez-vous
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-white/10 border border-white/20 rounded-full hover:bg-white/20 transition-all backdrop-blur-sm"
              >
                Découvrir nos services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-secondary font-semibold tracking-wide uppercase text-sm mb-3">Nos Prestations</h2>
            <h3 className="text-4xl font-bold text-primary mb-6">Un service complet pour votre piscine</h3>
            <p className="text-gray-600 text-lg">
              De la création à l'entretien régulier, nous mettons notre savoir-faire à votre disposition.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow border border-gray-100"
              >
                <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mb-6">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold text-primary mb-4">{service.title}</h4>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <img
                src="https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Piscine moderne"
                className="rounded-[3rem] shadow-2xl object-cover h-[600px] w-full"
              />
            </div>
            <div className="lg:w-1/2 space-y-8">
              <div>
                <h2 className="text-secondary font-semibold tracking-wide uppercase text-sm mb-3">Pourquoi Nous Choisir</h2>
                <h3 className="text-4xl font-bold text-primary mb-6">L'assurance d'un travail de qualité</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Forts de notre expérience, nous intervenons avec réactivité et professionnalisme pour garantir la pérennité de vos installations.
                </p>
              </div>

              <ul className="space-y-6">
                {[
                  'Intervention rapide en cas de panne',
                  'Devis détaillé et transparent',
                  'Matériaux de haute qualité',
                  'Suivi personnalisé de votre projet'
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-secondary shrink-0 mt-1" />
                    <span className="text-lg text-gray-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-8">
                <Link
                  to="/about"
                  className="inline-flex items-center text-primary font-bold hover:text-secondary transition-colors text-lg"
                >
                  En savoir plus sur nous
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-accent relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-8">
            Prêt à sublimer votre piscine ?
          </h2>
          <p className="text-xl text-primary/80 mb-10 max-w-2xl mx-auto">
            Contactez-nous dès aujourd'hui pour discuter de votre projet ou planifier une intervention.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/contact"
              className="px-8 py-4 text-base font-semibold text-white bg-primary rounded-full hover:bg-primary/90 transition-all shadow-lg"
            >
              Demander un devis
            </Link>
            <a
              href="tel:0772269814"
              className="px-8 py-4 text-base font-semibold text-primary bg-white rounded-full hover:bg-gray-50 transition-all shadow-sm border border-gray-200"
            >
              Appeler le 07 72 26 98 14
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
