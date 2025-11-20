import { UserProfile, Match, AppEvent, AppGroup } from './types';

// Base location (San Francisco) for mock coordinates calculation
const BASE_LAT = 37.7749;
const BASE_LNG = -122.4194;

export const MOCK_PROFILES: UserProfile[] = [
  {
    id: '1',
    name: 'Sarah',
    age: 26,
    bio: "Art enthusiast and coffee addict. Looking for someone to explore galleries with.",
    interests: ['Art', 'Coffee', 'Travel', 'Photography'],
    images: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop'
    ],
    distance: 3,
    verified: true,
    job: 'UX Designer',
    gender: 'female',
    badges: ['Creative', 'Coffee Lover'],
    coordinates: { lat: BASE_LAT + 0.01, lng: BASE_LNG + 0.01 }
  },
  {
    id: '2',
    name: 'Marcus',
    age: 29,
    bio: "Software engineer by day, hiker by weekend. Let's find the best trails.",
    interests: ['Hiking', 'Tech', 'Dogs', 'Cooking'],
    images: [
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1000&auto=format&fit=crop'
    ],
    distance: 8,
    verified: true,
    job: 'Developer',
    gender: 'male',
    badges: ['Nature Lover', 'Verified'],
    coordinates: { lat: BASE_LAT - 0.02, lng: BASE_LNG + 0.03 }
  },
  {
    id: '3',
    name: 'Elena',
    age: 24,
    bio: "Just moved to the city! Love live music and spicy food.",
    interests: ['Music', 'Foodie', 'Yoga', 'Netflix'],
    images: [
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1000&auto=format&fit=crop'
    ],
    distance: 12,
    verified: false,
    job: 'Student',
    gender: 'female',
    badges: ['New in Town'],
    coordinates: { lat: BASE_LAT + 0.05, lng: BASE_LNG - 0.02 }
  },
  {
    id: '4',
    name: 'James',
    age: 30,
    bio: "Chef looking for someone to taste test my new recipes.",
    interests: ['Cooking', 'Wine', 'Jazz', 'Travel'],
    images: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop'
    ],
    distance: 5,
    verified: true,
    job: 'Chef',
    gender: 'male',
    badges: ['Foodie', 'Chef'],
    coordinates: { lat: BASE_LAT - 0.01, lng: BASE_LNG - 0.01 }
  },
  {
    id: '5',
    name: 'Alex',
    age: 27,
    bio: "Adventure seeker. If you like skydiving, we'll get along.",
    interests: ['Skydiving', 'Surfing', 'Travel', 'Fitness'],
    images: [
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1000&auto=format&fit=crop'
    ],
    distance: 15,
    verified: true,
    job: 'Instructor',
    gender: 'male',
    badges: ['Adrenaline Junkie'],
    coordinates: { lat: BASE_LAT + 0.04, lng: BASE_LNG + 0.04 }
  },
  {
    id: '6',
    name: 'Maya',
    age: 25,
    bio: "Dog mom and plant lover. Let's go for a walk in the park.",
    interests: ['Dogs', 'Plants', 'Nature', 'Books'],
    images: [
      'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=1000&auto=format&fit=crop'
    ],
    distance: 4,
    verified: true,
    job: 'Veterinarian',
    gender: 'female',
    badges: ['Dog Lover'],
    coordinates: { lat: BASE_LAT + 0.005, lng: BASE_LNG - 0.005 }
  },
  {
    id: '7',
    name: 'Sam',
    age: 28,
    bio: "Musician and dreamer. Always looking for new inspiration.",
    interests: ['Music', 'Guitar', 'Concerts', 'Vinyl'],
    images: [
      'https://images.unsplash.com/photo-1480429370139-e0132c086e2a?q=80&w=1000&auto=format&fit=crop'
    ],
    distance: 10,
    verified: false,
    job: 'Musician',
    gender: 'male',
    badges: ['Artist'],
    coordinates: { lat: BASE_LAT - 0.03, lng: BASE_LNG + 0.01 }
  },
  {
    id: '8',
    name: 'Jordan',
    age: 26,
    bio: "Digital nomad. Currently exploring the coffee shops of the world.",
    interests: ['Travel', 'Remote Work', 'Coffee', 'Tech'],
    images: [
      'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?q=80&w=1000&auto=format&fit=crop'
    ],
    distance: 20,
    verified: true,
    job: 'Freelancer',
    gender: 'non-binary',
    badges: ['Traveler'],
    coordinates: { lat: BASE_LAT + 0.08, lng: BASE_LNG - 0.05 }
  },
  {
    id: '9',
    name: 'Olivia',
    age: 23,
    bio: "Bookworm and tea lover. Rainy days are my favorite.",
    interests: ['Reading', 'Tea', 'Cozy', 'Writing'],
    images: [
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1000&auto=format&fit=crop'
    ],
    distance: 6,
    verified: true,
    job: 'Editor',
    gender: 'female',
    badges: ['Introvert'],
    coordinates: { lat: BASE_LAT - 0.015, lng: BASE_LNG + 0.02 }
  },
  {
    id: '10',
    name: 'Ethan',
    age: 31,
    bio: "Architect with a passion for sustainable design.",
    interests: ['Architecture', 'Design', 'Sustainability', 'Art'],
    images: [
      'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?q=80&w=1000&auto=format&fit=crop'
    ],
    distance: 9,
    verified: true,
    job: 'Architect',
    gender: 'male',
    badges: ['Creative'],
    coordinates: { lat: BASE_LAT + 0.025, lng: BASE_LNG - 0.03 }
  },
  {
    id: '11',
    name: 'Chloe',
    age: 22,
    bio: "Fashion student and vintage shopper. Let's go thrifting!",
    interests: ['Fashion', 'Vintage', 'Shopping', 'Art'],
    images: [
      'https://images.unsplash.com/photo-1516726817505-f5ed8259b496?q=80&w=1000&auto=format&fit=crop'
    ],
    distance: 2,
    verified: false,
    job: 'Student',
    gender: 'female',
    badges: ['Fashionista'],
    coordinates: { lat: BASE_LAT + 0.002, lng: BASE_LNG + 0.005 }
  },
  {
    id: '12',
    name: 'Lucas',
    age: 29,
    bio: "Fitness trainer. Health is wealth! Love gym and hiking.",
    interests: ['Fitness', 'Gym', 'Health', 'Hiking'],
    images: [
      'https://images.unsplash.com/photo-1463453091185-61582044d556?q=80&w=1000&auto=format&fit=crop'
    ],
    distance: 5,
    verified: true,
    job: 'Personal Trainer',
    gender: 'male',
    badges: ['Fitness Buff'],
    coordinates: { lat: BASE_LAT - 0.01, lng: BASE_LNG - 0.02 }
  },
  {
    id: '13',
    name: 'Mia',
    age: 27,
    bio: "Love dancing and nights out with friends.",
    interests: ['Dancing', 'Nightlife', 'Friends', 'Music'],
    images: [
      'https://images.unsplash.com/photo-1534751516042-4c54c1846637?q=80&w=1000&auto=format&fit=crop'
    ],
    distance: 11,
    verified: true,
    job: 'Marketing',
    gender: 'female',
    badges: ['Social Butterfly'],
    coordinates: { lat: BASE_LAT + 0.03, lng: BASE_LNG + 0.02 }
  },
  {
    id: '14',
    name: 'Noah',
    age: 25,
    bio: "Gamer and streamer. Looking for my player 2.",
    interests: ['Gaming', 'Streaming', 'Tech', 'Anime'],
    images: [
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1000&auto=format&fit=crop'
    ],
    distance: 15,
    verified: false,
    job: 'Streamer',
    gender: 'male',
    badges: ['Gamer'],
    coordinates: { lat: BASE_LAT - 0.04, lng: BASE_LNG - 0.01 }
  },
   {
    id: '15',
    name: 'Sophia',
    age: 24,
    bio: "Psychology student. I love deep conversations.",
    interests: ['Psychology', 'Philosophy', 'Reading', 'Coffee'],
    images: [
      'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=1000&auto=format&fit=crop'
    ],
    distance: 7,
    verified: true,
    job: 'Student',
    gender: 'female',
    badges: ['Intellectual'],
    coordinates: { lat: BASE_LAT + 0.02, lng: BASE_LNG + 0.005 }
  },
  {
    id: '16',
    name: 'Daniel',
    age: 32,
    bio: "Entrepreneur. Always working on the next big thing.",
    interests: ['Business', 'Startups', 'Tech', 'Networking'],
    images: [
      'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=1000&auto=format&fit=crop'
    ],
    distance: 10,
    verified: true,
    job: 'CEO',
    gender: 'male',
    badges: ['Entrepreneur'],
    coordinates: { lat: BASE_LAT - 0.02, lng: BASE_LNG + 0.04 }
  },
   {
    id: '17',
    name: 'Ava',
    age: 26,
    bio: "Yoga instructor. Finding balance in a chaotic world.",
    interests: ['Yoga', 'Meditation', 'Wellness', 'Nature'],
    images: [
      'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=1000&auto=format&fit=crop'
    ],
    distance: 4,
    verified: true,
    job: 'Yoga Teacher',
    gender: 'female',
    badges: ['Yogi'],
    coordinates: { lat: BASE_LAT + 0.005, lng: BASE_LNG - 0.01 }
  },
  {
    id: '18',
    name: 'William',
    age: 28,
    bio: "Craft beer enthusiast and amateur woodworker.",
    interests: ['Beer', 'Woodworking', 'DIY', 'Outdoors'],
    images: [
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1000&auto=format&fit=crop'
    ],
    distance: 12,
    verified: false,
    job: 'Carpenter',
    gender: 'male',
    badges: ['Craftsman'],
    coordinates: { lat: BASE_LAT - 0.03, lng: BASE_LNG - 0.03 }
  }
];

