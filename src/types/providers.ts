/**
 * Provider Type Definitions
 * Types for external hotel provider integrations
 */

export interface ProviderConfig {
  name: string;
  apiKey?: string;
  apiSecret?: string;
  baseUrl?: string;
  timeout: number;
  retries: number;
  enabled: boolean;
}

export interface ProviderSearchResult {
  provider: string;
  hotels: ProviderHotel[];
  errors?: string[];
}

export interface ProviderHotel {
  providerId: string;
  name: string;
  price: number;
  currency: string;
  rating?: number;
  address?: string;
  city?: string;
}

export interface LocationResolution {
  destination: string;
  resolved: boolean;
  destIds: LocationIdMap;
}

export interface LocationIdMap {
  booking?: string;
  hotelbeds?: string;
  webbed?: string;
  hotelsnl?: string;
  travelport?: string;
  [key: string]: string | undefined;
}

export interface AggregatedResult {
  hotels: Map<string, ProviderHotel>;
  deduplicatedHotels: ProviderHotel[];
  providerCount: number;
  priceRange: {
    min: number;
    max: number;
  };
}

export interface ProviderStatus {
  [provider: string]: {
    available: boolean;
    note: string;
    lastCheck?: Date;
  };
}