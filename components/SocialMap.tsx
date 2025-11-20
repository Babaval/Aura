import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserProfile, Match } from '../types';
import { MapPin, Navigation, User, Heart, X, Info, BadgeCheck } from 'lucide-react';

interface SocialMapProps {
  profiles: UserProfile[];
  matches: Match[];
  onProfileClick: (profile: UserProfile) => void;
}

const SocialMap: React.FC<SocialMapProps> = ({ profiles, matches, onProfileClick }) => {
  const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null);
  const [filter, setFilter] = useState<'all' | 'matches' | 'new'>('all');
  
  // Map container ref for constraints
  const constraintsRef = useRef(null);

  // Combine matches (users inside matches) and profiles (discoverable)
  // We'll flag them to distinguish on map
  const mapItems = [
    ...matches.map(m => ({ ...m.user, type: 'match' })),
    ...profiles.map(p => ({ ...p, type: 'discover' }))
  ];

  const filteredItems = mapItems.filter(item => {
    if (filter === 'all') return true;
    if (filter === 'matches') return item.type === 'match';
    if (filter === 'new') return item.type === 'discover';
    return true;
  });

  // Helper to convert simulated coordinates to % position on the draggable map
  // Assuming base coordinates around SF: 37.7749, -122.4194
  // We'll scale small lat/lng differences to pixel offsets
  const BASE_LAT = 37.7749;
  const BASE_LNG = -122.4194;
  const SCALE = 4000; // Scale factor for display

  const getPosition = (lat: number, lng: number) => {
    const y = (BASE_LAT - lat) * SCALE; // Inverted Y for screen coords
    const x = (lng - BASE_LNG) * SCALE;
    return { x, y };
  };

  return (
    <div className="h-full relative overflow-hidden bg-dark-900 w-full">
        
        {/* Map Header / Controls */}
        <div className="absolute top-4 left-4 right-4 z-40 flex justify-between items-start pointer-events-none">
            <div className="bg-dark-900/80 backdrop-blur-md border border-white/10 p-1 rounded-xl flex pointer-events-auto shadow-xl">
                {(['all', 'new', 'matches'] as const).map((f) => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-4 py-2 rounded-lg text-xs font-bold capitalize transition-all ${
                            filter === f 
                            ? 'bg-brand-500 text-white shadow-lg' 
                            : 'text-gray-400 hover:text-white'
                        }`}
                    >
                        {f}
                    </button>
                ))}
            </div>
        </div>

        {/* Draggable Map Area */}
        <div ref={constraintsRef} className="w-full h-full cursor-grab active:cursor-grabbing overflow-hidden relative">
            <motion.div 
                drag
                dragConstraints={{ left: -1000, right: 1000, top: -1000, bottom: 1000 }}
                initial={{ x: 0, y: 0 }}
                className="absolute left-1/2 top-1/2 w-[2000px] h-[2000px] -ml-[1000px] -mt-[1000px]"
                style={{ 
                    backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)',
                    backgroundSize: '40px 40px'
                }}
            >
                {/* Center (You) */}
                <div className="absolute left-1/2 top-1/2 -ml-4 -mt-4 z-30">
                    <div className="w-8 h-8 bg-brand-500 rounded-full border-4 border-dark-900 shadow-[0_0_20px_rgba(244,63,94,0.6)] relative animate-pulse">
                        <div className="absolute -inset-8 bg-brand-500/20 rounded-full animate-ping"></div>
                    </div>
                </div>

                {/* Map Items */}
                {filteredItems.map((user) => {
                    if (!user.coordinates) return null;
                    const pos = getPosition(user.coordinates.lat, user.coordinates.lng);
                    
                    return (
                        <motion.div
                            key={user.id}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute"
                            style={{ 
                                left: `calc(50% + ${pos.x}px)`, 
                                top: `calc(50% + ${pos.y}px)` 
                            }}
                            onClick={() => setSelectedUser(user)}
                        >
                            <div className="relative -ml-6 -mt-12 flex flex-col items-center group cursor-pointer">
                                <div className={`relative p-1 rounded-full border-2 transition-transform group-hover:scale-110 ${
                                    user.type === 'match' 
                                    ? 'border-green-500 bg-green-500/20' 
                                    : 'border-brand-500 bg-brand-500/20'
                                }`}>
                                    <img 
                                        src={user.images[0]} 
                                        alt={user.name} 
                                        className="w-10 h-10 rounded-full object-cover" 
                                    />
                                    {user.type === 'match' && (
                                        <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-0.5 border border-dark-900">
                                            <Heart className="w-2.5 h-2.5 text-white fill-white" />
                                        </div>
                                    )}
                                </div>
                                <div className="mt-1 px-2 py-0.5 bg-dark-900/80 backdrop-blur-sm rounded-full border border-white/10 text-[10px] font-bold text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                                    {user.name}, {user.age}
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </motion.div>
        </div>

        {/* Selected User Overlay */}
        <AnimatePresence>
            {selectedUser && (
                <motion.div 
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '100%' }}
                    className="absolute bottom-0 left-0 right-0 p-4 pb-24 z-50"
                >
                    <div className="bg-dark-800 border border-white/10 rounded-3xl p-4 shadow-2xl flex gap-4 relative">
                        <button 
                            onClick={() => setSelectedUser(null)}
                            className="absolute top-2 right-2 p-1 bg-white/5 rounded-full text-gray-400 hover:text-white"
                        >
                            <X className="w-4 h-4" />
                        </button>

                        <img src={selectedUser.images[0]} alt={selectedUser.name} className="w-20 h-24 rounded-2xl object-cover" />
                        
                        <div className="flex-1 min-w-0 py-1">
                            <div className="flex items-center gap-2">
                                <h3 className="text-lg font-bold text-white truncate">{selectedUser.name}, {selectedUser.age}</h3>
                                {selectedUser.verified && <BadgeCheck className="w-4 h-4 text-blue-400" />}
                            </div>
                            <p className="text-sm text-gray-400 mb-2 truncate">{selectedUser.job}</p>
                            <div className="flex items-center gap-1 text-xs text-brand-400 mb-3">
                                <MapPin className="w-3 h-3" />
                                <span>{selectedUser.distance} miles away</span>
                            </div>
                            
                            <button 
                                onClick={() => onProfileClick(selectedUser)}
                                className="w-full py-2 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-bold text-white transition-colors flex items-center justify-center gap-2"
                            >
                                <Info className="w-3 h-3" /> View Profile
                            </button>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
        
        <div className="absolute bottom-24 right-4 z-40">
            <button 
                className="p-3 bg-dark-800/90 border border-white/10 rounded-full shadow-xl text-white hover:bg-dark-700"
                onClick={() => {
                    // Reset map position logic could go here
                }}
            >
                <Navigation className="w-5 h-5" />
            </button>
        </div>
    </div>
  );
};

export default SocialMap;