export const INITIAL_MATCHES: Match[] = [
  {
    id: 'm1',
    user: {
      id: '4',
      name: 'Jessica',
      age: 27,
      bio: "Love a good book and a glass of wine.",
      interests: ['Reading', 'Wine', 'Jazz'],
      images: ['https://images.unsplash.com/photo-1517365830460-955ce3ccd263?q=80&w=1000&auto=format&fit=crop'],
      distance: 5,
      verified: true,
      gender: 'female',
      badges: ['Bookworm'],
      coordinates: { lat: BASE_LAT + 0.008, lng: BASE_LNG - 0.008 }
    },
    lastMessage: "That sounds amazing! When are you free?",
    lastActive: '2m ago',
    chatHistory: [
      { id: 'c1', senderId: '4', text: "Hey! I saw you like Jazz too.", timestamp: Date.now() - 100000, status: 'read' },
      { id: 'c2', senderId: 'me', text: "Yes! Huge fan of Coltrane.", timestamp: Date.now() - 90000, status: 'read' },
      { id: 'c3', senderId: '4', text: "That sounds amazing! When are you free?", timestamp: Date.now() - 60000, status: 'read' }
    ]
  }
];

export const MOCK_EVENTS: AppEvent[] = [
  {
    id: 'e1',
    title: 'Rooftop Jazz Night',
    date: 'Fri, 8:00 PM',
    location: 'Downtown Lounge',
    image: 'https://images.unsplash.com/photo-1514525253440-b393452e8d26?auto=format&fit=crop&w=800',
    attendees: 42,
    category: 'Music',
    description: 'Join us for an evening of smooth jazz under the stars. The Downtown Lounge offers panoramic views of the city skyline, paired with signature cocktails and live performances from the best local jazz bands. Perfect for a classy night out or meeting fellow music lovers.',
    price: '$15 Entry'
  },
  {
    id: 'e2',
    title: 'City Sunset Hike',
    date: 'Sat, 5:00 PM',
    location: 'Griffith Park',
    image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=800',
    attendees: 18,
    category: 'Outdoors',
    description: 'Get your steps in while enjoying the most beautiful sunset in the city. We will be hiking the intermediate trail to the observatory. Bring water, comfortable shoes, and your camera. Dogs are welcome on leashes!',
    price: 'Free'
  },
  {
    id: 'e3',
    title: 'Modern Art Mixer',
    date: 'Sun, 2:00 PM',
    location: 'The Broad',
    image: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?auto=format&fit=crop&w=800',
    attendees: 65,
    category: 'Art',
    description: 'Experience contemporary art like never before. This mixer includes a guided tour of the latest exhibition followed by a networking session in the courtyard. A great way to meet creative minds and art enthusiasts.',
    price: '$25 (Includes Tour)'
  }
];

export const MOCK_GROUPS: AppGroup[] = [
  {
    id: 'g1',
    name: 'Weekend Foodies',
    members: 1205,
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800',
    description: 'For those who love trying new restaurants every weekend.'
  },
  {
    id: 'g2',
    name: 'Indie Gamers',
    members: 890,
    image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=800',
    description: 'Discussion group for indie game lovers.'
  },
  {
    id: 'g3',
    name: 'Dog Parents',
    members: 3400,
    image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=800',
    description: 'Meetups and playdates for our furry friends.'
  }
];