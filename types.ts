
export enum ItemCategory {
  MODULE = 'Module',
  AMMO = 'Ammo',
  DRONE = 'Drone',
  RIG = 'Rig',
  FRIGATE = 'Frigate',
  DESTROYER = 'Destroyer',
  CRUISER = 'Cruiser',
  BATTLECRUISER = 'Battlecruiser',
  BATTLESHIP = 'Battleship',
  INDUSTRIAL = 'Industrial'
}

export interface Decryptor {
  name: string;
  probabilityMod: number;
  maxRunsMod: number;
  meMod: number;
  teMod: number;
}

export interface Blueprint {
  id: string;
  name: string;
  category: ItemCategory;
  baseProbability: number;
  datacore1: string;
  datacore2: string;
  interface: string;
  baseMaxRuns: number;
}

export interface InventionSkills {
  encryptionLevel: number;
  science1Level: number;
  science2Level: number;
}

export interface InventionResult {
  successProbability: number;
  resultingRuns: number;
  resultingME: number;
  resultingTE: number;
}
