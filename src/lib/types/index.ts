export interface Vehicle {
  id: string;
  name: string;
  brand: string;
  type: VehicleType;
  rating: number;
  reviewCount: number;
  location: string;
  dailyPrice: number;
  imageUrl: string;
  features: string[];
  transmission: "Automático" | "Manual";
  seats: number;
  luggage: number;
  available: boolean;
  year: number;
  color: string;
  mileage: "Ilimitado" | string;
  fuelPolicy: string;
  cancellationPolicy: string;
}

export type VehicleType =
  | "Económico"
  | "Compacto"
  | "Sedán"
  | "SUV"
  | "Camioneta"
  | "Lujo"
  | "Deportivo"
  | "Minivan";

export interface SearchParams {
  location: string;
  pickupDate: string;
  returnDate: string;
}

export interface SearchState {
  params: SearchParams | null;
  results: Vehicle[];
  selectedVehicle: Vehicle | null;
  loading: boolean;
  error: string | null;
}

export interface Reservation {
  vehicle: Vehicle;
  pickupDate: string;
  returnDate: string;
  totalDays: number;
  totalPrice: number;
  discountAmount: number;
  finalPrice: number;
}