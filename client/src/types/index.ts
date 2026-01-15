export interface Beer {
  _id: string;
  name: string;
  brewery: string;
  style: string;
  abv: number;
  ibu?: number;
  description: string;
  tags: string[];
  ingredients?: string[];
  seasonal: boolean;
  imageUrl?: string;
  viewCount: number;
  createdAt: string;
  updatedAt: string;
}

export enum TapStatus {
  ON = 'ON',
  KICKED = 'KICKED',
  COMING_SOON = 'COMING_SOON',
}

export interface Tap {
  _id: string;
  tapNumber: number;
  beer?: Beer;
  status: TapStatus;
  installedAt?: string;
  estimatedKickDate?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export enum EventType {
  TRIVIA = 'TRIVIA',
  LIVE_MUSIC = 'LIVE_MUSIC',
  FOOD_TRUCK = 'FOOD_TRUCK',
  SPECIAL_RELEASE = 'SPECIAL_RELEASE',
  COMMUNITY = 'COMMUNITY',
  OTHER = 'OTHER',
}

export interface Event {
  _id: string;
  title: string;
  type: EventType;
  description: string;
  date: string;
  startTime: string;
  endTime?: string;
  featured: boolean;
  details?: {
    artist?: string;
    foodTruck?: string;
    beers?: Beer[];
    prizeInfo?: string;
    requiresRegistration?: boolean;
    registrationUrl?: string;
  };
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Admin {
  id: string;
  username: string;
  role: string;
}

export interface AuthResponse {
  token: string;
  admin: Admin;
}

export interface Analytics {
  totalBeers: number;
  totalViews: number;
  averageAbv: number;
  seasonalBeers: number;
}

export interface BeerViewStats {
  _id: string;
  name: string;
  brewery: string;
  style: string;
  viewCount: number;
}

export interface StyleStats {
  _id: string;
  count: number;
  totalViews: number;
  avgAbv: number;
}
