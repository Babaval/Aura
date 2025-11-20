export type Gender = 'male' | 'female' | 'non-binary' | 'everyone';

export interface UserProfile {
  id: string;
  name: string;
  age: number;
  bio: string;
  gender: Gender;
  interests: string[];
  images: string[];
  distance: number; // in miles
  verified: boolean;
  job?: string;
  badges?: string[];
  coordinates?: {
    lat: number;
    lng: number;
  };
  preferences?: {
    ageRange: [number, number];
    distance: number;
    interestedIn: Gender;
  }
}

export type MessageStatus = 'sent' | 'delivered' | 'read';

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: number;
  isSystem?: boolean;
  status?: MessageStatus;
}

export interface Match {
  id: string;
  user: UserProfile;
  lastMessage: string;
  lastActive: string;
  chatHistory: ChatMessage[];
  isTyping?: boolean;
}

export interface AppEvent {
  id: string;
  title: string;
  date: string;
  location: string;
  image: string;
  attendees: number;
  category: 'Music' | 'Art' | 'Food' | 'Outdoors' | 'Tech';
  description: string;
  price?: string;
}

export interface AppGroup {
  id: string;
  name: string;
  members: number;
  image: string;
  description: string;
}

export type ViewState = 'onboarding' | 'discover' | 'matches' | 'chat' | 'profile' | 'events' | 'map';

export enum AIActionType {
  GENERATE_BIO = 'GENERATE_BIO',
  GENERATE_ICEBREAKER = 'GENERATE_ICEBREAKER',
  SAFETY_CHECK = 'SAFETY_CHECK'
}