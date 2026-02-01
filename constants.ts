
import { Blueprint, Decryptor, ItemCategory } from './types';

export const BLUEPRINTS: Blueprint[] = [
  // --- FRIGATES (T2: Interceptors, Assault, CovOps, Bombers) ---
  { id: 'f-1', name: 'Taranis', category: ItemCategory.FRIGATE, baseProbability: 0.30, datacore1: 'Electronic Engineering', datacore2: 'Gallentean Physics', interface: 'Gallentean Encryption Methods', baseMaxRuns: 10 },
  { id: 'f-2', name: 'Malediction', category: ItemCategory.FRIGATE, baseProbability: 0.30, datacore1: 'Electronic Engineering', datacore2: 'Amarr Physics', interface: 'Amarr Encryption Methods', baseMaxRuns: 10 },
  { id: 'f-3', name: 'Stiletto', category: ItemCategory.FRIGATE, baseProbability: 0.30, datacore1: 'Electronic Engineering', datacore2: 'Minmatar Physics', interface: 'Minmatar Encryption Methods', baseMaxRuns: 10 },
  { id: 'f-4', name: 'Crow', category: ItemCategory.FRIGATE, baseProbability: 0.30, datacore1: 'Electronic Engineering', datacore2: 'Caldari Physics', interface: 'Caldari Encryption Methods', baseMaxRuns: 10 },
  { id: 'f-5', name: 'Ishkur', category: ItemCategory.FRIGATE, baseProbability: 0.30, datacore1: 'Mechanical Engineering', datacore2: 'Gallentean Physics', interface: 'Gallentean Encryption Methods', baseMaxRuns: 10 },
  { id: 'f-6', name: 'Hawk', category: ItemCategory.FRIGATE, baseProbability: 0.30, datacore1: 'Mechanical Engineering', datacore2: 'Caldari Physics', interface: 'Caldari Encryption Methods', baseMaxRuns: 10 },
  { id: 'f-7', name: 'Nemesis', category: ItemCategory.FRIGATE, baseProbability: 0.30, datacore1: 'Rocket Science', datacore2: 'Gallentean Physics', interface: 'Gallentean Encryption Methods', baseMaxRuns: 10 },
  { id: 'f-8', name: 'Purifier', category: ItemCategory.FRIGATE, baseProbability: 0.30, datacore1: 'Rocket Science', datacore2: 'Amarr Physics', interface: 'Amarr Encryption Methods', baseMaxRuns: 10 },
  { id: 'f-9', name: 'Manticore', category: ItemCategory.FRIGATE, baseProbability: 0.30, datacore1: 'Rocket Science', datacore2: 'Caldari Physics', interface: 'Caldari Encryption Methods', baseMaxRuns: 10 },
  { id: 'f-10', name: 'Hound', category: ItemCategory.FRIGATE, baseProbability: 0.30, datacore1: 'Rocket Science', datacore2: 'Minmatar Physics', interface: 'Minmatar Encryption Methods', baseMaxRuns: 10 },
  { id: 'f-11', name: 'Anathema', category: ItemCategory.FRIGATE, baseProbability: 0.30, datacore1: 'Electronic Engineering', datacore2: 'Amarr Physics', interface: 'Amarr Encryption Methods', baseMaxRuns: 10 },
  { id: 'f-12', name: 'Buzzard', category: ItemCategory.FRIGATE, baseProbability: 0.30, datacore1: 'Electronic Engineering', datacore2: 'Caldari Physics', interface: 'Caldari Encryption Methods', baseMaxRuns: 10 },

  // --- DESTROYERS (T2: Interdictors, Command Destroyers) ---
  { id: 'd-1', name: 'Sabre', category: ItemCategory.DESTROYER, baseProbability: 0.30, datacore1: 'Mechanical Engineering', datacore2: 'Minmatar Physics', interface: 'Minmatar Encryption Methods', baseMaxRuns: 10 },
  { id: 'd-2', name: 'Eris', category: ItemCategory.DESTROYER, baseProbability: 0.30, datacore1: 'Mechanical Engineering', datacore2: 'Gallentean Physics', interface: 'Gallentean Encryption Methods', baseMaxRuns: 10 },
  { id: 'd-3', name: 'Flycatcher', category: ItemCategory.DESTROYER, baseProbability: 0.30, datacore1: 'Mechanical Engineering', datacore2: 'Caldari Physics', interface: 'Caldari Encryption Methods', baseMaxRuns: 10 },
  { id: 'd-4', name: 'Heretic', category: ItemCategory.DESTROYER, baseProbability: 0.30, datacore1: 'Mechanical Engineering', datacore2: 'Amarr Physics', interface: 'Amarr Encryption Methods', baseMaxRuns: 10 },
  { id: 'd-5', name: 'Bifrost', category: ItemCategory.DESTROYER, baseProbability: 0.30, datacore1: 'Electronic Engineering', datacore2: 'Minmatar Physics', interface: 'Minmatar Encryption Methods', baseMaxRuns: 10 },
  { id: 'd-6', name: 'Magus', category: ItemCategory.DESTROYER, baseProbability: 0.30, datacore1: 'Electronic Engineering', datacore2: 'Gallentean Physics', interface: 'Gallentean Encryption Methods', baseMaxRuns: 10 },

  // --- CRUISERS (T2: HAC, HIC, Logistics, Recon) ---
  { id: 'c-1', name: 'Ishtar', category: ItemCategory.CRUISER, baseProbability: 0.25, datacore1: 'Electronic Engineering', datacore2: 'Gallentean Physics', interface: 'Gallentean Encryption Methods', baseMaxRuns: 10 },
  { id: 'c-2', name: 'Cerberus', category: ItemCategory.CRUISER, baseProbability: 0.25, datacore1: 'Electronic Engineering', datacore2: 'Caldari Physics', interface: 'Caldari Encryption Methods', baseMaxRuns: 10 },
  { id: 'c-3', name: 'Vagabond', category: ItemCategory.CRUISER, baseProbability: 0.25, datacore1: 'Electronic Engineering', datacore2: 'Minmatar Physics', interface: 'Minmatar Encryption Methods', baseMaxRuns: 10 },
  { id: 'c-4', name: 'Zealot', category: ItemCategory.CRUISER, baseProbability: 0.25, datacore1: 'Electronic Engineering', datacore2: 'Amarr Physics', interface: 'Amarr Encryption Methods', baseMaxRuns: 10 },
  { id: 'c-5', name: 'Phobos', category: ItemCategory.CRUISER, baseProbability: 0.25, datacore1: 'Mechanical Engineering', datacore2: 'Gallentean Physics', interface: 'Gallentean Encryption Methods', baseMaxRuns: 10 },
  { id: 'c-6', name: 'Broadsword', category: ItemCategory.CRUISER, baseProbability: 0.25, datacore1: 'Mechanical Engineering', datacore2: 'Minmatar Physics', interface: 'Minmatar Encryption Methods', baseMaxRuns: 10 },
  { id: 'c-7', name: 'Onyx', category: ItemCategory.CRUISER, baseProbability: 0.25, datacore1: 'Mechanical Engineering', datacore2: 'Caldari Physics', interface: 'Caldari Encryption Methods', baseMaxRuns: 10 },
  { id: 'c-8', name: 'Devoter', category: ItemCategory.CRUISER, baseProbability: 0.25, datacore1: 'Mechanical Engineering', datacore2: 'Amarr Physics', interface: 'Amarr Encryption Methods', baseMaxRuns: 10 },
  { id: 'c-9', name: 'Oneiros', category: ItemCategory.CRUISER, baseProbability: 0.25, datacore1: 'Electronic Engineering', datacore2: 'Gallentean Physics', interface: 'Gallentean Encryption Methods', baseMaxRuns: 10 },
  { id: 'c-10', name: 'Scimitar', category: ItemCategory.CRUISER, baseProbability: 0.25, datacore1: 'Electronic Engineering', datacore2: 'Minmatar Physics', interface: 'Minmatar Encryption Methods', baseMaxRuns: 10 },
  { id: 'c-11', name: 'Guardian', category: ItemCategory.CRUISER, baseProbability: 0.25, datacore1: 'Electronic Engineering', datacore2: 'Amarr Physics', interface: 'Amarr Encryption Methods', baseMaxRuns: 10 },
  { id: 'c-12', name: 'Basilisk', category: ItemCategory.CRUISER, baseProbability: 0.25, datacore1: 'Electronic Engineering', datacore2: 'Caldari Physics', interface: 'Caldari Encryption Methods', baseMaxRuns: 10 },
  { id: 'c-13', name: 'Falcon', category: ItemCategory.CRUISER, baseProbability: 0.25, datacore1: 'Electronic Engineering', datacore2: 'Caldari Physics', interface: 'Caldari Encryption Methods', baseMaxRuns: 10 },
  { id: 'c-14', name: 'Arazu', category: ItemCategory.CRUISER, baseProbability: 0.25, datacore1: 'Electronic Engineering', datacore2: 'Gallentean Physics', interface: 'Gallentean Encryption Methods', baseMaxRuns: 10 },
  { id: 'c-15', name: 'Rapier', category: ItemCategory.CRUISER, baseProbability: 0.25, datacore1: 'Electronic Engineering', datacore2: 'Minmatar Physics', interface: 'Minmatar Encryption Methods', baseMaxRuns: 10 },
  { id: 'c-16', name: 'Pilgrim', category: ItemCategory.CRUISER, baseProbability: 0.25, datacore1: 'Electronic Engineering', datacore2: 'Amarr Physics', interface: 'Amarr Encryption Methods', baseMaxRuns: 10 },

  // --- BATTLECRUISERS (T2: Command Ships) ---
  { id: 'bc-1', name: 'Astarte', category: ItemCategory.BATTLECRUISER, baseProbability: 0.20, datacore1: 'Mechanical Engineering', datacore2: 'Gallentean Physics', interface: 'Gallentean Encryption Methods', baseMaxRuns: 10 },
  { id: 'bc-2', name: 'Eos', category: ItemCategory.BATTLECRUISER, baseProbability: 0.20, datacore1: 'Mechanical Engineering', datacore2: 'Gallentean Physics', interface: 'Gallentean Encryption Methods', baseMaxRuns: 10 },
  { id: 'bc-3', name: 'Sleipnir', category: ItemCategory.BATTLECRUISER, baseProbability: 0.20, datacore1: 'Mechanical Engineering', datacore2: 'Minmatar Physics', interface: 'Minmatar Encryption Methods', baseMaxRuns: 10 },
  { id: 'bc-4', name: 'Vulture', category: ItemCategory.BATTLECRUISER, baseProbability: 0.20, datacore1: 'Mechanical Engineering', datacore2: 'Caldari Physics', interface: 'Caldari Encryption Methods', baseMaxRuns: 10 },
  { id: 'bc-5', name: 'Absolution', category: ItemCategory.BATTLECRUISER, baseProbability: 0.20, datacore1: 'Mechanical Engineering', datacore2: 'Amarr Physics', interface: 'Amarr Encryption Methods', baseMaxRuns: 10 },

  // --- BATTLESHIPS (T2: Marauders, Black Ops) ---
  { id: 'b-1', name: 'Kronos', category: ItemCategory.BATTLESHIP, baseProbability: 0.20, datacore1: 'Electronic Engineering', datacore2: 'Gallentean Physics', interface: 'Gallentean Encryption Methods', baseMaxRuns: 10 },
  { id: 'b-2', name: 'Golem', category: ItemCategory.BATTLESHIP, baseProbability: 0.20, datacore1: 'Electronic Engineering', datacore2: 'Caldari Physics', interface: 'Caldari Encryption Methods', baseMaxRuns: 10 },
  { id: 'b-3', name: 'Paladin', category: ItemCategory.BATTLESHIP, baseProbability: 0.20, datacore1: 'Electronic Engineering', datacore2: 'Amarr Physics', interface: 'Amarr Encryption Methods', baseMaxRuns: 10 },
  { id: 'b-4', name: 'Vargur', category: ItemCategory.BATTLESHIP, baseProbability: 0.20, datacore1: 'Electronic Engineering', datacore2: 'Minmatar Physics', interface: 'Minmatar Encryption Methods', baseMaxRuns: 10 },
  { id: 'b-5', name: 'Sin', category: ItemCategory.BATTLESHIP, baseProbability: 0.20, datacore1: 'Electronic Engineering', datacore2: 'Gallentean Physics', interface: 'Gallentean Encryption Methods', baseMaxRuns: 10 },
  { id: 'b-6', name: 'Widow', category: ItemCategory.BATTLESHIP, baseProbability: 0.20, datacore1: 'Electronic Engineering', datacore2: 'Caldari Physics', interface: 'Caldari Encryption Methods', baseMaxRuns: 10 },
  { id: 'b-7', name: 'Redeemer', category: ItemCategory.BATTLESHIP, baseProbability: 0.20, datacore1: 'Electronic Engineering', datacore2: 'Amarr Physics', interface: 'Amarr Encryption Methods', baseMaxRuns: 10 },
  { id: 'b-8', name: 'Panther', category: ItemCategory.BATTLESHIP, baseProbability: 0.20, datacore1: 'Electronic Engineering', datacore2: 'Minmatar Physics', interface: 'Minmatar Encryption Methods', baseMaxRuns: 10 },

  // --- INDUSTRIAL (T2: Blockade Runners, DST) ---
  { id: 'i-1', name: 'Viator', category: ItemCategory.INDUSTRIAL, baseProbability: 0.30, datacore1: 'Mechanical Engineering', datacore2: 'Gallentean Physics', interface: 'Gallentean Encryption Methods', baseMaxRuns: 10 },
  { id: 'i-2', name: 'Occator', category: ItemCategory.INDUSTRIAL, baseProbability: 0.30, datacore1: 'Mechanical Engineering', datacore2: 'Gallentean Physics', interface: 'Gallentean Encryption Methods', baseMaxRuns: 10 },
  { id: 'i-3', name: 'Prowler', category: ItemCategory.INDUSTRIAL, baseProbability: 0.30, datacore1: 'Mechanical Engineering', datacore2: 'Minmatar Physics', interface: 'Minmatar Encryption Methods', baseMaxRuns: 10 },
  { id: 'i-4', name: 'Crane', category: ItemCategory.INDUSTRIAL, baseProbability: 0.30, datacore1: 'Mechanical Engineering', datacore2: 'Caldari Physics', interface: 'Caldari Encryption Methods', baseMaxRuns: 10 },

  // --- POPULAR MODULES ---
  { id: 'm-1', name: 'Warp Scrambler II', category: ItemCategory.MODULE, baseProbability: 0.40, datacore1: 'Electronic Engineering', datacore2: 'Quantum Physics', interface: 'Caldari Encryption Methods', baseMaxRuns: 10 },
  { id: 'm-2', name: 'Damage Control II', category: ItemCategory.MODULE, baseProbability: 0.40, datacore1: 'High-Energy Physics', datacore2: 'Mechanical Engineering', interface: 'Gallentean Encryption Methods', baseMaxRuns: 10 },
  { id: 'm-3', name: '10MN Monopropellant Afterburner II', category: ItemCategory.MODULE, baseProbability: 0.40, datacore1: 'Rocket Science', datacore2: 'Mechanical Engineering', interface: 'Caldari Encryption Methods', baseMaxRuns: 10 },
  { id: 'm-4', name: 'Gyrostabilizer II', category: ItemCategory.MODULE, baseProbability: 0.40, datacore1: 'Mechanical Engineering', datacore2: 'Minmatar Physics', interface: 'Minmatar Encryption Methods', baseMaxRuns: 10 },
  { id: 'm-5', name: 'Multispectrum Shield Hardener II', category: ItemCategory.MODULE, baseProbability: 0.40, datacore1: 'High-Energy Physics', datacore2: 'Caldari Physics', interface: 'Caldari Encryption Methods', baseMaxRuns: 10 },
  { id: 'm-6', name: 'Large Armor Repairer II', category: ItemCategory.MODULE, baseProbability: 0.40, datacore1: 'Mechanical Engineering', datacore2: 'Amarr Physics', interface: 'Amarr Encryption Methods', baseMaxRuns: 10 },
  { id: 'm-7', name: 'Large Shield Extender II', category: ItemCategory.MODULE, baseProbability: 0.40, datacore1: 'High-Energy Physics', datacore2: 'Caldari Physics', interface: 'Caldari Encryption Methods', baseMaxRuns: 10 },
  { id: 'm-8', name: 'Magnetic Field Stabilizer II', category: ItemCategory.MODULE, baseProbability: 0.40, datacore1: 'Mechanical Engineering', datacore2: 'Gallentean Physics', interface: 'Gallentean Encryption Methods', baseMaxRuns: 10 },
  { id: 'm-9', name: 'Ballistic Control System II', category: ItemCategory.MODULE, baseProbability: 0.40, datacore1: 'Rocket Science', datacore2: 'Caldari Physics', interface: 'Caldari Encryption Methods', baseMaxRuns: 10 },

  // --- AMMO ---
  { id: 'a-1', name: 'Scourge Fury Heavy Missile', category: ItemCategory.AMMO, baseProbability: 0.40, datacore1: 'Rocket Science', datacore2: 'Caldari Physics', interface: 'Caldari Encryption Methods', baseMaxRuns: 10 },
  { id: 'a-2', name: 'Null L', category: ItemCategory.AMMO, baseProbability: 0.40, datacore1: 'Plasma Physics', datacore2: 'Gallentean Physics', interface: 'Gallentean Encryption Methods', baseMaxRuns: 10 },
  { id: 'a-3', name: 'Scorch L', category: ItemCategory.AMMO, baseProbability: 0.40, datacore1: 'Laser Physics', datacore2: 'Amarr Physics', interface: 'Amarr Encryption Methods', baseMaxRuns: 10 },
  { id: 'a-4', name: 'Hail L', category: ItemCategory.AMMO, baseProbability: 0.40, datacore1: 'Nuclear Physics', datacore2: 'Minmatar Physics', interface: 'Minmatar Encryption Methods', baseMaxRuns: 10 },
  { id: 'a-5', name: 'Void L', category: ItemCategory.AMMO, baseProbability: 0.40, datacore1: 'Plasma Physics', datacore2: 'Gallentean Physics', interface: 'Gallentean Encryption Methods', baseMaxRuns: 10 },
  { id: 'a-6', name: 'Quake L', category: ItemCategory.AMMO, baseProbability: 0.40, datacore1: 'Nuclear Physics', datacore2: 'Minmatar Physics', interface: 'Minmatar Encryption Methods', baseMaxRuns: 10 },

  // --- DRONES ---
  { id: 'dr-1', name: 'Hobgoblin II', category: ItemCategory.DRONE, baseProbability: 0.40, datacore1: 'Electronic Engineering', datacore2: 'Gallentean Physics', interface: 'Gallentean Encryption Methods', baseMaxRuns: 10 },
  { id: 'dr-2', name: 'Hammerhead II', category: ItemCategory.DRONE, baseProbability: 0.40, datacore1: 'Electronic Engineering', datacore2: 'Gallentean Physics', interface: 'Gallentean Encryption Methods', baseMaxRuns: 10 },
  { id: 'dr-3', name: 'Ogre II', category: ItemCategory.DRONE, baseProbability: 0.40, datacore1: 'Electronic Engineering', datacore2: 'Gallentean Physics', interface: 'Gallentean Encryption Methods', baseMaxRuns: 10 },
  { id: 'dr-4', name: 'Warrior II', category: ItemCategory.DRONE, baseProbability: 0.40, datacore1: 'Electronic Engineering', datacore2: 'Minmatar Physics', interface: 'Minmatar Encryption Methods', baseMaxRuns: 10 },

  // --- RIGS ---
  { id: 'r-1', name: 'Large Hybrid Burst Aerator II', category: ItemCategory.RIG, baseProbability: 0.40, datacore1: 'Electronic Engineering', datacore2: 'Plasma Physics', interface: 'Gallentean Encryption Methods', baseMaxRuns: 10 },
  { id: 'r-2', name: 'Medium Capacitor Control Circuit II', category: ItemCategory.RIG, baseProbability: 0.40, datacore1: 'Electronic Engineering', datacore2: 'High-Energy Physics', interface: 'Caldari Encryption Methods', baseMaxRuns: 10 },
  { id: 'r-3', name: 'Small Low Friction Nozzle Joints II', category: ItemCategory.RIG, baseProbability: 0.40, datacore1: 'Mechanical Engineering', datacore2: 'Minmatar Physics', interface: 'Minmatar Encryption Methods', baseMaxRuns: 10 }
];

export const DECRYPTORS: Decryptor[] = [
  { name: 'None', probabilityMod: 1.0, maxRunsMod: 0, meMod: 0, teMod: 0 },
  { name: 'Accelerated Ventures', probabilityMod: 1.2, maxRunsMod: 1, meMod: 2, teMod: 4 },
  { name: 'Attainment', probabilityMod: 1.8, maxRunsMod: 4, meMod: -1, teMod: 2 },
  { name: 'Augmentation', probabilityMod: 0.6, maxRunsMod: 9, meMod: -2, teMod: 2 },
  { name: 'Parity', probabilityMod: 1.5, maxRunsMod: 3, meMod: 1, teMod: -2 },
  { name: 'Process', probabilityMod: 1.1, maxRunsMod: 0, meMod: 3, teMod: 8 },
  { name: 'Symmetry', probabilityMod: 1.0, maxRunsMod: 2, meMod: 1, teMod: 8 }
];
