import React from 'react';
import { Navigate } from 'react-router-dom';
import { useStore } from '../store';
import { Calendar, Clock, FileText, Settings, User } from 'lucide-react';

export function ClientSpace() {
  const { user, bookings } = useStore();

  if (!user || user.role !== 'client') {
    return <Navigate to="/login" />;
  }

  const userBookings = bookings.filter(b => b.userId === user.id);

  return (
    <div className="bg-background min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full md:w-64 shrink-0">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 sticky top-24">
              <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-100">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-secondary font-bold text-xl">
                  {user.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-primary">{user.name}</h3>
                  <p className="text-sm text-gray-500">Espace Client</p>
                </div>
              </div>
              
              <nav className="space-y-2">
                <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-secondary/10 text-secondary font-medium transition-colors">
                  <Calendar className="w-5 h-5" /> Mes Rendez-vous
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-50 hover:text-primary font-medium transition-colors">
                  <FileText className="w-5 h-5" /> Mes Devis
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-50 hover:text-primary font-medium transition-colors">
                  <Settings className="w-5 h-5" /> Paramètres
                </a>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-grow space-y-8">
            <h1 className="text-3xl font-bold text-primary mb-8">Mes Rendez-vous</h1>
            
            {userBookings.length === 0 ? (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-12 text-center">
                <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-primary mb-2">Aucun rendez-vous</h3>
                <p className="text-gray-500 mb-6">Vous n'avez pas encore planifié d'intervention.</p>
                <a href="/booking" className="inline-flex items-center justify-center px-6 py-3 bg-secondary text-white rounded-xl font-medium hover:bg-secondary/90 transition-colors">
                  Prendre rendez-vous
                </a>
              </div>
            ) : (
              <div className="grid gap-6">
                {userBookings.map((booking) => (
                  <div key={booking.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-accent rounded-2xl flex items-center justify-center shrink-0">
                        <Clock className="w-6 h-6 text-secondary" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg text-primary">{booking.service}</h4>
                        <p className="text-gray-500 flex items-center gap-2 mt-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(booking.date).toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                        booking.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                        booking.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                        booking.status === 'completed' ? 'bg-blue-100 text-blue-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {booking.status === 'confirmed' ? 'Confirmé' :
                         booking.status === 'pending' ? 'En attente' :
                         booking.status === 'completed' ? 'Terminé' : 'Annulé'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
