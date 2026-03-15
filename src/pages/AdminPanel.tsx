import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useStore } from '../store';
import { Users, Calendar, MessageSquare, Settings, CheckCircle2, XCircle, Clock } from 'lucide-react';

export function AdminPanel() {
  const { user, bookings, messages, updateBookingStatus, markMessageRead } = useStore();
  const [activeTab, setActiveTab] = useState<'bookings' | 'messages'>('bookings');

  if (!user || user.role !== 'admin') {
    return <Navigate to="/login" />;
  }

  return (
    <div className="bg-background min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full md:w-64 shrink-0">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 sticky top-24">
              <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-100">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {user.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-primary">{user.name}</h3>
                  <p className="text-sm text-gray-500">Administrateur</p>
                </div>
              </div>
              
              <nav className="space-y-2">
                <button
                  onClick={() => setActiveTab('bookings')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
                    activeTab === 'bookings' ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-50 hover:text-primary'
                  }`}
                >
                  <Calendar className="w-5 h-5" /> Réservations
                  {bookings.filter(b => b.status === 'pending').length > 0 && (
                    <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                      {bookings.filter(b => b.status === 'pending').length}
                    </span>
                  )}
                </button>
                <button
                  onClick={() => setActiveTab('messages')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
                    activeTab === 'messages' ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-50 hover:text-primary'
                  }`}
                >
                  <MessageSquare className="w-5 h-5" /> Messages
                  {messages.filter(m => !m.read).length > 0 && (
                    <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                      {messages.filter(m => !m.read).length}
                    </span>
                  )}
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-50 hover:text-primary font-medium transition-colors">
                  <Users className="w-5 h-5" /> Clients
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-50 hover:text-primary font-medium transition-colors">
                  <Settings className="w-5 h-5" /> Paramètres
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-grow space-y-8">
            <h1 className="text-3xl font-bold text-primary mb-8">
              {activeTab === 'bookings' ? 'Gestion des Réservations' : 'Boîte de Réception'}
            </h1>
            
            {activeTab === 'bookings' && (
              <div className="grid gap-6">
                {bookings.length === 0 ? (
                  <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-12 text-center">
                    <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-primary mb-2">Aucune réservation</h3>
                    <p className="text-gray-500">Il n'y a pas de réservations pour le moment.</p>
                  </div>
                ) : (
                  bookings.map((booking) => (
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
                          <p className="text-sm text-gray-400 mt-1">Client ID: {booking.userId}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <select
                          value={booking.status}
                          onChange={(e) => updateBookingStatus(booking.id, e.target.value as any)}
                          className={`px-4 py-2 rounded-full text-sm font-medium border-none outline-none cursor-pointer ${
                            booking.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                            booking.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                            booking.status === 'completed' ? 'bg-blue-100 text-blue-700' :
                            'bg-red-100 text-red-700'
                          }`}
                        >
                          <option value="pending">En attente</option>
                          <option value="confirmed">Confirmé</option>
                          <option value="completed">Terminé</option>
                          <option value="cancelled">Annulé</option>
                        </select>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'messages' && (
              <div className="grid gap-6">
                {messages.length === 0 ? (
                  <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-12 text-center">
                    <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-primary mb-2">Aucun message</h3>
                    <p className="text-gray-500">Votre boîte de réception est vide.</p>
                  </div>
                ) : (
                  messages.map((message) => (
                    <div key={message.id} className={`bg-white rounded-3xl shadow-sm border p-6 flex flex-col gap-4 ${!message.read ? 'border-secondary bg-secondary/5' : 'border-gray-100'}`}>
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-bold text-lg text-primary">{message.subject}</h4>
                          <p className="text-sm text-gray-500 font-medium">De: {message.name} ({message.email})</p>
                          <p className="text-xs text-gray-400 mt-1">{new Date(message.date).toLocaleDateString('fr-FR')}</p>
                        </div>
                        {!message.read && (
                          <button
                            onClick={() => markMessageRead(message.id)}
                            className="text-xs font-semibold bg-secondary text-white px-3 py-1 rounded-full hover:bg-secondary/90 transition-colors"
                          >
                            Marquer lu
                          </button>
                        )}
                      </div>
                      <div className="bg-gray-50 p-4 rounded-2xl text-gray-700">
                        {message.content}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
