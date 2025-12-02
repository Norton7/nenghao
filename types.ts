export enum EnergySourceType {
  Grid = 'GRID',
  PV = 'PV',
  Storage = 'STORAGE',
  Diesel = 'DIESEL'
}

export interface ElectricalParams {
  voltage: { a: number; b: number; c: number }; // Volts
  current: { a: number; b: number; c: number }; // Amps
  frequency: number; // Hz
  powerFactor: number;
  activePower: number; // kW
  reactivePower: number; // kVar
  apparentPower: number; // kVA
}

export interface PVParams extends ElectricalParams {
  irradiance: number; // W/m2
  temperature: number; // Celsius
  dailyGeneration: number; // kWh
}

export interface StorageParams {
  soc: number; // %
  soh: number; // %
  voltage: number; // V
  current: number; // A
  power: number; // kW (+ Charge, - Discharge)
  status: 'Charging' | 'Discharging' | 'Standby';
  temperature: number;
}

export interface LoadParams {
  totalPower: number; // kW
  hvac: number;
  lighting: number;
  machines: number;
  breakdown: { name: string; value: number }[];
}

export interface CarbonKPI {
  totalEmissions: number; // tCO2
  intensity: number; // kgCO2/kWh
  cleanEnergyRatio: number; // %
}

// Mock Data Interfaces
export interface SystemState {
  source: {
    pv: PVParams;
    grid: ElectricalParams;
  };
  load: LoadParams;
  storage: StorageParams;
  carbon: CarbonKPI;
  alarms: { id: number; message: string; severity: 'high' | 'medium' | 'low'; time: string }[];
}