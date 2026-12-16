import { TrainOption } from '../types';

export const TRAIN_OPTIONS_DEPARTURE: TrainOption[] = [
  {
    id: 'dep-1',
    date: '18 March 2027',
    departureTime: '23:02',
    trainNumber: '20111',
    trainName: 'Konkan Kanya Express',
    route: 'CSMT → Madgaon',
    arrivalTime: '09:42 (19 March)',
    arrivalDate: '19 March 2027',
  },
  {
    id: 'dep-2',
    date: '18 March 2027',
    departureTime: '21:54',
    trainNumber: '12133',
    trainName: 'Mangaluru Express',
    route: 'CSMT → Madgaon',
    arrivalTime: '07:30 (19 March)',
    arrivalDate: '19 March 2027',
  },
];

export const TRAIN_OPTIONS_RETURN: TrainOption[] = [
  {
    id: 'ret-1',
    date: '22 March 2027',
    departureTime: '14:40',
    trainNumber: '22230',
    trainName: 'Vande Bharat',
    route: 'Madgaon → Mumbai CSMT',
    arrivalTime: '22:30',
    arrivalDate: '22 March 2027',
  },
  {
    id: 'ret-2',
    date: '22 March 2027',
    departureTime: '15:05',
    trainNumber: '12052',
    trainName: 'Jan Shatabdi',
    route: 'Madgaon → Mumbai CSMT',
    arrivalTime: '00:10 (23 March)',
    arrivalDate: '23 March 2027',
  },
  {
    id: 'ret-3',
    date: '22 March 2027',
    departureTime: '19:00',
    trainNumber: '20112',
    trainName: 'Konkan Kanya Express',
    route: 'Madgaon → Mumbai CSMT',
    arrivalTime: '05:40 (23 March)',
    arrivalDate: '23 March 2027',
  },
  {
    id: 'ret-4',
    date: '22 March 2027',
    departureTime: '09:15',
    trainNumber: '10104',
    trainName: 'Mandovi Express',
    route: 'Madgaon → Mumbai CSMT',
    arrivalTime: '21:45',
    arrivalDate: '22 March 2027',
  },
];

export const TRAIN_NOTE = 'These are available train options for reference. Individual bookings are not confirmed through this portal. Please book your tickets separately via IRCTC or authorized agents.';