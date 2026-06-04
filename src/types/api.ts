/**
 * API Type Definitions
 * Complete type contracts for all API endpoints
 */

export interface HotelSearchRequest {
  destination?: string;
  destId?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  children?: number[];
}

export interface HotelSearchResponse {
  success: boolean;
  count: number;
  providers: string[];
  data: Hotel[];
}

export interface LocationSearchResponse {
  success: boolean;
  source: string;
  data: Location[];
}

export interface Hotel {
  id: string;
  name: string;
  address?: string;
  city: string;
  country?: string;
  rating?: number;
  reviews?: number;
  image?: string;
  price: number;
  currency: string;
  provider: string;
  rooms?: Room[];
  amenities?: string[];
}

export interface Room {
  id: string;
  name: string;
  price: number;
  currency: string;
  occupancy?: number;
  amenities?: string[];
}

export interface Location {
  id: string;
  name: string;
  nameAr?: string;
  nameEn?: string;
  country?: string;
  type: string;
}

export interface User {
  id: string;
  email: string;
  name?: string;
  avatar?: string;
  createdAt: Date;
}

export interface Booking {
  id: string;
  userId: string;
  hotelId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
  currency: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: Date;
}

export interface ProvidersStatusResponse {
  [provider: string]: {
    available: boolean;
    note: string;
  };
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  code: string;
  details?: Record<string, unknown>;
}