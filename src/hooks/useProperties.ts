import { useState, useEffect } from 'react';
import type { Property } from '../types/property';

// Premium seed data for initial application state.
// Images will be placed in the public/images directory as compressed WebP files.
const SEED_PROPERTIES: Property[] = [
  {
    id: 'prop-1',
    title: 'The Luminary Glass Villa',
    description: 'An architectural masterpiece featuring floor-to-ceiling glass walls, floating staircases, and a heated infinity pool overlooking the canyon skyline. Includes automated smart-home systems and a 3-car glass showcase garage.',
    price: 4850000,
    location: 'Chennai, Tamil Nadu',
    type: 'Sale',
    image: '/images/villa.webp',
    beds: 5,
    baths: 6,
    area: 6800,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString() // 5 days ago
  },
  {
    id: 'prop-2',
    title: 'Skyline Duplex Penthouse',
    description: 'Suspended high above Manhattan, this loft-style penthouse offers panoramic skyline views, double-height ceilings, a private wrap-around terrace, and bespoke interior styling by Italian designers.',
    price: 14500,
    location: 'Nungambakkam, Chennai',
    type: 'Rent',
    image: '/images/penthouse.webp',
    beds: 3,
    baths: 3.5,
    area: 3400,
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString() // 10 days ago
  },
  {
    id: 'prop-3',
    title: 'Tahoe Serene Cedar Lakehouse',
    description: 'Nestled among towering pines with direct water frontage, this rustic-modern masterpiece offers a private dock, expansive cedar decks, an outdoor hot tub, and grand stone woodburning fireplaces.',
    price: 2950000,
    location: 'ECR, Chennai',
    type: 'Sale',
    image: '/images/lakehouse.webp',
    beds: 4,
    baths: 4,
    area: 4200,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() // 2 days ago
  },
  {
    id: 'prop-4',
    title: 'Brooklyn Foundry Brick Loft',
    description: 'Authentic industrial loft conversions combining historic details with contemporary luxury. Features exposed original timber columns, polished concrete floors, and custom matte-black steel windows.',
    price: 5200,
    location: 'Adyar, Chennai',
    type: 'Rent',
    image: '/images/loft.webp',
    beds: 2,
    baths: 2,
    area: 1950,
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString() // 15 days ago
  }
];

// Helper to retrieve the current active user email from the session.
// This ensures that different logged-in users do not see or edit each other's listings.
const getCurrentUserEmail = (): string => {
  try {
    const raw = localStorage.getItem('realestate_session');
    if (raw) {
      const session = JSON.parse(raw);
      if (session && session.email) {
        return encodeURIComponent(session.email.toLowerCase().trim());
      }
    }
  } catch (error) {
    console.error('Failed to parse session in useProperties:', error);
  }
  return 'guest';
};

export const useProperties = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const userEmail = getCurrentUserEmail();
  const LOCAL_STORAGE_KEY = `realestate_properties_data_${userEmail}`;

  // Synchronize with localStorage on initialization
  useEffect(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        setProperties(JSON.parse(stored));
      } else {
        // Pre-populate storage with seed data for this specific user if empty
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(SEED_PROPERTIES));
        setProperties(SEED_PROPERTIES);
      }
    } catch (error) {
      console.error('Failed to load properties from localStorage:', error);
      setProperties(SEED_PROPERTIES);
    } finally {
      setLoading(false);
    }
  }, [LOCAL_STORAGE_KEY]);

  // Save properties to localStorage whenever they change
  const saveToStorage = (updatedList: Property[]) => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedList));
      setProperties(updatedList);
    } catch (error) {
      console.error('Failed to save properties to localStorage:', error);
    }
  };

  // CREATE: Add a new property
  const addProperty = (newProp: Omit<Property, 'id' | 'createdAt'>) => {
    const propertyToAdd: Property = {
      ...newProp,
      id: `prop-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    const updated = [propertyToAdd, ...properties];
    saveToStorage(updated);
  };

  // UPDATE: Edit an existing property
  const updateProperty = (id: string, updatedFields: Omit<Property, 'id' | 'createdAt'>) => {
    const updated = properties.map((prop) => {
      if (prop.id === id) {
        return {
          ...prop,
          ...updatedFields,
          // Keep original id and createdAt
          id: prop.id,
          createdAt: prop.createdAt
        };
      }
      return prop;
    });
    saveToStorage(updated);
  };

  // DELETE: Remove a property by ID
  const deleteProperty = (id: string) => {
    const updated = properties.filter((prop) => prop.id !== id);
    saveToStorage(updated);
  };

  return {
    properties,
    loading,
    addProperty,
    updateProperty,
    deleteProperty
  };
};
