export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  basePrice: string;
  features: string[];
  durationEstimate: string;
  iconName: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'garnitury' | 'suknie' | 'okrycia' | 'premium-casual';
  categoryLabel: string;
  fabric: string;
  workHours: number;
  description: string;
  image: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  text: string;
  recommendedService: string;
  rating: number;
  date: string;
}

export interface ProcessStep {
  stepNumber: number;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  details: string[];
}

export interface BookingForm {
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
  monogramInput?: string;
  fabricPreference?: string;
}

export interface DashboardAppointment {
  id: string;
  name: string;
  email: string;
  phone: string;
  serviceType: 'bespoke' | 'upcycling' | 'business' | 'konsultacja' | string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
  status: 'Pending' | 'Confirmed' | 'Canceled' | string;
  createdAt: string;
}

export interface DashboardOrder {
  id: string;
  clientName: string;
  email: string;
  phone: string;
  garmentType: string;
  fabric: string;
  price: number;
  status: 'Pomiar' | 'Konstrukcja' | 'Przymiarka' | 'Wykończenie' | 'Gotowy' | string;
  estimatedCompletion: string;
  createdAt: string;
}

export interface DashboardMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
  isRead: boolean;
}

