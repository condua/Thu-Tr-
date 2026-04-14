export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  address: string;
  type: 'room' | 'house' | 'apartment';
  images: string[];
  amenities: string[];
  landlordId: string;
  createdAt: number;
  area: number; // in m2
  contactPhone: string;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  role: 'tenant' | 'landlord' | 'admin';
  phoneNumber?: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  receiverId: string;
  listingId: string;
  text: string;
  timestamp: number;
}
