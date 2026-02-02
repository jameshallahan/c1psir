import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Supabase configuration
// Replace these with your actual Supabase project credentials
const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://your-project.supabase.co';
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'your-anon-key';

// Create Supabase client with React Native AsyncStorage
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

// Database table names
export const Tables = {
  USERS: 'users',
  PROPERTIES: 'properties',
  SAVED_PROPERTIES: 'saved_properties',
  CONTENT: 'content',
  CONCIERGE_REQUESTS: 'concierge_requests',
  AGENTS: 'agents',
  WHISPERS: 'whispers',
} as const;

// Storage bucket names
export const Buckets = {
  PROPERTY_IMAGES: 'property-images',
  CONTENT_IMAGES: 'content-images',
  AVATARS: 'avatars',
} as const;

export default supabase;
