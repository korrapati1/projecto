
export interface DailyLogEntry {
    id: number;
    date: string;
    flockId: string;
    eggsCollected: number;
    mortality: number;
    feedConsumed: number; // in kg
    waterConsumed: number; // in liters
    notes?: string;
}

export interface Flock {
    id: string;
    name: string;
    breed: string;
    birdCount: number;
    acquisitionDate: string;
    ageAtAcquisition: number; // in weeks
}

export interface InventoryItem {
    id: string;
    name: string;
    category: 'Feed' | 'Medicine' | 'Supplements' | 'Other';
    quantity: number;
    unit: 'kg' | 'liters' | 'units';
    lastUpdated: string;
    lowStockThreshold?: number; // Optional threshold for alerts
}

export interface HealthLog {
    id: number;
    date: string;
    flockId: string;
    eventType: 'Vaccination' | 'Disease' | 'Treatment';
    details: string;
}

export interface PlannerTask {
  id: string;
  task: string;
  details: string;
}

export interface PlannerScheduleItem {
  id: string;
  dayOrWeek: string;
  task: string;
  feed: string;
  vaccinesOrSupplements: string;
}

export interface PlannerFeedIngredient {
  id:string;
  name: string;
  percentage: string;
}

export interface PlannerFeedFormula {
  id: string;
  title: string;
  ingredients: PlannerFeedIngredient[];
  notes: string;
}

export interface PlannerPhase {
  id: string;
  title: string;
  description: string;
  tasks?: PlannerTask[];
  schedule?: PlannerScheduleItem[];
  feedFormula?: PlannerFeedFormula;
}

export type PlannerData = PlannerPhase[];

// Add this interface to explicitly type Dashboard props
export interface DashboardProps {
    dailyLogs: DailyLogEntry[];
    flocks: Flock[];
    isDarkMode: boolean;
    plannerData: PlannerData;
}
