export interface Station {
  id: string;
  nameEn: string;
  nameKn: string;
  line: 'Purple' | 'Green' | 'Interchange';
  exits: Exit[];
  photos: string[];
}

export interface Exit {
  gate: string;
  descriptionEn: string;
  descriptionKn: string;
  landmarksEn: string[];
  landmarksKn: string[];
  image: string;
  walkTime: string;
}

export interface Connection {
  from: string;
  to: string;
  weight: number; // travel time in minutes
}

export type Screen = 'Home' | 'RouteSearch' | 'RouteResult' | 'Exits' | 'Offline' | 'Profile';
