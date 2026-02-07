
import React from 'react';
import { 
  Home, 
  Info, 
  User, 
  Calendar, 
  Newspaper, 
  AlertCircle, 
  Bus, 
  Activity 
} from 'lucide-react';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: <Home size={20} /> },
  { id: 'flight', label: 'My Flight', icon: <Bus size={20} /> },
  { id: 'schedule', label: 'Graphic (Schedule)', icon: <Calendar size={20} /> },
  { id: 'stats', label: 'Bus Stats', icon: <Activity size={20} /> },
  { id: 'complaints', label: 'Complaints', icon: <AlertCircle size={20} /> },
  { id: 'news', label: 'Park News', icon: <Newspaper size={20} /> },
  { id: 'profile', label: 'My Info', icon: <User size={20} /> },
  { id: 'about', label: 'About', icon: <Info size={20} /> },
];

export const MOCK_DRIVER = {
  id: 'DR-7782',
  name: 'Alex Johnson',
  licenseNumber: 'TX-9092831',
  rating: 4.8,
  totalTrips: 1240,
  experienceYears: 8,
  avatar: 'https://picsum.photos/seed/driver/200'
};

export const MOCK_FLIGHTS = [
  { id: 'f1', routeNumber: '42A', startTime: '08:00', endTime: '12:00', stops: ['Central Station', 'Oak Park', 'West Mall', 'Terminal 2'], status: 'active' },
  { id: 'f2', routeNumber: '10B', startTime: '13:30', endTime: '17:30', stops: ['Market Square', 'Hill Valley', 'Riverside', 'East Gate'], status: 'pending' }
];

export const COMPLAINT_DATA = [
  { category: 'Safety', count: 4 },
  { category: 'Timing', count: 12 },
  { category: 'Behavior', count: 2 },
  { category: 'Cleanliness', count: 5 },
];
