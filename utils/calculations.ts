
import { Blueprint, Decryptor, InventionSkills, InventionResult } from '../types';

/**
 * Calculates invention results based on the formula:
 * Probability = BaseProbability * (1 + 0.01 * EncryptionSkill + 0.02 * (Science1 + Science2)) * DecryptorMod
 * 
 * Resulting ME = -2 + DecryptorME
 * Resulting TE = -2 + DecryptorTE
 * Resulting Runs = floor(BaseRuns/10 * DecryptorRunsMod) + 1  (For Modules/Ships)
 */
export const calculateInvention = (
  blueprint: Blueprint,
  skills: InventionSkills,
  decryptor: Decryptor
): InventionResult => {
  const { baseProbability, baseMaxRuns } = blueprint;
  const { encryptionLevel, science1Level, science2Level } = skills;

  // Probability calculation
  const skillMod = 1 + (0.01 * encryptionLevel) + (0.02 * (science1Level + science2Level));
  const successProbability = Math.min(1, baseProbability * skillMod * decryptor.probabilityMod);

  // Resulting Stats
  const resultingME = -2 + decryptor.meMod;
  const resultingTE = -2 + decryptor.teMod;
  
  // T2 BPC runs calculation
  // Base T2 BPC runs are typically 1 for ships, 10 for modules (from a max run T1 copy)
  // Standard simplified formula for many items: 
  // MaxRuns = floor(Min(T1MaxRuns, T1RunsUsed)/10) + DecryptorModifier + 1
  // We'll assume a standard max-run T1 BPC for simplicity.
  const resultingRuns = Math.max(1, decryptor.maxRunsMod + (baseMaxRuns / 10));

  return {
    successProbability,
    resultingRuns,
    resultingME,
    resultingTE
  };
};
