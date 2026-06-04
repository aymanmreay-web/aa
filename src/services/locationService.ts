/**
 * Location Service
 * Handles city/location resolution and mapping
 */

import { Location, LocationIdMap } from '@types/providers';
import { logger } from '@utils/logger';

interface CityMapping {
  id: string;
  nameAr: string;
  nameEn: string;
  country: string;
  idMap: LocationIdMap;
}

const cities: CityMapping[] = [
  {
    id: 'dubai_ae',
    nameAr: 'دبي',
    nameEn: 'Dubai',
    country: 'AE',
    idMap: {
      booking: '-2140479',
      hotelbeds: '2520',
      webbed: 'DXB',
      hotelsnl: 'dubai',
      travelport: 'DXB',
    },
  },
  {
    id: 'riyadh_sa',
    nameAr: 'الرياض',
    nameEn: 'Riyadh',
    country: 'SA',
    idMap: {
      booking: '-2182136',
      hotelbeds: '2520',
      webbed: 'RUH',
      hotelsnl: 'riyadh',
      travelport: 'RUH',
    },
  },
  {
    id: 'makkah_sa',
    nameAr: 'مكة المكرمة',
    nameEn: 'Makkah',
    country: 'SA',
    idMap: {
      booking: '-2182136',
      hotelbeds: '2520',
      webbed: 'MCC',
      hotelsnl: 'makkah',
      travelport: 'MCC',
    },
  },
  {
    id: 'jeddah_sa',
    nameAr: 'جدة',
    nameEn: 'Jeddah',
    country: 'SA',
    idMap: {
      booking: '-2182136',
      hotelbeds: '2520',
      webbed: 'JED',
      hotelsnl: 'jeddah',
      travelport: 'JED',
    },
  },
  {
    id: 'abudhabi_ae',
    nameAr: 'أبو ظبي',
    nameEn: 'Abu Dhabi',
    country: 'AE',
    idMap: {
      booking: '-2182383',
      hotelbeds: '2520',
      webbed: 'AUH',
      hotelsnl: 'abu dhabi',
      travelport: 'AUH',
    },
  },
];

export class LocationService {
  public searchLocations(query: string): Location[] {
    const lowerQuery = query.toLowerCase();

    return cities
      .filter(
        (city) =>
          city.nameAr.includes(query) ||
          city.nameEn.toLowerCase().includes(lowerQuery) ||
          city.country.toLowerCase().includes(lowerQuery)
      )
      .map((city) => ({
        id: city.id,
        name: city.nameEn,
        nameAr: city.nameAr,
        nameEn: city.nameEn,
        country: city.country,
        type: 'city',
      }));
  }

  public resolveLocationId(destination: string): string | null {
    const city = cities.find(
      (c) =>
        c.nameAr === destination ||
        c.nameEn.toLowerCase() === destination.toLowerCase()
    );
    return city?.id || null;
  }

  public getLocationIdMap(destination: string): LocationIdMap | null {
    const city = cities.find(
      (c) =>
        c.nameAr === destination ||
        c.nameEn.toLowerCase() === destination.toLowerCase()
    );
    return city?.idMap || null;
  }

  public getAllLocations(): Location[] {
    return cities.map((city) => ({
      id: city.id,
      name: city.nameEn,
      nameAr: city.nameAr,
      nameEn: city.nameEn,
      country: city.country,
      type: 'city',
    }));
  }
}

export const locationService = new LocationService();
export default locationService;