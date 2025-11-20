import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, MessageCircle, Heart, Settings, Flame, Shield, ArrowLeft, Sparkles, LogOut, X, ChevronDown, BadgeCheck, MapPin, Briefcase, Users, Calendar, Map } from 'lucide-react';
import SwipeCard from './components/SwipeCard';
import AIProfileEditor from './components/AIProfileEditor';
import Onboarding from './components/Onboarding';
import ChatView from './components/ChatView';
import EventsView from './components/EventsView';
import SocialMap from './components/SocialMap';
import { MOCK_PROFILES, INITIAL_MATCHES } from './constants';
import { UserProfile, ViewState, Match, ChatMessage } from './types';

const SplashScreen = () => (
  <motion.div 
    initial={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[100] bg-dark-900 flex flex-col items-center justify-center"
  >
     <motion.div
       initial={{ scale: 0.5, opacity: 0 }}
       animate={{ scale: 1, opacity: 1 }}
       transition={{ duration: 0.8, type: "spring" }}
       className="w-32 h-32 bg-gradient-to-tr from-brand-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-brand-500/40 mb-6"
     >
        <Flame className="w-16 h-16 text-white fill-white" />
     </motion.div>
     <motion.h1 
       initial={{ y: 20, opacity: 0 }}
       animate={{ y: 0, opacity: 1 }}
       transition={{ delay: 0.3 }}
       className="text-4xl font-display font-bold text-white tracking-tight"
     >
       Welcome to Aura
     </motion.h1>
     <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-gray-400 mt-2"
      >
        Safe Connections. Real People.
     </motion.p>
  </motion.div>
);

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<ViewState>('discover');
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  
  // App Data
  const [profiles, setProfiles] = useState<UserProfile[]>(MOCK_PROFILES);
  const [matches, setMatches] = useState<Match[]>(INITIAL_MATCHES);
  const [activeMatchId, setActiveMatchId] = useState<string | null>(null);
  const [privacyMode, setPrivacyMode] = useState(false);
  
  // UI State
  const [showProfileDetails, setShowProfileDetails] = useState(false);
  const [swipeExitDirection, setSwipeExitDirection] = useState<'left' | 'right' | null>(null);

  // Splash Screen Effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  // Filter profiles based on preferences
  useEffect(() => {
    if (currentUser && currentUser.preferences) {
      const { ageRange, interestedIn } = currentUser.preferences;
      const [minAge, maxAge] = ageRange;

      const filtered = MOCK_PROFILES.filter(p => {
        if (interestedIn !== 'everyone' && p.gender !== interestedIn) return false;
        if (p.age < minAge || p.age > maxAge) return false;
        return true;
      });
      setProfiles(filtered);
    }
  }, [currentUser]);

  const handleOnboardingComplete = (profile: UserProfile) => {
    setCurrentUser(profile);
    setView('discover');
  };

  // Swipe Logic
  const handleSwipe = (direction: 'left' | 'right') => {
    setSwipeExitDirection(direction);
    setShowProfileDetails(false);

    const swipedProfile = profiles[0];
    
    if (direction === 'right') {
        // 50% chance to match immediately
        if(Math.random() > 0.5) {
            const newMatch: Match = {
                id: Date.now().toString(),
                user: swipedProfile,
                lastMessage: "It's a match!",
                lastActive: 'Just now',
                chatHistory: []
            }
            setMatches(prev => [newMatch, ...prev]);
        }
    }

    setTimeout(() => {
      setProfiles(prev => prev.slice(1));
      setSwipeExitDirection(null);
    }, 300);
  };

  // Simulated Backend for Chat
  const handleSendMessage = (matchId: string, text: string) => {
    const newMessage: ChatMessage = {
        id: Date.now().toString(),
        senderId: 'me',
        text,
        timestamp: Date.now(),
        status: 'sent'
    };

    setMatches(prevMatches => {
        return prevMatches.map(m => {
            if (m.id === matchId) {
                return {
                    ...m,
                    chatHistory: [...m.chatHistory, newMessage],
                    lastMessage: text,
                    isTyping: true // Trigger typing indicator
                };
            }
            return m;
        });
    });

    // Simulate Reply after delay
    setTimeout(() => {
        setMatches(prevMatches => {
            return prevMatches.map(m => {
                if (m.id === matchId) {
                    return {
                        ...m,
                        isTyping: false,
                        chatHistory: [
                            ...m.chatHistory, 
                            { 
                                id: (Date.now() + 1).toString(),
                                senderId: m.user.id,
                                text: "That's really cool! Tell me more 😊", // Generic bot reply
                                timestamp: Date.now(),
                                status: 'read'
                            }
                        ]
                    };
                }
                return m;
            });
        });
    }, 3000);
  };

  // Handler for map profile click
  const handleMapProfileClick = (profile: UserProfile) => {
      // If it's a match, go to chat
      const existingMatch = matches.find(m => m.user.id === profile.id);
      if(existingMatch) {
          setActiveMatchId(existingMatch.id);
          return;
      }
      // Otherwise showing a "preview" or just simple alert for this demo as Map View doesn't have full swipe capability yet
      // Ideally we navigate to a detail view, but for now let's just log or could show the overlay
      // Currently SocialMap shows a small overlay, clicking "View Profile" calls this.
      // We'll just switch to discover if they are in the profiles list?
      // Actually, simpler: Just show the profile details overlay used in Discover.
      // But since state management is local to Discover view generally, we'll just alert for now or implement a simple modal
      alert(`Viewing ${profile.name}'s profile (Feature coming soon)`);
  };

  if (loading) {
    return <SplashScreen />;
  }

  if (!currentUser) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  const activeMatch = matches.find(m => m.id === activeMatchId);

  return (
    <div className="fixed inset-0 bg-dark-900 font-sans text-white flex flex-col overflow-hidden">
      
      {/* Mobile Header - Hidden in specific full-screen views */}
      {(!activeMatchId) && (
        <header className="px-4 py-3 flex justify-between items-center bg-dark-900/80 backdrop-blur-md z-50 safe-area-top border-b border-white/5">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center shadow-lg shadow-brand-500/20">
                    <Flame className="w-5 h-5 text-white fill-current" />
                </div>
                <h1 className="text-xl font-display font-bold tracking-tight">Aura</h1>
            </div>
            
            <button 
                onClick={() => setPrivacyMode(!privacyMode)} 
                className={`p-2 rounded-full transition-colors ${privacyMode ? 'bg-green-500/20 text-green-400' : 'bg-white/5 text-gray-400'}`}
            >
                <Shield className="w-5 h-5" />
            </button>
        </header>
      )}

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-hidden w-full max-w-2xl mx-auto">
        <AnimatePresence mode="wait">
          
          {/* DISCOVER VIEW */}
          {view === 'discover' && (
            <motion.div 
              key="discover"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="h-full flex flex-col items-center relative"
            >
               {/* Card Stack Container - Using dynamic viewport height */}
               <div className="w-full max-w-md h-[70vh] mt-4 relative flex justify-center items-start">
                 {profiles.length > 0 ? (
                   profiles.map((profile, index) => (
                     index <= 1 && (
                       <div key={profile.id} className="absolute w-full px-4" style={{ zIndex: profiles.length - index }}>
                          <SwipeCard 
                            profile={profile} 
                            onSwipe={handleSwipe}
                            onToggleDetails={() => setShowProfileDetails(true)}
                            privacyMode={privacyMode}
                            exitDirection={index === 0 ? swipeExitDirection : null}
                          />
                       </div>
                     )
                   ))
                 ) : (
                   <div className="text-center mt-20 p-8">
                     <div className="w-20 h-20 bg-white/5 rounded-full mx-auto mb-4 flex items-center justify-center animate-pulse">
                        <User className="w-10 h-10 text-gray-500" />
                     </div>
                     <h3 className="text-xl font-bold text-white">No more profiles</h3>
                     <button onClick={() => setProfiles(MOCK_PROFILES)} className="mt-6 text-brand-400 font-medium hover:underline">Reset Demo</button>
                   </div>
                 )}
               </div>
               
               {/* Floating Action Buttons */}
               {profiles.length > 0 && (
                <div className="absolute bottom-6 left-0 right-0 flex justify-center items-center gap-6 z-40 pb-safe">
                   <button 
                     onClick={() => handleSwipe('left')}
                     className="w-14 h-14 rounded-full bg-dark-800 border-2 border-red-500/30 text-red-500 flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
                   >
                     <X className="w-6 h-6" />
                   </button>
                   
                   <button 
                     onClick={() => handleSwipe('right')}
                     className="w-16 h-16 rounded-full bg-gradient-to-tr from-brand-500 to-purple-600 text-white flex items-center justify-center shadow-2xl shadow-brand-500/40 hover:scale-110 transition-transform"
                   >
                     <Heart className="w-8 h-8 fill-current" />
                   </button>
                </div>
               )}

               {/* FULL PROFILE OVERLAY */}
               <AnimatePresence>
                {showProfileDetails && profiles.length > 0 && (
                    <motion.div 
                        initial={{ y: '100%' }} 
                        animate={{ y: 0 }} 
                        exit={{ y: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="absolute inset-0 bg-dark-900 z-50 overflow-y-auto no-scrollbar pb-24"
                    >
                        <div className="relative">
                             <img src={profiles[0].images[0]} className="w-full h-96 object-cover" alt={profiles[0].name} />
                             <button 
                                onClick={() => setShowProfileDetails(false)}
                                className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-md rounded-full text-white"
                             >
                                <ChevronDown className="w-6 h-6" />
                             </button>
                             <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-dark-900 to-transparent"></div>
                        </div>

                        <div className="px-6 -mt-8 relative">
                            <div className="flex items-center gap-2 mb-1">
                                <h2 className="text-4xl font-display font-bold text-white">{profiles[0].name}, {profiles[0].age}</h2>
                                {profiles[0].verified && <BadgeCheck className="text-blue-400 w-7 h-7" />}
                            </div>
                            
                            <div className="flex items-center gap-4 text-gray-400 text-sm mb-6">
                                {profiles[0].job && (
                                    <div className="flex items-center gap-1">
                                        <Briefcase className="w-4 h-4" />
                                        <span>{profiles[0].job}</span>
                                    </div>
                                )}
                                <div className="flex items-center gap-1">
                                    <MapPin className="w-4 h-4" />
                                    <span>{profiles[0].distance} miles away</span>
                                </div>
                            </div>

                            <div className="bg-dark-800 rounded-2xl p-6 mb-4 border border-white/5">
                                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">About</h3>
                                <p className="text-gray-200 leading-relaxed">{profiles[0].bio}</p>
                            </div>

                            <div className="grid grid-cols-2 gap-2 mb-24">
                                {profiles[0].images.slice(1).map((img, idx) => (
                                    <img key={idx} src={img} className="w-full h-48 object-cover rounded-xl" alt="Gallery" />
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
               </AnimatePresence>
            </motion.div>
          )}

          {/* SOCIAL MAP VIEW */}
          {view === 'map' && (
              <motion.div 
                key="map"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="h-full"
              >
                  <SocialMap 
                    profiles={profiles} 
                    matches={matches}
                    onProfileClick={handleMapProfileClick}
                  />
              </motion.div>
          )}

          {/* MATCHES VIEW */}
          {view === 'matches' && !activeMatchId && (
            <motion.div 
               key="matches"
               initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
               className="h-full overflow-y-auto no-scrollbar p-4 pb-24"
            >
               <h2 className="text-2xl font-display font-bold mb-6 px-2">Messages</h2>
               
               {/* Horizontal New Matches Scroll */}
               <div className="mb-6">
                  <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 px-2">New Matches</h3>
                  <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 px-2">
                      <div className="flex flex-col items-center gap-1">
                          <div className="w-16 h-16 rounded-full bg-dark-800 border-2 border-brand-500/50 flex items-center justify-center">
                             <div className="w-14 h-14 rounded-full bg-brand-500/20 flex items-center justify-center">
                                <span className="text-brand-400 font-bold text-xl">99+</span>
                             </div>
                          </div>
                          <span className="text-xs text-gray-400 font-medium">Likes</span>
                      </div>
                      {matches.map(match => (
                          <div key={match.id} onClick={() => setActiveMatchId(match.id)} className="flex flex-col items-center gap-1 cursor-pointer">
                              <img src={match.user.images[0]} alt={match.user.name} className="w-16 h-16 rounded-full object-cover border-2 border-brand-500" />
                              <span className="text-xs text-white font-medium">{match.user.name}</span>
                          </div>
                      ))}
                  </div>
               </div>

               <div className="space-y-2">
                 <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 px-2">Conversations</h3>
                 {matches.length === 0 ? (
                     <div className="text-center text-gray-500 mt-10">
                         <p>No messages yet.</p>
                     </div>
                 ) : matches.map(match => (
                   <div 
                     key={match.id} 
                     onClick={() => setActiveMatchId(match.id)}
                     className="bg-dark-800 p-4 rounded-2xl flex items-center gap-4 border border-white/5 hover:bg-dark-700 transition-colors cursor-pointer active:scale-[0.98]"
                   >
                     <div className="relative">
                         <img src={match.user.images[0]} alt={match.user.name} className="w-14 h-14 rounded-full object-cover" />
                         <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-dark-800 rounded-full"></div>
                     </div>
                     <div className="flex-1 min-w-0">
                       <div className="flex justify-between items-baseline mb-1">
                          <h3 className="text-base font-bold text-white truncate">{match.user.name}</h3>
                          <span className="text-xs text-gray-500">{match.lastActive}</span>
                       </div>
                       <p className={`text-sm truncate ${match.chatHistory[match.chatHistory.length-1]?.senderId !== 'me' && match.chatHistory[match.chatHistory.length-1]?.status !== 'read' ? 'text-white font-semibold' : 'text-gray-400'}`}>
                           {match.isTyping ? <span className="text-brand-400 italic">Typing...</span> : match.lastMessage}
                       </p>
                     </div>
                   </div>
                 ))}
               </div>
            </motion.div>
          )}

          {/* CHAT VIEW COMPONENT */}
          {activeMatchId && activeMatch && (
             <ChatView 
                match={activeMatch} 
                onBack={() => setActiveMatchId(null)} 
                onSendMessage={handleSendMessage}
             />
          )}

          {/* EVENTS VIEW */}
          {view === 'events' && (
              <EventsView />
          )}

          {/* PROFILE VIEW */}
          {view === 'profile' && currentUser && (
            <motion.div 
              key="profile"
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              className="h-full overflow-y-auto p-6 no-scrollbar pb-24"
            >
               <div className="flex flex-col items-center mb-8">
                  <div className="w-32 h-32 rounded-full border-4 border-brand-500 p-1 mb-4 overflow-hidden relative">
                     <img src={currentUser.images[0]} alt="Me" className="w-full h-full rounded-full object-cover" />
                  </div>
                  <h2 className="text-2xl font-bold font-display">{currentUser.name}, {currentUser.age}</h2>
                  <p className="text-brand-400 font-medium flex items-center gap-1 mt-1">
                    <Shield className="w-4 h-4" /> Verified Free Member
                  </p>
               </div>

               {/* Current User Details Section */}
               <div className="bg-dark-800 rounded-3xl p-6 mb-6 border border-white/5">
                  <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <User className="w-5 h-5 text-brand-400" /> About Me
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed mb-4 italic">
                    "{currentUser.bio}"
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {currentUser.interests.map(int => (
                      <span key={int} className="bg-dark-700 px-3 py-1 rounded-full text-xs text-gray-300 border border-white/5">
                        {int}
                      </span>
                    ))}
                  </div>
               </div>

               <div className="bg-dark-800 rounded-3xl p-6 mb-6 border border-white/5">
                  <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <Settings className="w-5 h-5 text-brand-400" /> Preferences
                  </h3>
                  <div className="space-y-3 text-sm text-gray-400">
                     <div className="flex justify-between">
                        <span>Interested In</span>
                        <span className="text-white capitalize">{currentUser.preferences?.interestedIn || 'Everyone'}</span>
                     </div>
                     <div className="flex justify-between">
                        <span>Age Range</span>
                        <span className="text-white">{currentUser.preferences?.ageRange[0]} - {currentUser.preferences?.ageRange[1]}</span>
                     </div>
                  </div>
               </div>

               <AIProfileEditor />
               
               <div className="space-y-3 mt-6">
                 <button 
                    onClick={() => {
                        setCurrentUser(null);
                        setView('discover');
                    }}
                    className="w-full p-4 bg-red-900/20 border border-red-500/20 text-red-400 rounded-xl flex items-center justify-between hover:bg-red-900/30 transition"
                 >
                    <span>Log Out</span>
                    <LogOut className="w-5 h-5" />
                 </button>
               </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Navigation - Hidden in Chat */}
      {!activeMatchId && (
        <div className="fixed bottom-0 left-0 right-0 bg-dark-900/95 backdrop-blur-xl border-t border-white/5 z-50 safe-area-bottom">
            <nav className="flex justify-around items-center p-2 max-w-lg mx-auto">
                <button onClick={() => setView('discover')} className={`flex flex-col items-center gap-1 p-2 w-14 rounded-xl transition-all ${view === 'discover' ? 'text-brand-500' : 'text-gray-500'}`}>
                    <Flame className={`w-6 h-6 ${view === 'discover' ? 'fill-brand-500' : ''}`} />
                    <span className="text-[10px] font-medium">Explore</span>
                </button>
                
                {/* MAP ICON ADDED HERE */}
                <button onClick={() => setView('map')} className={`flex flex-col items-center gap-1 p-2 w-14 rounded-xl transition-all ${view === 'map' ? 'text-brand-500' : 'text-gray-500'}`}>
                    <Map className={`w-6 h-6 ${view === 'map' ? 'fill-brand-500' : ''}`} />
                    <span className="text-[10px] font-medium">Map</span>
                </button>

                <button onClick={() => setView('events')} className={`flex flex-col items-center gap-1 p-2 w-14 rounded-xl transition-all ${view === 'events' ? 'text-brand-500' : 'text-gray-500'}`}>
                    <Users className={`w-6 h-6 ${view === 'events' ? 'fill-brand-500' : ''}`} />
                    <span className="text-[10px] font-medium">Community</span>
                </button>

                <button onClick={() => setView('matches')} className={`flex flex-col items-center gap-1 p-2 w-14 rounded-xl transition-all ${view === 'matches' ? 'text-brand-500' : 'text-gray-500'}`}>
                    <MessageCircle className={`w-6 h-6 ${view === 'matches' ? 'fill-brand-500' : ''}`} />
                    <span className="text-[10px] font-medium">Chats</span>
                </button>

                <button onClick={() => setView('profile')} className={`flex flex-col items-center gap-1 p-2 w-14 rounded-xl transition-all ${view === 'profile' ? 'text-brand-500' : 'text-gray-500'}`}>
                    <User className={`w-6 h-6 ${view === 'profile' ? 'fill-brand-500' : ''}`} />
                    <span className="text-[10px] font-medium">Profile</span>
                </button>
            </nav>
        </div>
      )}
    </div>
  );
};

export default App;