// User Types
export type AccessLevel = 'guest' | 'registered' | 'inner_circle';

export interface UserPreferences {
  locations: string[];
  budget_range: string;
  property_types: string[];
  intent: string;
}

export interface NotificationSettings {
  all_notifications: boolean;
  property_alerts: 'immediate' | 'daily' | 'weekly';
  journal_updates: boolean;
  push_enabled: boolean;
}

export interface User {
  id: string;
  created_at: string;
  email: string;
  name: string;
  mobile?: string;
  avatar_url?: string;
  access_level: AccessLevel;
  preferences: UserPreferences;
  notification_settings: NotificationSettings;
}

// Property Types
export type PropertyStatus = 'live' | 'quietly_available' | 'coming_soon' | 'sold' | 'off_market';

export interface PropertyImage {
  url: string;
  alt_text: string;
  order: number;
}

export interface PropertyDetails {
  bedrooms?: number;
  land_size?: string;
  year_built?: number;
  architect?: string;
  features?: string[];
}

export interface PropertyLocation {
  beach_distance?: string;
  village_distance?: string;
  melbourne_distance?: string;
  latitude?: number;
  longitude?: number;
}

export interface Agent {
  id: string;
  name: string;
  title: string;
  photo_url?: string;
  mobile?: string;
  email?: string;
  bio?: string;
}

export interface Property {
  id: string;
  created_at: string;
  status: PropertyStatus;
  title: string;
  slug: string;
  location: string;
  address?: string;
  architectural_style: string;
  narrative: string;
  details: PropertyDetails;
  location_context?: PropertyLocation;
  price_display: string;
  images: PropertyImage[];
  featured: boolean;
  published_at: string;
  agent_id: string;
  agent?: Agent;
}

// Saved Properties
export interface SavedProperty {
  user_id: string;
  property_id: string;
  saved_at: string;
  notes?: string;
  property?: Property;
}

// Content Types
export type ContentType = 'journal' | 'place' | 'people' | 'provenance';

export interface PlaceMetadata {
  category: 'coffee' | 'dinner' | 'walk' | 'wine' | 'beach' | 'experience';
  address?: string;
  hours?: string;
  booking_url?: string;
  latitude?: number;
  longitude?: number;
}

export interface PeopleMetadata {
  title: string;
  quick_questions: Array<{
    question: string;
    answer: string;
  }>;
  agent_id?: string;
}

export interface Content {
  id: string;
  type: ContentType;
  title: string;
  slug: string;
  content: string;
  featured_image: string;
  author_id?: string;
  author?: Agent;
  published_at: string;
  metadata?: PlaceMetadata | PeopleMetadata | Record<string, unknown>;
}

// Concierge Types
export type ConciergeRequestType = 'thinking_selling' | 'appraisal' | 'looking_future' | 'advice';
export type ConciergeRequestStatus = 'new' | 'contacted' | 'in_progress' | 'completed';

export interface ConciergeRequest {
  id: string;
  user_id: string;
  type: ConciergeRequestType;
  details: Record<string, unknown>;
  status: ConciergeRequestStatus;
  assigned_agent_id?: string;
  assigned_agent?: Agent;
  created_at: string;
  updated_at?: string;
}

// Whispers (Market Intelligence)
export interface Whisper {
  id: string;
  content: string;
  published_at: string;
}

// Navigation Types
export type RootStackParamList = {
  Main: undefined;
  PropertyStory: { propertyId: string; slug: string };
  Registration: { returnTo?: string };
  ContentDetail: { contentId: string; type: ContentType };
  ConciergeFlow: { type: ConciergeRequestType };
  AgentProfile: { agentId: string };
  Settings: undefined;
  Notifications: undefined;
  SavedProperties: undefined;
  Search: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Private: undefined;
  Local: undefined;
  Profile: undefined;
  More: undefined;
};

// API Response Types
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  has_more: boolean;
}

export interface ApiError {
  message: string;
  code?: string;
  details?: Record<string, unknown>;
}
