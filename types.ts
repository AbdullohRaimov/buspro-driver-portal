
export interface Driver {
  id: string;
  name: string;
  licenseNumber: string;
  rating: number;
  totalTrips: number;
  experienceYears: number;
  avatar: string;
}

export interface Flight {
  id: string;
  routeNumber: string;
  startTime: string;
  endTime: string;
  stops: string[];
  status: 'pending' | 'active' | 'completed';
}

export interface Complaint {
  id: string;
  date: string;
  category: 'behavior' | 'timing' | 'safety' | 'cleanliness';
  description: string;
  severity: 'low' | 'medium' | 'high';
}

export interface NewsItem {
  id: string;
  title: string;
  content: string;
  date: string;
  category: 'announcement' | 'maintenance' | 'event';
}

export interface BusStats {
  mileage: number;
  fuelLevel: number;
  engineHealth: number;
  nextService: string;
  lastMaintenance: string;
}
