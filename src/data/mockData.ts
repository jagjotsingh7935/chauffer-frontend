import sedanImg from "@/assets/sedan.jpg";
import suvImg from "@/assets/suv.jpg";
import vanImg from "@/assets/van.jpg";

export interface Route {
  id: number;
  from: string;
  to: string;
  carType: string;
  price: number;
  days: string[];
}

export interface Enquiry {
  id: number;
  name: string;
  email: string;
  route: string;
  date: string;
  status: "pending" | "accepted" | "rejected";
}

export interface Car {
  category: string;
  id: number;
  name: string;
  type: string;
  seats: number;
  image: string;
  features: string[];
}

export const routes: Route[] = [
  { id: 1, from: "Delhi", to: "Chandigarh", carType: "Sedan", price: 2500, days: ["Mon", "Wed", "Fri"] },
  { id: 2, from: "Mumbai", to: "Pune", carType: "SUV", price: 3500, days: ["Tue", "Thu", "Sat"] },
  { id: 3, from: "Bangalore", to: "Mysore", carType: "Sedan", price: 2000, days: ["Mon", "Tue", "Wed", "Thu", "Fri"] },
  { id: 4, from: "Chennai", to: "Pondicherry", carType: "Van", price: 4000, days: ["Sat", "Sun"] },
  { id: 5, from: "Jaipur", to: "Udaipur", carType: "SUV", price: 5000, days: ["Mon", "Wed", "Fri", "Sun"] },
  { id: 6, from: "Hyderabad", to: "Warangal", carType: "Sedan", price: 1800, days: ["Tue", "Thu", "Sat"] },
];

export const cars: Car[] = [
  { id: 1, name: "Executive Sedan", type: "Sedan", seats: 4, image: sedanImg, features: ["Leather Seats", "WiFi", "Water Bottles", "USB Charging"] },
  { id: 2, name: "Premium SUV", type: "SUV", seats: 6, image: suvImg, features: ["Spacious Interior", "WiFi", "Climate Control", "Entertainment System"] },
  { id: 3, name: "Luxury Van", type: "Van", seats: 8, image: vanImg, features: ["Group Travel", "WiFi", "Reclining Seats", "Luggage Space"] },
];

export const enquiries: Enquiry[] = [
  { id: 1, name: "Raj Sharma", email: "raj@email.com", route: "Delhi → Chandigarh", date: "2026-04-20", status: "pending" },
  { id: 2, name: "Priya Patel", email: "priya@email.com", route: "Mumbai → Pune", date: "2026-04-22", status: "accepted" },
  { id: 3, name: "Arjun Singh", email: "arjun@email.com", route: "Bangalore → Mysore", date: "2026-04-25", status: "pending" },
  { id: 4, name: "Meera Reddy", email: "meera@email.com", route: "Jaipur → Udaipur", date: "2026-04-28", status: "rejected" },
];

export const services = [
  { title: "Airport Transfers", description: "Seamless pickups and drop-offs at all major airports.", icon: "Plane" },
  { title: "VIP Rides", description: "Premium chauffeur service for executives and VIPs.", icon: "Crown" },
  { title: "City Tours", description: "Explore the city in style with our guided luxury tours.", icon: "MapPin" },
  { title: "Corporate Travel", description: "Reliable transportation solutions for businesses.", icon: "Briefcase" },
];

export const testimonials = [
  { name: "Ananya Gupta", text: "Absolutely premium experience. The car was immaculate and the driver was very professional.", rating: 5 },
  { name: "Vikram Mehta", text: "Best chauffeur service I've used. Punctual, comfortable, and luxurious.", rating: 5 },
  { name: "Sonia Kapoor", text: "Booked for a corporate event. Everyone was impressed with the service quality.", rating: 4 },
];
