import { SystemState } from './types';

export const INITIAL_MOCK_DATA: SystemState = {
  source: {
    pv: {
      voltage: { a: 220, b: 221, c: 219 },
      current: { a: 45, b: 44, c: 46 },
      frequency: 50.01,
      powerFactor: 0.98,
      activePower: 125.5,
      reactivePower: 5.2,
      apparentPower: 126.1,
      irradiance: 850,
      temperature: 42,
      dailyGeneration: 450.2,
    },
    grid: {
      voltage: { a: 10050, b: 10040, c: 10060 }, // 10kV
      current: { a: 12, b: 13, c: 12 },
      frequency: 50.00,
      powerFactor: 0.95,
      activePower: 350.2,
      reactivePower: 45.1,
      apparentPower: 355.0,
    },
  },
  load: {
    totalPower: 450.5,
    hvac: 180.2,
    lighting: 45.5,
    machines: 224.8,
    breakdown: [
      { name: '暖通空调 (HVAC)', value: 180.2 },
      { name: '照明 (Lighting)', value: 45.5 },
      { name: '生产设备 (Machines)', value: 224.8 },
      { name: 'IT/服务器 (IT)', value: 35.0 },
    ],
  },
  storage: {
    soc: 78,
    soh: 96,
    voltage: 750,
    current: -25, // Discharging
    power: -18.75,
    status: 'Discharging',
    temperature: 28,
  },
  carbon: {
    totalEmissions: 12.5, // tons
    intensity: 0.45,
    cleanEnergyRatio: 32,
  },
  alarms: [
    { id: 1, message: '2号逆变器通讯中断 (Inverter 2 Comm Loss)', severity: 'medium', time: '10:23 AM' },
    { id: 2, message: '主变压器温度过高 78°C (Main Transformer High Temp)', severity: 'high', time: '09:15 AM' },
  ]
};

// Helper to simulate data fluctuation
export const fluctuate = (value: number, percent: number = 0.02) => {
  const delta = value * percent * (Math.random() - 0.5);
  return Number((value + delta).toFixed(2));
};

export const COLORS = {
  pv: '#eab308', // yellow-500
  grid: '#3b82f6', // blue-500
  load: '#f97316', // orange-500
  storage: '#22c55e', // green-500
  danger: '#ef4444',
};