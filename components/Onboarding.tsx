import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Sparkles, Upload, Heart, Shield, Loader2, ArrowRight, Camera, MapPin, Mail, Lock, Phone, Facebook, Chrome } from 'lucide-react';
import { UserProfile, Gender } from '../types';
import { generateSmartBio } from '../services/geminiService';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0); // 0 is Auth, 1 is Welcome, etc.
  const [isGenerating, setIsGenerating] = useState(false);
  
  // Auth State
  // CHANGED: Default to 'manual' (Email/Phone) instead of social
  const [authMethod, setAuthMethod] = useState<'social' | 'manual'>('manual');
  const [manualType, setManualType] = useState<'email' | 'phone'>('email');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  // Form State
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<Gender>('female');
  const [job, setJob] = useState('');
  const [rawInterests, setRawInterests] = useState('');
  const [bio, setBio] = useState('');
  const [image, setImage] = useState<string | null>(null);
  
  // Preferences
  const [interestedIn, setInterestedIn] = useState<Gender>('male');
  const [minAge, setMinAge] = useState(18);
  const [maxAge, setMaxAge] = useState(35);
  const [maxDistance, setMaxDistance] = useState(25);
  
  // File input ref
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleGenerateBio = async () => {
    if (!job || !rawInterests) return;
    setIsGenerating(true);
    const generated = await generateSmartBio(rawInterests.split(','), job);
    setBio(generated);
    setIsGenerating(false);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImage(url);
    }
  };

  const handleNext = () => {
    setStep(prev => prev + 1);
  };

  const handleAuth = () => {
    setAuthError('');
    if (manualType === 'email' && (!email || !email.includes('@'))) {
        setAuthError('Please enter a valid email address');
        return;
    }
    if (manualType === 'phone' && phone.length < 10) {
        setAuthError('Please enter a valid phone number');
        return;
    }
    if (password.length < 6) {
        setAuthError('Password must be at least 6 characters');
        return;
    }
    // Simulate Auth Success
    handleNext();
  };

  const handleSocialLogin = (provider: string) => {
    // Simulate social login delay
    setTimeout(() => {
      handleNext();
    }, 800);
  };

  const handleFinish = () => {
    const profile: UserProfile = {
      id: 'me',
      name,
      age: parseInt(age) || 18,
      gender,
      job,
      interests: rawInterests.split(',').map(s => s.trim()).filter(Boolean),
      bio,
      images: image ? [image] : ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop'], // Fallback image
      distance: 0,
      verified: true,
      preferences: {
        ageRange: [minAge, maxAge],
        distance: maxDistance,
        interestedIn
      }
    };
    onComplete(profile);
  };

  const variants = {
    enter: { x: 50, opacity: 0 },
    center: { x: 0, opacity: 1 },
    exit: { x: -50, opacity: 0 }
  };

  return (
    <div className="min-h-screen bg-dark-900 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-brand-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-md z-10">
        <AnimatePresence mode="wait">
            
          {/* STEP 0: AUTHENTICATION */}
          {step === 0 && (
            <motion.div
              key="step0"
              variants={variants} initial="enter" animate="center" exit="exit"
              className="bg-dark-800/50 backdrop-blur-xl p-8 rounded-3xl border border-white/5 shadow-2xl"
            >
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-brand-500 to-purple-600 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg">
                    <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl font-display font-bold text-white">Aura</h1>
                <p className="text-gray-400 mt-2">Meaningful connections start here.</p>
              </div>

              {/* Manual Auth is now DEFAULT */}
              {authMethod === 'manual' ? (
                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
                   <div className="flex gap-2 mb-4 p-1 bg-dark-900 rounded-xl">
                      <button 
                        onClick={() => setManualType('email')}
                        className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${manualType === 'email' ? 'bg-dark-800 text-white shadow-lg' : 'text-gray-500'}`}
                      >
                        Email
                      </button>
                      <button 
                        onClick={() => setManualType('phone')}
                        className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${manualType === 'phone' ? 'bg-dark-800 text-white shadow-lg' : 'text-gray-500'}`}
                      >
                        Phone
                      </button>
                   </div>

                   {manualType === 'email' ? (
                      <div className="space-y-1">
                          <label className="text-xs font-bold text-gray-500 ml-1 uppercase">Email</label>
                          <div className="relative">
                              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                              <input 
                                  type="email" 
                                  value={email}
                                  onChange={(e) => setEmail(e.target.value)}
                                  placeholder="hello@example.com"
                                  className="w-full bg-dark-900 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:ring-2 focus:ring-brand-500 outline-none"
                              />
                          </div>
                      </div>
                   ) : (
                      <div className="space-y-1">
                          <label className="text-xs font-bold text-gray-500 ml-1 uppercase">Phone Number</label>
                          <div className="relative">
                              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                              <input 
                                  type="tel" 
                                  value={phone}
                                  onChange={(e) => setPhone(e.target.value)}
                                  placeholder="+1 (555) 000-0000"
                                  className="w-full bg-dark-900 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:ring-2 focus:ring-brand-500 outline-none"
                              />
                          </div>
                      </div>
                   )}

                   <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-500 ml-1 uppercase">Password</label>
                      <div className="relative">
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                          <input 
                              type="password" 
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              placeholder="••••••••"
                              className="w-full bg-dark-900 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:ring-2 focus:ring-brand-500 outline-none"
                          />
                      </div>
                   </div>
                    
                   {authError && (
                      <p className="text-red-500 text-sm mt-4 font-medium text-center bg-red-500/10 py-2 rounded-lg">{authError}</p>
                   )}

                   <button 
                    onClick={handleAuth}
                    className="w-full mt-6 bg-brand-600 hover:bg-brand-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-brand-500/25"
                   >
                    Sign In
                   </button>

                   <div className="relative py-4">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-white/10"></div>
                      </div>
                      <div className="relative flex justify-center">
                        <span className="px-4 bg-transparent text-xs text-gray-500 font-bold uppercase">Or continue with</span>
                      </div>
                   </div>
                   
                   <div className="flex gap-3">
                       <button 
                         onClick={() => handleSocialLogin('google')}
                         className="flex-1 bg-white/5 hover:bg-white/10 text-white font-medium py-3 rounded-xl flex items-center justify-center transition-all border border-white/5"
                       >
                         <Chrome className="w-5 h-5 text-white" />
                       </button>
                       <button 
                         onClick={() => handleSocialLogin('facebook')}
                         className="flex-1 bg-white/5 hover:bg-white/10 text-white font-medium py-3 rounded-xl flex items-center justify-center transition-all border border-white/5"
                       >
                         <Facebook className="w-5 h-5 text-white" />
                       </button>
                         <button 
                         onClick={() => handleSocialLogin('apple')}
                         className="flex-1 bg-white/5 hover:bg-white/10 text-white font-medium py-3 rounded-xl flex items-center justify-center transition-all border border-white/5"
                       >
                         {/* Apple icon fallback */}
                         <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.74 1.18 0 2.45-1.64 4.65-1.4 1.7.1 3.06 1.08 3.8 1.87-3.08 1.87-2.52 6.16.44 7.43-.24.65-.5 1.27-.8 1.88-.64 1.3-1.51 2.17-3.17 2.45zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>
                       </button>
                   </div>
                </div>
              ) : (
                // Hidden social primary view (preserved but unreachable in default flow now)
                <></> 
              )}

              <p className="text-center text-gray-500 text-xs mt-6 max-w-xs mx-auto">
                By signing up, you agree to our Terms of Service & Privacy Policy.
              </p>
            </motion.div>
          )}

          {/* STEP 1: WELCOME */}
          {step === 1 && (
            <motion.div
              key="step1"
              variants={variants} initial="enter" animate="center" exit="exit"
              className="text-center"
            >
              <div className="w-24 h-24 bg-gradient-to-tr from-brand-500 to-purple-600 rounded-3xl mx-auto mb-8 flex items-center justify-center shadow-2xl shadow-brand-500/30">
                <Heart className="w-12 h-12 text-white fill-white" />
              </div>
              <h1 className="text-4xl font-display font-bold mb-4">Welcome to Aura</h1>
              <p className="text-gray-400 mb-8 text-lg">
                Let's set up your profile to find your perfect match.
              </p>
              <div className="space-y-4">
                <button 
                  onClick={handleNext}
                  className="w-full bg-white text-dark-900 font-bold py-4 rounded-xl text-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 shadow-lg"
                >
                  Setup Profile
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2: BASICS */}
          {step === 2 && (
            <motion.div
              key="step2"
              variants={variants} initial="enter" animate="center" exit="exit"
            >
              <h2 className="text-3xl font-display font-bold mb-2">First things first</h2>
              <p className="text-gray-400 mb-8">Let's get to know the real you.</p>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-brand-200 font-medium ml-1">My name is</label>
                  <input 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-dark-800 border-2 border-transparent focus:border-brand-500 rounded-xl p-4 text-white text-lg placeholder-dark-700 outline-none transition-all"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="text-sm text-brand-200 font-medium ml-1">My age</label>
                  <input 
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full bg-dark-800 border-2 border-transparent focus:border-brand-500 rounded-xl p-4 text-white text-lg placeholder-dark-700 outline-none transition-all"
                    placeholder="25"
                  />
                </div>

                <div>
                  <label className="text-sm text-brand-200 font-medium ml-1">I am</label>
                  <div className="grid grid-cols-3 gap-2 mt-2">
                    {(['male', 'female', 'non-binary'] as const).map(g => (
                      <button
                        key={g}
                        onClick={() => setGender(g)}
                        className={`p-3 rounded-xl border-2 font-medium capitalize transition-all ${
                          gender === g 
                          ? 'border-brand-500 bg-brand-500/20 text-white' 
                          : 'border-dark-700 bg-dark-800 text-gray-400 hover:border-dark-600'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button 
                onClick={handleNext}
                disabled={!name || !age}
                className="w-full mt-8 bg-brand-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-brand-700 transition-all"
              >
                Next Step <ChevronRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}

          {/* STEP 3: AI PROFILE */}
          {step === 3 && (
            <motion.div
              key="step3"
              variants={variants} initial="enter" animate="center" exit="exit"
            >
              <h2 className="text-3xl font-display font-bold mb-2">The Vibe Check</h2>
              <p className="text-gray-400 mb-6">Let AI write a killer bio for you.</p>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-brand-200 font-medium ml-1">I work as a</label>
                  <input 
                    value={job}
                    onChange={(e) => setJob(e.target.value)}
                    className="w-full bg-dark-800 rounded-xl p-4 text-white outline-none focus:ring-2 focus:ring-brand-500"
                    placeholder="Graphic Designer"
                  />
                </div>
                <div>
                  <label className="text-sm text-brand-200 font-medium ml-1">I love (comma separated)</label>
                  <input 
                    value={rawInterests}
                    onChange={(e) => setRawInterests(e.target.value)}
                    className="w-full bg-dark-800 rounded-xl p-4 text-white outline-none focus:ring-2 focus:ring-brand-500"
                    placeholder="Coffee, Hiking, Anime..."
                  />
                </div>

                {/* AI Output Area */}
                <div className="relative mt-4">
                   <textarea
                     value={bio}
                     onChange={(e) => setBio(e.target.value)}
                     placeholder="Your bio will appear here..."
                     className="w-full h-32 bg-dark-800/50 border border-brand-500/30 rounded-xl p-4 text-sm leading-relaxed focus:outline-none resize-none text-gray-200"
                   />
                   <button 
                     onClick={handleGenerateBio}
                     disabled={isGenerating || !job || !rawInterests}
                     className="absolute bottom-3 right-3 bg-gradient-to-r from-brand-500 to-purple-600 text-white text-xs font-bold px-3 py-2 rounded-lg flex items-center gap-1 hover:shadow-lg disabled:opacity-50 transition-all"
                   >
                     {isGenerating ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                     {bio ? 'Try Again' : 'Generate Bio'}
                   </button>
                </div>
              </div>

              <button 
                onClick={handleNext}
                className="w-full mt-8 bg-brand-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-brand-700 transition-all"
              >
                Next Step <ChevronRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}

          {/* STEP 4: PHOTOS */}
          {step === 4 && (
            <motion.div
              key="step4"
              variants={variants} initial="enter" animate="center" exit="exit"
            >
              <h2 className="text-3xl font-display font-bold mb-2">Show yourself</h2>
              <p className="text-gray-400 mb-8">Upload a photo to get verified.</p>

              <div 
                onClick={() => fileInputRef.current?.click()}
                className={`w-full aspect-[3/4] rounded-3xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all relative overflow-hidden group ${
                  image ? 'border-brand-500' : 'border-dark-700 hover:border-dark-500 hover:bg-dark-800'
                }`}
              >
                <input 
                  type="file" 
                  ref={fileInputRef}
                  className="hidden" 
                  accept="image/*"
                  onChange={handleImageUpload}
                />
                
                {image ? (
                  <img src={image} alt="Preview" className="w-full h-full object-cover absolute inset-0" />
                ) : (
                  <div className="text-center p-6 group-hover:scale-105 transition-transform">
                     <div className="w-16 h-16 bg-dark-700 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Camera className="w-8 h-8 text-gray-400" />
                     </div>
                     <p className="text-white font-medium">Click to upload</p>
                     <p className="text-sm text-gray-500 mt-2">Use a clear photo of your face</p>
                  </div>
                )}
                
                {image && (
                  <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur p-2 rounded-full">
                    <Upload className="w-5 h-5 text-white" />
                  </div>
                )}
              </div>

              <button 
                onClick={handleNext}
                disabled={!image}
                className="w-full mt-8 bg-brand-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-brand-700 transition-all"
              >
                Next Step <ChevronRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}

          {/* STEP 5: PREFERENCES */}
          {step === 5 && (
            <motion.div
              key="step5"
              variants={variants} initial="enter" animate="center" exit="exit"
            >
               <h2 className="text-3xl font-display font-bold mb-2">Your Ideal Match</h2>
               <p className="text-gray-400 mb-8">Tell us who you're looking for.</p>

               <div className="space-y-8">
                  
                  {/* Gender Pref */}
                  <div>
                    <label className="text-lg font-medium block mb-3 text-white">I'm interested in</label>
                    <div className="flex flex-col gap-2">
                      {(['male', 'female', 'everyone'] as const).map(g => (
                        <button
                          key={g}
                          onClick={() => setInterestedIn(g)}
                          className={`w-full p-4 rounded-xl border flex justify-between items-center capitalize transition-all ${
                            interestedIn === g 
                            ? 'border-brand-500 bg-brand-500/10 text-white' 
                            : 'border-dark-700 bg-dark-800 text-gray-400 hover:border-dark-600'
                          }`}
                        >
                          <span>{g}</span>
                          {interestedIn === g && <Heart className="w-5 h-5 text-brand-500 fill-brand-500" />}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Age Range */}
                  <div>
                     <div className="flex justify-between items-center mb-3">
                        <label className="text-lg font-medium text-white">Age Range</label>
                        <span className="text-brand-400 font-bold">{minAge} - {maxAge}</span>
                     </div>
                     <div className="flex gap-4 items-center">
                        <input 
                           type="range" min="18" max="99" 
                           value={minAge} 
                           onChange={(e) => setMinAge(Math.min(parseInt(e.target.value), maxAge - 1))}
                           className="w-full accent-brand-500 h-2 bg-dark-700 rounded-lg appearance-none cursor-pointer"
                        />
                        <input 
                           type="range" min="18" max="99" 
                           value={maxAge} 
                           onChange={(e) => setMaxAge(Math.max(parseInt(e.target.value), minAge + 1))}
                           className="w-full accent-brand-500 h-2 bg-dark-700 rounded-lg appearance-none cursor-pointer"
                        />
                     </div>
                  </div>

                  {/* Distance */}
                  <div>
                     <div className="flex justify-between items-center mb-3">
                        <label className="text-lg font-medium text-white">Maximum Distance</label>
                        <div className="flex items-center gap-1 text-brand-400 font-bold">
                           <MapPin className="w-4 h-4" />
                           <span>{maxDistance} mi</span>
                        </div>
                     </div>
                     <input 
                        type="range" min="1" max="100" 
                        value={maxDistance}
                        onChange={(e) => setMaxDistance(parseInt(e.target.value))}
                        className="w-full accent-brand-500 h-2 bg-dark-700 rounded-lg appearance-none cursor-pointer"
                     />
                  </div>

               </div>

               <button 
                onClick={handleFinish}
                className="w-full mt-12 bg-gradient-to-r from-brand-600 to-purple-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-brand-500/25 transform active:scale-95"
              >
                Finish & Explore <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Onboarding;