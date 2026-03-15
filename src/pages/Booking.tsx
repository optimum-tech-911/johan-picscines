import React, { useState } from 'react';
import { Calendar, Clock, CheckCircle2 } from 'lucide-react';
import { useStore } from '../store';

export function Booking() {
  const { user, addBooking } = useStore();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: '',
    date: '',
    time: '',
    notes: ''
  });

  const services = [
    'Conception & Rénovation',
    'Recherche de Fuite',
    'Dépannage',
    'Pose Liner & Membrane',
    'Entretien Annuel'
  ];

  const timeSlots = [
    '08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      addBooking({
        userId: user?.id || 'guest',
        service: formData.service,
        date: `${formData.date}T${formData.time}`,
      });
      setStep(4);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-background min-h-screen py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">Réservation</h1>
          <p className="text-xl text-gray-600">
            Planifiez une intervention ou un rendez-vous conseil en quelques clics.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 md:p-12">
          {/* Progress Bar */}
          <div className="flex items-center justify-between mb-12 relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-100 -z-10 rounded-full" />
            <div 
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-secondary -z-10 rounded-full transition-all duration-300"
              style={{ width: `${((step - 1) / 3) * 100}%` }}
            />
            
            {[1, 2, 3, 4].map((i) => (
              <div 
                key={i}
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                  step >= i ? 'bg-secondary text-white' : 'bg-gray-200 text-gray-500'
                }`}
              >
                {i === 4 ? <CheckCircle2 className="w-5 h-5" /> : i}
              </div>
            ))}
          </div>

          {step === 4 ? (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle2 className="w-12 h-12 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-primary mb-4">Demande confirmée !</h2>
              <p className="text-lg text-gray-600 mb-8">
                Votre demande de rendez-vous pour <strong>{formData.service}</strong> le <strong>{formData.date} à {formData.time}</strong> a bien été enregistrée. Nous vous contacterons rapidement pour confirmer.
              </p>
              <button
                onClick={() => { setStep(1); setFormData({ service: '', date: '', time: '', notes: '' }); }}
                className="px-8 py-4 bg-primary text-white rounded-full font-semibold hover:bg-primary/90 transition-colors"
              >
                Nouvelle réservation
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              {step === 1 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                  <h2 className="text-2xl font-bold text-primary mb-6">Choisissez votre prestation</h2>
                  <div className="grid grid-cols-1 gap-4">
                    {services.map((service) => (
                      <label 
                        key={service}
                        className={`flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          formData.service === service 
                            ? 'border-secondary bg-secondary/5' 
                            : 'border-gray-100 hover:border-secondary/30'
                        }`}
                      >
                        <input
                          type="radio"
                          name="service"
                          value={service}
                          checked={formData.service === service}
                          onChange={handleChange}
                          className="w-5 h-5 text-secondary border-gray-300 focus:ring-secondary"
                          required
                        />
                        <span className="ml-4 text-lg font-medium text-gray-800">{service}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                  <h2 className="text-2xl font-bold text-primary mb-6">Choisissez la date et l'heure</h2>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                      <Calendar className="w-4 h-4" /> Date souhaitée
                    </label>
                    <input
                      type="date"
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all"
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>

                  {formData.date && (
                    <div className="pt-4">
                      <label className="block text-sm font-medium text-gray-700 mb-4 flex items-center gap-2">
                        <Clock className="w-4 h-4" /> Créneau horaire
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {timeSlots.map((time) => (
                          <label 
                            key={time}
                            className={`flex items-center justify-center p-3 rounded-xl border cursor-pointer transition-all ${
                              formData.time === time 
                                ? 'border-secondary bg-secondary text-white font-semibold' 
                                : 'border-gray-200 hover:border-secondary/50 text-gray-700'
                            }`}
                          >
                            <input
                              type="radio"
                              name="time"
                              value={time}
                              checked={formData.time === time}
                              onChange={handleChange}
                              className="sr-only"
                              required
                            />
                            {time}
                          </label>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                  <h2 className="text-2xl font-bold text-primary mb-6">Informations complémentaires</h2>
                  
                  <div className="bg-gray-50 p-6 rounded-2xl mb-8">
                    <h3 className="font-semibold text-primary mb-2">Récapitulatif</h3>
                    <p className="text-gray-600">Prestation : <span className="font-medium text-gray-900">{formData.service}</span></p>
                    <p className="text-gray-600">Date : <span className="font-medium text-gray-900">{formData.date} à {formData.time}</span></p>
                  </div>

                  <div>
                    <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
                      Détails de votre demande (optionnel)
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={4}
                      value={formData.notes}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all resize-none"
                      placeholder="Précisez la nature de la panne, la taille de la piscine..."
                    ></textarea>
                  </div>
                </div>
              )}

              <div className="flex justify-between pt-8 border-t border-gray-100">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="px-6 py-3 text-gray-600 font-medium hover:bg-gray-100 rounded-xl transition-colors"
                  >
                    Retour
                  </button>
                ) : (
                  <div></div>
                )}
                
                <button
                  type="submit"
                  disabled={
                    (step === 1 && !formData.service) ||
                    (step === 2 && (!formData.date || !formData.time))
                  }
                  className="px-8 py-3 bg-secondary text-white font-semibold rounded-xl hover:bg-secondary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {step === 3 ? 'Confirmer' : 'Suivant'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
