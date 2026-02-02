import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import { Property, SavedProperty } from '../types';
import { useAuth } from './AuthContext';

interface SavedPropertiesContextType {
  savedProperties: SavedProperty[];
  isPropertySaved: (propertyId: string) => boolean;
  saveProperty: (property: Property, notes?: string) => Promise<void>;
  unsaveProperty: (propertyId: string) => Promise<void>;
  toggleSaveProperty: (property: Property) => Promise<boolean>;
  getSavedPropertyIds: () => string[];
  isLoading: boolean;
}

const SavedPropertiesContext = createContext<SavedPropertiesContextType | undefined>(undefined);

const SAVED_PROPERTIES_KEY = '@peninsula_sothebys_saved_properties';

interface SavedPropertiesProviderProps {
  children: ReactNode;
}

export function SavedPropertiesProvider({ children }: SavedPropertiesProviderProps) {
  const [savedProperties, setSavedProperties] = useState<SavedProperty[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    loadSavedProperties();
  }, [user]);

  const loadSavedProperties = async () => {
    try {
      const key = user ? `${SAVED_PROPERTIES_KEY}_${user.id}` : SAVED_PROPERTIES_KEY;
      const stored = await AsyncStorage.getItem(key);
      if (stored) {
        setSavedProperties(JSON.parse(stored));
      } else {
        setSavedProperties([]);
      }
    } catch (error) {
      console.error('Error loading saved properties:', error);
      setSavedProperties([]);
    } finally {
      setIsLoading(false);
    }
  };

  const persistSavedProperties = async (properties: SavedProperty[]) => {
    try {
      const key = user ? `${SAVED_PROPERTIES_KEY}_${user.id}` : SAVED_PROPERTIES_KEY;
      await AsyncStorage.setItem(key, JSON.stringify(properties));
    } catch (error) {
      console.error('Error persisting saved properties:', error);
      throw error;
    }
  };

  const isPropertySaved = (propertyId: string): boolean => {
    return savedProperties.some((sp) => sp.property_id === propertyId);
  };

  const saveProperty = async (property: Property, notes?: string) => {
    const newSavedProperty: SavedProperty = {
      user_id: user?.id || 'guest',
      property_id: property.id,
      saved_at: new Date().toISOString(),
      notes,
      property,
    };

    const updated = [...savedProperties, newSavedProperty];
    setSavedProperties(updated);
    await persistSavedProperties(updated);

    // Haptic feedback
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const unsaveProperty = async (propertyId: string) => {
    const updated = savedProperties.filter((sp) => sp.property_id !== propertyId);
    setSavedProperties(updated);
    await persistSavedProperties(updated);

    // Light haptic feedback
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const toggleSaveProperty = async (property: Property): Promise<boolean> => {
    const isSaved = isPropertySaved(property.id);

    if (isSaved) {
      await unsaveProperty(property.id);
      return false;
    } else {
      await saveProperty(property);
      return true;
    }
  };

  const getSavedPropertyIds = (): string[] => {
    return savedProperties.map((sp) => sp.property_id);
  };

  const value: SavedPropertiesContextType = {
    savedProperties,
    isPropertySaved,
    saveProperty,
    unsaveProperty,
    toggleSaveProperty,
    getSavedPropertyIds,
    isLoading,
  };

  return (
    <SavedPropertiesContext.Provider value={value}>
      {children}
    </SavedPropertiesContext.Provider>
  );
}

export function useSavedProperties() {
  const context = useContext(SavedPropertiesContext);
  if (context === undefined) {
    throw new Error('useSavedProperties must be used within a SavedPropertiesProvider');
  }
  return context;
}

export default SavedPropertiesContext;
