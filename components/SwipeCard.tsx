import React, { useState } from 'react';
import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import { UserProfile } from '../types';
import { MapPin, BadgeCheck, Briefcase, Info, ChevronUp } from 'lucide-react';

interface SwipeCardProps {
  profile: UserProfile;
  onSwipe: (direction: 'left' | 'right') => void;
  onToggleDetails: () => void;
  privacyMode: boolean;
  exitDirection?: 'left' | 'right' | null;
}

const SwipeCard: React.FC<SwipeCardProps> = ({ profile, onSwipe, onToggleDetails, privacyMode, exitDirection }) => {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);
  
  // Visual indicators for like/nope
  const likeOpacity = useTransform(x, [20, 100], [0, 1]);
  const nopeOpacity = useTransform(x, [-20, -100], [0, 1]);
  
  const [imageIndex, setImageIndex] = useState(0);

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x > 100) {
      onSwipe('right');
    } else if (info.offset.x < -100) {
      onSwipe('left');
    }
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (imageIndex < profile.images.length - 1) {
      setImageIndex(prev => prev + 1);
    } else {
      setImageIndex(0);
    }
  };

  // Calculate exit animation props if manually triggered
  const exitProps = exitDirection ? {
    x: exitDirection === 'right' ? 500 : -500,
    opacity: 0,
    rotate: exitDirection === 'right' ? 45 : -45,
    transition: { duration: 0.3 }
  } : {};

  return (
    <motion.div
      style={{ x, rotate, opacity }}
      animate={exitProps}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      className="absolute top-0 w-full h-[65vh] max-h-[700px] bg-dark-800 rounded-3xl shadow-2xl overflow-hidden cursor-grab active:cursor-grabbing border border-white/10 touch-none"
    >
      {/* Image Section */}
      <div className="relative h-3/4 w-full" onClick={nextImage}>
        <img 
          src={profile.images[imageIndex]} 
          alt={profile.name} 
          className={`w-full h-full object-cover transition-all duration-500 ${privacyMode ? 'blur-xl scale-110' : ''}`}
        />
        
        {/* Image pagination dots */}
        <div className="absolute top-4 left-0 right-0 flex justify-center gap-1 z-20">
           {profile.images.length > 1 && profile.images.map((_, idx) => (
               <div key={idx} className={`h-1 rounded-full transition-all ${idx === imageIndex ? 'w-6 bg-white' : 'w-1 bg-white/50'}`} />
           ))}
        </div>

        {/* Privacy Overlay if Active */}
        {privacyMode && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/30 z-10">
             <div className="bg-dark-900/80 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex items-center gap-2">
                <Info className="text-brand-400 w-5 h-5" />
                <span className="text-sm font-medium text-white">Privacy Mode Active</span>
             </div>
          </div>
        )}

        {/* Swipe Indicators */}
        <motion.div style={{ opacity: likeOpacity }} className="absolute top-8 left-8 bg-green-500 text-white px-4 py-2 rounded-lg border-4 border-white font-bold transform -rotate-12 z-20">
          LIKE
        </motion.div>
        <motion.div style={{ opacity: nopeOpacity }} className="absolute top-8 right-8 bg-red-500 text-white px-4 py-2 rounded-lg border-4 border-white font-bold transform rotate-12 z-20">
          NOPE
        </motion.div>
        
        {/* Gradient Overlay */}
        <div className="absolute bottom-0 w-full h-48 bg-gradient-to-t from-dark-900 via-dark-900/80 to-transparent pointer-events-none"></div>
      </div>

      {/* Info Section */}
      <div className="h-1/4 px-6 py-4 flex flex-col justify-end bg-dark-800 relative z-30 -mt-12">
        <div className="flex justify-between items-end">
            <div>
                <div className="flex items-center gap-2 mb-1">
                    <h2 className="text-3xl font-display font-bold text-white drop-shadow-lg">{profile.name}, {profile.age}</h2>
                    {profile.verified && <BadgeCheck className="text-blue-400 w-6 h-6 fill-blue-400/10" />}
                </div>
                
                <div className="flex items-center gap-4 text-gray-300 text-sm mb-2">
                    {profile.job && (
                    <div className="flex items-center gap-1">
                        <Briefcase className="w-3 h-3" />
                        <span>{profile.job}</span>
                    </div>
                    )}
                    <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    <span>{profile.distance} miles away</span>
                    </div>
                </div>
            </div>

            <button 
                onClick={(e) => {
                    e.stopPropagation();
                    onToggleDetails();
                }} 
                className="mb-4 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors backdrop-blur-md"
            >
                <Info className="w-6 h-6 text-white" />
            </button>
        </div>

        {/* Interest Tags - Just a sneak peek */}
        <div className="flex gap-2 mt-1 overflow-x-auto no-scrollbar pb-1 opacity-80">
          {profile.interests.slice(0, 3).map(interest => (
            <span key={interest} className="px-2 py-1 bg-white/10 rounded-md text-xs font-medium text-brand-100 whitespace-nowrap">
              {interest}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default SwipeCard;