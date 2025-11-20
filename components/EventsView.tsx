import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Users, MapPin, ChevronRight, X, Clock, BadgeCheck, ChevronLeft, Heart } from 'lucide-react';
import { MOCK_EVENTS, MOCK_GROUPS, MOCK_PROFILES } from '../constants';
import { AppEvent, UserProfile } from '../types';

const EventsView: React.FC = () => {
  const [selectedEvent, setSelectedEvent] = useState<AppEvent | null>(null);
  const [rsvpedEvents, setRsvpedEvents] = useState<Set<string>>(new Set());

  const handleEventClick = (event: AppEvent) => {
    setSelectedEvent(event);
  };

  const handleClose = () => {
    setSelectedEvent(null);
  };

  const toggleRsvp = (e: React.MouseEvent, eventId: string) => {
    e.stopPropagation();
    const newSet = new Set(rsvpedEvents);
    if (newSet.has(eventId)) {
      newSet.delete(eventId);
    } else {
      newSet.add(eventId);
    }
    setRsvpedEvents(newSet);
  };

  // Get a random subset of profiles to show as "attendees"
  const attendees: UserProfile[] = MOCK_PROFILES.slice(0, 5);

  return (
    <div className="h-full relative">
      {/* Main List View */}
      <motion.div 
          initial={{ opacity: 0, x: 20 }} 
          animate={{ opacity: 1, x: 0 }} 
          exit={{ opacity: 0, x: -20 }}
          className="h-full overflow-y-auto p-6 no-scrollbar pb-24"
      >
          <h2 className="text-2xl font-display font-bold mb-2">Community</h2>
          <p className="text-gray-400 mb-6 text-sm">Connect through shared interests and events.</p>

          {/* Events Section */}
          <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-brand-400" /> Events Near You
                  </h3>
                  <button className="text-xs text-brand-400 font-medium hover:underline">See All</button>
              </div>
              
              <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 -mx-6 px-6">
                  {MOCK_EVENTS.map(event => (
                      <div 
                        key={event.id} 
                        onClick={() => handleEventClick(event)}
                        className="min-w-[240px] bg-dark-800 rounded-2xl overflow-hidden border border-white/5 hover:border-brand-500/30 transition-colors group cursor-pointer"
                      >
                          <div className="h-32 overflow-hidden relative">
                              <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                              <div className="absolute top-2 right-2 bg-black/60 backdrop-blur px-2 py-1 rounded-lg text-xs font-bold text-white border border-white/10">
                                  {event.category}
                              </div>
                              {rsvpedEvents.has(event.id) && (
                                <div className="absolute top-2 left-2 bg-green-500 text-white p-1 rounded-full">
                                    <BadgeCheck className="w-3 h-3" />
                                </div>
                              )}
                          </div>
                          <div className="p-4">
                              <h4 className="font-bold text-white mb-1 truncate">{event.title}</h4>
                              <div className="flex items-center gap-1 text-xs text-gray-400 mb-1">
                                  <Calendar className="w-3 h-3" /> {event.date}
                              </div>
                              <div className="flex items-center gap-1 text-xs text-gray-400 mb-3">
                                  <MapPin className="w-3 h-3" /> {event.location}
                              </div>
                              <div className="flex items-center justify-between mt-3">
                                  <div className="flex -space-x-2">
                                      {[1,2,3].map(i => (
                                          <div key={i} className="w-6 h-6 rounded-full bg-gray-600 border-2 border-dark-800" />
                                      ))}
                                      <div className="w-6 h-6 rounded-full bg-dark-700 border-2 border-dark-800 flex items-center justify-center text-[8px] text-white">
                                        +{event.attendees + (rsvpedEvents.has(event.id) ? 1 : 0)}
                                      </div>
                                  </div>
                                  <button 
                                    onClick={(e) => toggleRsvp(e, event.id)}
                                    className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                                        rsvpedEvents.has(event.id)
                                        ? 'bg-green-500/20 text-green-400'
                                        : 'bg-brand-500/20 text-brand-400 hover:bg-brand-500 hover:text-white'
                                    }`}
                                  >
                                      {rsvpedEvents.has(event.id) ? 'Going' : 'Join'}
                                  </button>
                              </div>
                          </div>
                      </div>
                  ))}
              </div>
          </div>

          {/* Groups Section */}
          <div>
              <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <Users className="w-5 h-5 text-purple-400" /> Your Communities
                  </h3>
                  <button className="text-xs text-purple-400 font-medium hover:underline">Browse</button>
              </div>

              <div className="space-y-3">
                  {MOCK_GROUPS.map(group => (
                      <div key={group.id} className="bg-dark-800 p-3 rounded-2xl flex items-center gap-4 border border-white/5 hover:bg-dark-700 transition-colors cursor-pointer">
                          <img src={group.image} alt={group.name} className="w-14 h-14 rounded-xl object-cover" />
                          <div className="flex-1 min-w-0">
                              <h4 className="font-bold text-white text-sm">{group.name}</h4>
                              <p className="text-xs text-gray-400 truncate">{group.description}</p>
                              <p className="text-[10px] text-gray-500 mt-1">{group.members.toLocaleString()} members</p>
                          </div>
                          <ChevronRight className="w-5 h-5 text-gray-600" />
                      </div>
                  ))}
              </div>
              
              <div className="mt-6 p-4 bg-gradient-to-r from-brand-900/40 to-purple-900/40 rounded-2xl border border-white/5 text-center">
                  <h4 className="font-bold text-white text-sm mb-1">Find Your Crowd</h4>
                  <p className="text-xs text-gray-400 mb-3">Join groups to match with people who share your passions.</p>
                  <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-bold text-white transition-colors">
                      Discover More Groups
                  </button>
              </div>
          </div>
      </motion.div>

      {/* Event Detail Overlay */}
      <AnimatePresence>
        {selectedEvent && (
            <motion.div
                initial={{ opacity: 0, y: '100%' }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: '100%' }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="absolute inset-0 bg-dark-900 z-50 overflow-y-auto no-scrollbar"
            >
                {/* Header Image */}
                <div className="relative h-64 w-full">
                    <img src={selectedEvent.image} alt={selectedEvent.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-900 to-transparent/30"></div>
                    <button 
                        onClick={handleClose}
                        className="absolute top-4 left-4 p-2 bg-black/30 backdrop-blur-md rounded-full text-white hover:bg-black/50 transition-colors"
                    >
                        <ChevronLeft className="w-6 h-6" />
                    </button>
                </div>

                {/* Content */}
                <div className="px-6 -mt-12 relative pb-24">
                    <div className="bg-dark-800/80 backdrop-blur-md border border-white/5 p-6 rounded-3xl shadow-xl mb-6">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <span className="text-brand-400 text-xs font-bold tracking-wider uppercase bg-brand-500/10 px-2 py-1 rounded-md">
                                    {selectedEvent.category}
                                </span>
                                <h2 className="text-2xl font-bold text-white mt-2 mb-1">{selectedEvent.title}</h2>
                            </div>
                            <button 
                                onClick={(e) => toggleRsvp(e, selectedEvent.id)}
                                className={`p-3 rounded-full shadow-lg transition-all ${
                                    rsvpedEvents.has(selectedEvent.id)
                                    ? 'bg-green-500 text-white'
                                    : 'bg-brand-500 text-white hover:bg-brand-600'
                                }`}
                            >
                                {rsvpedEvents.has(selectedEvent.id) ? <BadgeCheck className="w-6 h-6" /> : <Heart className="w-6 h-6" />}
                            </button>
                        </div>

                        <div className="space-y-3 mt-4">
                            <div className="flex items-center gap-3 text-gray-300">
                                <Calendar className="w-5 h-5 text-gray-500" />
                                <span className="font-medium">{selectedEvent.date}</span>
                            </div>
                            <div className="flex items-center gap-3 text-gray-300">
                                <Clock className="w-5 h-5 text-gray-500" />
                                <span className="font-medium">Duration: 2 hours</span>
                            </div>
                            <div className="flex items-center gap-3 text-gray-300">
                                <MapPin className="w-5 h-5 text-gray-500" />
                                <span className="font-medium">{selectedEvent.location}</span>
                            </div>
                             <div className="flex items-center gap-3 text-gray-300">
                                <Users className="w-5 h-5 text-gray-500" />
                                <span className="font-medium">{selectedEvent.attendees} people going</span>
                            </div>
                        </div>
                    </div>

                    {/* Description */}
                    <div className="mb-8">
                        <h3 className="text-lg font-bold text-white mb-3">About Event</h3>
                        <p className="text-gray-400 leading-relaxed text-sm">
                            {selectedEvent.description}
                        </p>
                    </div>

                    {/* Attendees Section */}
                    <div>
                         <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-white">Who's Going</h3>
                            <span className="text-xs text-gray-500">See All</span>
                        </div>
                        <div className="space-y-3">
                            {attendees.map(person => (
                                <div key={person.id} className="flex items-center justify-between bg-dark-800 p-3 rounded-xl border border-white/5">
                                    <div className="flex items-center gap-3">
                                        <img src={person.images[0]} alt={person.name} className="w-10 h-10 rounded-full object-cover" />
                                        <div>
                                            <h4 className="text-white font-bold text-sm">{person.name}, {person.age}</h4>
                                            <p className="text-[10px] text-gray-400">{person.job || 'Member'}</p>
                                        </div>
                                    </div>
                                    {person.verified && <BadgeCheck className="w-4 h-4 text-blue-400" />}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Sticky Bottom Action */}
                <div className="fixed bottom-0 left-0 right-0 p-4 bg-dark-900/90 backdrop-blur-lg border-t border-white/5 z-50 max-w-2xl mx-auto safe-area-bottom">
                    <button 
                        onClick={(e) => toggleRsvp(e, selectedEvent.id)}
                        className={`w-full py-4 rounded-xl font-bold text-lg transition-all shadow-lg ${
                            rsvpedEvents.has(selectedEvent.id)
                            ? 'bg-dark-700 text-white border border-white/10'
                            : 'bg-gradient-to-r from-brand-500 to-purple-600 text-white'
                        }`}
                    >
                        {rsvpedEvents.has(selectedEvent.id) ? 'You are Going' : `Join Event ${selectedEvent.price ? `• ${selectedEvent.price}` : ''}`}
                    </button>
                </div>
            </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EventsView;