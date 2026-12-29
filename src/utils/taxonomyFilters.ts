import { Dinosaur, GeologicalPeriod, Continent } from '../types';

export interface DinosaurFilterState {
  searchQuery: string;
  period: string;
  diet: string;
  classification: string;
  continent: string;
  size: string;
  category: string;
  sortBy: 'name' | 'length-desc' | 'length-asc' | 'mass-desc' | 'year-desc';
}

export const DEFAULT_FILTER_STATE: DinosaurFilterState = {
  searchQuery: '',
  period: 'ALL',
  diet: 'ALL',
  classification: 'ALL',
  continent: 'ALL',
  size: 'ALL',
  category: 'ALL',
  sortBy: 'name',
};

/**
 * Pure taxonomic category matcher that ensures overlapping ecological and
 * temporal pathways (e.g., Carnivores AND Early dinosaurs / Late dinosaurs)
 * never drop valid taxa due to a single mutually exclusive tag.
 */
export function matchesCategory(dino: Dinosaur, category: string): boolean {
  if (!category || category === 'ALL') return true;

  switch (category) {
    case 'Carnivores':
      return dino.diet === 'Carnivore' || dino.diet === 'Piscivore';
    case 'Herbivores':
      return dino.diet === 'Herbivore';
    case 'Omnivores':
      return dino.diet === 'Omnivore';
    case 'Flying reptiles':
      return (
        dino.majorGroup === 'Pterosauria' ||
        dino.categoryTag === 'Flying reptiles' ||
        dino.classification.suborder?.toLowerCase().includes('avialae') === true ||
        dino.id === 'archaeopteryx' ||
        dino.id === 'microraptor'
      );
    case 'Marine reptiles':
      return (
        dino.majorGroup === 'Mosasauroidea' ||
        dino.categoryTag === 'Marine reptiles'
      );
    case 'Early dinosaurs':
      return (
        dino.period === 'Triassic' ||
        dino.epoch.toLowerCase().includes('early jurassic')
      );
    case 'Late dinosaurs':
      return (
        dino.period === 'Cretaceous' &&
        (dino.epoch.toLowerCase().includes('maastrichtian') ||
          dino.epoch.toLowerCase().includes('campanian') ||
          dino.age.includes('66') ||
          dino.age.includes('68') ||
          dino.age.includes('70'))
      );
    case 'Newly discovered species':
      return dino.discoveryYear >= 1990;
    default:
      return dino.categoryTag === category;
  }
}

/**
 * Computes live, accurate counts for each taxonomic pathway card.
 */
export function getCategoryCounts(dinosaurs: Dinosaur[]): Record<string, number> {
  const keys = [
    'Carnivores',
    'Herbivores',
    'Omnivores',
    'Flying reptiles',
    'Marine reptiles',
    'Early dinosaurs',
    'Late dinosaurs',
    'Newly discovered species',
  ];

  const counts: Record<string, number> = {};
  for (const key of keys) {
    counts[key] = dinosaurs.filter((d) => matchesCategory(d, key)).length;
  }
  return counts;
}

/**
 * Filters and sorts dinosaurs deterministically based on UI filter state.
 */
export function filterDinosaurs(
  dinosaurs: Dinosaur[],
  filters: DinosaurFilterState
): Dinosaur[] {
  const query = filters.searchQuery.trim().toLowerCase();

  return dinosaurs
    .filter((dino) => {
      if (query) {
        const matchName = dino.name.toLowerCase().includes(query);
        const matchCommon = dino.commonName.toLowerCase().includes(query);
        const matchLoc = dino.locations.some((l) => l.toLowerCase().includes(query));
        const matchForm = dino.formations.some((f) => f.toLowerCase().includes(query));
        const matchFamily = dino.classification.family.toLowerCase().includes(query);
        const matchDiet = dino.diet.toLowerCase().includes(query);
        if (!matchName && !matchCommon && !matchLoc && !matchForm && !matchFamily && !matchDiet) {
          return false;
        }
      }

      if (filters.period !== 'ALL' && dino.period !== (filters.period as GeologicalPeriod)) {
        return false;
      }

      if (filters.diet !== 'ALL' && dino.diet !== filters.diet) {
        return false;
      }

      if (filters.classification !== 'ALL' && dino.majorGroup !== filters.classification) {
        return false;
      }

      if (
        filters.continent !== 'ALL' &&
        !dino.continents.includes(filters.continent as Continent)
      ) {
        return false;
      }

      if (filters.size !== 'ALL') {
        if (filters.size === 'small' && dino.length >= 3) return false;
        if (filters.size === 'medium' && (dino.length < 3 || dino.length > 8)) return false;
        if (filters.size === 'large' && (dino.length <= 8 || dino.length > 15)) return false;
        if (filters.size === 'colossal' && dino.length <= 15) return false;
      }

      if (!matchesCategory(dino, filters.category)) {
        return false;
      }

      return true;
    })
    .sort((a, b) => {
      switch (filters.sortBy) {
        case 'length-desc':
          return b.length - a.length;
        case 'length-asc':
          return a.length - b.length;
        case 'mass-desc':
          return b.mass - a.mass;
        case 'year-desc':
          return b.discoveryYear - a.discoveryYear;
        case 'name':
        default:
          return a.commonName.localeCompare(b.commonName);
      }
    });
}
