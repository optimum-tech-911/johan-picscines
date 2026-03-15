import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send } from 'lucide-react';
import { useStore } from '../store';

export function Contact() {
  const { addMessage } = useStore();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    content: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addMessage(formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', content: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-background min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">Contactez-nous</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Une question, un devis ? N'hésitez pas à nous contacter. Nous vous répondrons dans les plus brefs délais.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-12">
            <h2 className="text-2xl font-bold text-primary mb-8">Envoyez-nous un message</h2>
            
            {submitted ? (
              <div className="bg-green-50 text-green-800 p-6 rounded-2xl flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                  <Send className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Message envoyé !</h3>
                  <p>Nous vous recontacterons très vite.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Nom complet</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all"
                    placeholder="Jean Dupont"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all"
                    placeholder="jean@exemple.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">Sujet</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all"
                    placeholder="Demande de devis"
                  />
                </div>
                
                <div>
                  <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea
                    id="content"
                    name="content"
                    required
                    rows={5}
                    value={formData.content}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all resize-none"
                    placeholder="Décrivez votre projet ou votre problème..."
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-xl font-semibold hover:bg-primary/90 transition-colors"
                >
                  <Send className="w-5 h-5" />
                  Envoyer le message
                </button>
              </form>
            )}
          </div>

          {/* Contact Info & Map */}
          <div className="space-y-12">
            <div>
              <h2 className="text-2xl font-bold text-primary mb-8">Nos Coordonnées</h2>
              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
                    <MapPin className="w-7 h-7 text-secondary" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-primary mb-2">Adresse</h4>
                    <p className="text-gray-600 text-lg">14 ch. de l'Hort<br />34490 Murviel-Lès-Béziers</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
                    <Phone className="w-7 h-7 text-secondary" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-primary mb-2">Téléphone</h4>
                    <a href="tel:0772269814" className="text-gray-600 text-lg hover:text-secondary transition-colors">07 72 26 98 14</a>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
                    <Mail className="w-7 h-7 text-secondary" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-primary mb-2">Email</h4>
                    <a href="mailto:johanpiscines@gmail.com" className="text-gray-600 text-lg hover:text-secondary transition-colors">johanpiscines@gmail.com</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-[350px] rounded-3xl overflow-hidden shadow-sm border border-gray-100 bg-gray-100">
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
