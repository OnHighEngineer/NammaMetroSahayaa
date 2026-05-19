import { Station, Connection } from './types';

export const STATIONS: Record<string, Station> = {
  'indiranagar': {
    id: 'indiranagar',
    nameEn: 'Indiranagar',
    nameKn: 'ಇಂದಿರಾನಗರ',
    line: 'Purple',
    photos: ['https://images.unsplash.com/photo-1590633857313-030a273f0a9b?auto=format&fit=crop&q=80&w=800'],
    exits: [
      {
        gate: 'Gate 1',
        descriptionEn: 'Indiranagar 1st Stage',
        descriptionKn: 'ಇಂದಿರಾನಗರ 1ನೇ ಹಂತ',
        landmarksEn: ['BEML Hospital', 'Indiranagar Club'],
        landmarksKn: ['ಬಿಇಎಂಎಲ್ ಆಸ್ಪತ್ರೆ', 'ಇಂದಿರಾನಗರ ಕ್ಲಬ್'],
        image: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&q=80&w=400',
        walkTime: '5 min'
      }
    ]
  },
  'mg-road': {
    id: 'mg-road',
    nameEn: 'MG Road',
    nameKn: 'ಎಂ ಜಿ ರಸ್ತೆ',
    line: 'Purple',
    photos: ['https://images.unsplash.com/photo-1625902434318-97c7760be34b?auto=format&fit=crop&q=80&w=800'],
    exits: []
  },
  'majestic': {
    id: 'majestic',
    nameEn: 'Nadaprabhu Kempegowda',
    nameKn: 'ನಾಡಪ್ರಭು ಕೆಂಪೇಗೌಡ (ಮೆಜೆಸ್ಟಿಕ್)',
    line: 'Interchange',
    photos: ['https://images.unsplash.com/photo-1627056093439-d3bed51ae93a?auto=format&fit=crop&q=80&w=800'],
    exits: [
      {
        gate: 'Gate 1',
        descriptionEn: 'KSR City Railway Station',
        descriptionKn: 'ಕೆಎಸ್ಆರ್ ಸಿಟಿ ರೈಲ್ವೆ ನಿಲ್ದಾಣ',
        landmarksEn: ['KSRTC Bus Stand', 'Auto Stand'],
        landmarksKn: ['ಕೆಎಸ್ಆರ್ಟಿಸಿ ಬಸ್ ನಿಲ್ದಾಣ', 'ಆಟೋ ನಿಲ್ದಾಣ'],
        image: 'https://images.unsplash.com/photo-1625902434318-97c7760be34b?auto=format&fit=crop&q=80&w=400',
        walkTime: '4 min'
      },
      {
        gate: 'Gate 2',
        descriptionEn: 'Chickpet/Dhanvanthri Road',
        descriptionKn: 'ಚಿಕ್ಕಪೇಟೆ/ಧನ್ವಂತರಿ ರಸ್ತೆ',
        landmarksEn: ['Victoria Hospital Area', 'Chickpet Market'],
        landmarksKn: ['ವಿಕ್ಟೋರಿಯಾ ಆಸ್ಪತ್ರೆ ಆವರಣ', 'ಚಿಕ್ಕಪೇಟೆ ಮಾರುಕಟ್ಟೆ'],
        image: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&q=80&w=400',
        walkTime: '6 min'
      }
    ]
  },
  'jayanagar': {
    id: 'jayanagar',
    nameEn: 'Jayanagar',
    nameKn: 'ಜಯನಗರ',
    line: 'Green',
    photos: ['https://images.unsplash.com/photo-1574169208507-84376144848b?auto=format&fit=crop&q=80&w=800'],
    exits: []
  },
  'silk-institute': {
    id: 'silk-institute',
    nameEn: 'Silk Institute',
    nameKn: 'ಸಿಲ್ಕ್ ಇನ್ಸ್ಟಿಟ್ಯೂಟ್',
    line: 'Green',
    photos: [],
    exits: []
  },
  'challaghatta': {
    id: 'challaghatta',
    nameEn: 'Challaghatta',
    nameKn: 'ಚಲ್ಲಘಟ್ಟ',
    line: 'Purple',
    photos: [],
    exits: []
  }
};

export const CONNECTIONS: Connection[] = [
  { from: 'indiranagar', to: 'mg-road', weight: 8 },
  { from: 'mg-road', to: 'majestic', weight: 10 },
  { from: 'majestic', to: 'challaghatta', weight: 25 },
  { from: 'majestic', to: 'jayanagar', weight: 12 },
  { from: 'jayanagar', to: 'silk-institute', weight: 15 }
];
