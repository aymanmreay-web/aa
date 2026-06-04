/**
 * Database Type Definitions
 * SQLite/PostgreSQL schema types
 */

export interface DbUser {
  id: string;
  googleId?: string;
  email: string;
  name?: string;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface DbHotel {
  id: string;
  providerId: string;
  provider: string;
  name: string;
  address?: string;
  city: string;
  country?: string;
  latitude?: number;
  longitude?: number;
  rating?: number;
  reviews?: number;
  image?: string;
  amenities?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface DbCity {
  id: string;
  nameAr: string;
  nameEn: string;
  country: string;
  bookingId?: string;
  hotelbeds?: string;
  webbed?: string;
  hotelsnl?: string;
}

export interface DbPriceCache {
  id: string;
  hotelId: string;
  checkIn: string;
  checkOut: string;
  price: number;
  currency: string;
  provider: string;
  expiresAt: Date;
}

export interface DbBooking {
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
  updatedAt: Date;
}