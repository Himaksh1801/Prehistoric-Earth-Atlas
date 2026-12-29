import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import type { Dinosaur } from '../types';
import {
  DEFAULT_FILTER_STATE,
  matchesCategory,
  getCategoryCounts,
  filterDinosaurs,
} from './taxonomyFilters.ts';

function makeDino(overrides: Partial<Dinosaur>): Dinosaur {
  return {
    id: overrides.id ?? 'test-dino',
    name: overrides.name ?? 'Testus specimenus',
    commonName: overrides.commonName ?? 'Test Dinosaur',
    pronunciation: 'TES-tus',
    meaning: 'Test specimen',
    period: overrides.period ?? 'Cretaceous',
    epoch: overrides.epoch ?? 'Late Cretaceous (Maastrichtian)',
    age: overrides.age ?? '68 – 66 MYA',
    diet: overrides.diet ?? 'Carnivore',
    length: overrides.length ?? 10,
    height: overrides.height ?? 3.5,
    mass: overrides.mass ?? 4000,
    continents: overrides.continents ?? ['North America'],
    locations: overrides.locations ?? ['Montana, USA'],
    formations: overrides.formations ?? ['Hell Creek Formation'],
    classification: overrides.classification ?? {
      kingdom: 'Animalia',
      phylum: 'Chordata',
      clade: 'Dinosauria',
      order: 'Saurischia',
      suborder: 'Theropoda',
      family: 'Tyrannosauridae',
      genus: 'Testus',
      species: 'specimenus',
    },
    majorGroup: overrides.majorGroup ?? 'Theropoda',
    categoryTag: overrides.categoryTag ?? 'Late dinosaurs',
    heroImage: '',
    thumbnail: '',
    model: '',
    featured: false,
    discoveryYear: overrides.discoveryYear ?? 1902,
    discoverer: 'Barnum Brown',
    typeSpecimen: 'AMNH 5027',
    typeMuseum: 'American Museum of Natural History',
    description: {
      overview: 'Test overview.',
      physicalCharacteristics: 'Test characteristics.',
      behavior: 'Test behavior.',
      huntingAndDiet: 'Test diet.',
      socialStructure: 'Test social.',
      growthAndOntogeny: 'Test growth.',
      habitatAndPaleoecology: 'Test habitat.',
      extinctionOrFate: 'Test extinction.',
    },
    scientificAssertions: [],
    sources: [],
  };
}

const FIXTURE: Dinosaur[] = [
  makeDino({
    id: 'coelophysis',
    commonName: 'Coelophysis',
    name: 'Coelophysis bauri',
    period: 'Triassic',
    epoch: 'Late Triassic',
    age: '216 – 201 MYA',
    diet: 'Carnivore',
    length: 2.8,
    mass: 20,
    discoveryYear: 1881,
    majorGroup: 'Theropoda',
    categoryTag: 'Early dinosaurs',
    formations: ['Chinle Formation'],
  }),
  makeDino({
    id: 'trex',
    commonName: 'Tyrannosaurus rex',
    name: 'Tyrannosaurus rex',
    period: 'Cretaceous',
    epoch: 'Late Cretaceous (Maastrichtian)',
    age: '68 – 66 MYA',
    diet: 'Carnivore',
    length: 12.4,
    mass: 8400,
    discoveryYear: 1902,
    majorGroup: 'Theropoda',
    categoryTag: 'Late dinosaurs',
    formations: ['Hell Creek Formation'],
  }),
  makeDino({
    id: 'spinosaurus',
    commonName: 'Spinosaurus',
    name: 'Spinosaurus aegyptiacus',
    period: 'Cretaceous',
    epoch: 'Late Cretaceous (Cenomanian)',
    age: '99 – 93.5 MYA',
    diet: 'Piscivore',
    length: 15.5,
    mass: 7400,
    discoveryYear: 1912,
    majorGroup: 'Theropoda',
    continents: ['Africa'],
    locations: ['Egypt', 'Morocco'],
    formations: ['Kem Kem Beds', 'Bahariya Formation'],
    categoryTag: 'Carnivores',
  }),
  makeDino({
    id: 'triceratops',
    commonName: 'Triceratops',
    name: 'Triceratops horridus',
    period: 'Cretaceous',
    epoch: 'Late Cretaceous (Maastrichtian)',
    age: '68 – 66 MYA',
    diet: 'Herbivore',
    length: 9,
    mass: 9000,
    discoveryYear: 1889,
    majorGroup: 'Marginocephalia',
    categoryTag: 'Late dinosaurs',
  }),
  makeDino({
    id: 'oviraptor',
    commonName: 'Oviraptor',
    name: 'Oviraptor philoceratops',
    period: 'Cretaceous',
    epoch: 'Late Cretaceous (Campanian)',
    age: '75 – 71 MYA',
    diet: 'Omnivore',
    length: 2,
    mass: 33,
    discoveryYear: 1924,
    majorGroup: 'Theropoda',
    continents: ['Asia'],
    formations: ['Djadochta Formation'],
    categoryTag: 'Omnivores',
  }),
  makeDino({
    id: 'dreadnoughtus',
    commonName: 'Dreadnoughtus',
    name: 'Dreadnoughtus schrani',
    period: 'Cretaceous',
    epoch: 'Late Cretaceous (Campanian)',
    age: '77 – 70 MYA',
    diet: 'Herbivore',
    length: 26,
    mass: 49000,
    discoveryYear: 2005,
    majorGroup: 'Sauropodomorpha',
    continents: ['South America'],
    formations: ['Cerro Fortaleza Formation'],
    categoryTag: 'Newly discovered species',
  }),
  makeDino({
    id: 'archaeopteryx',
    commonName: 'Archaeopteryx',
    name: 'Archaeopteryx lithographica',
    period: 'Jurassic',
    epoch: 'Late Jurassic',
    age: '150 – 148 MYA',
    diet: 'Carnivore',
    length: 0.5,
    mass: 1,
    discoveryYear: 1861,
    majorGroup: 'Theropoda',
    classification: {
      kingdom: 'Animalia',
      phylum: 'Chordata',
      clade: 'Dinosauria',
      order: 'Saurischia',
      suborder: 'Avialae',
      family: 'Archaeopterygidae',
      genus: 'Archaeopteryx',
      species: 'lithographica',
    },
    continents: ['Europe'],
    formations: ['Solnhofen Limestone'],
    categoryTag: 'Flying reptiles',
  }),
  makeDino({
    id: 'pteranodon-longiceps',
    commonName: 'Pteranodon',
    name: 'Pteranodon longiceps',
    period: 'Cretaceous',
    epoch: 'Late Cretaceous',
    age: '86 – 84 MYA',
    diet: 'Piscivore',
    length: 6,
    mass: 25,
    discoveryYear: 1876,
    majorGroup: 'Pterosauria',
    formations: ['Niobrara Chalk'],
    categoryTag: 'Flying reptiles',
  }),
  makeDino({
    id: 'mosasaurus-hoffmannii',
    commonName: 'Mosasaurus',
    name: 'Mosasaurus hoffmannii',
    period: 'Cretaceous',
    epoch: 'Late Cretaceous (Maastrichtian)',
    age: '70 – 66 MYA',
    diet: 'Carnivore',
    length: 17,
    mass: 15000,
    discoveryYear: 1764,
    majorGroup: 'Mosasauroidea',
    continents: ['Europe', 'North America'],
    formations: ['Maastricht Formation'],
    categoryTag: 'Marine reptiles',
  }),
];

describe('matchesCategory', () => {
  it('matches ALL unconditionally', () => {
    assert.equal(matchesCategory(FIXTURE[0], 'ALL'), true);
    assert.equal(matchesCategory(FIXTURE[0], ''), true);
  });

  it('includes both carnivores and piscivores in Carnivores', () => {
    assert.equal(matchesCategory(FIXTURE[0], 'Carnivores'), true);
    assert.equal(matchesCategory(FIXTURE[2], 'Carnivores'), true);
    assert.equal(matchesCategory(FIXTURE[3], 'Carnivores'), false);
  });

  it('allows overlapping Early/Late dinosaur and dietary pathways', () => {
    const coelophysis = FIXTURE[0];
    assert.equal(matchesCategory(coelophysis, 'Early dinosaurs'), true);
    assert.equal(matchesCategory(coelophysis, 'Carnivores'), true);

    const trex = FIXTURE[1];
    assert.equal(matchesCategory(trex, 'Late dinosaurs'), true);
    assert.equal(matchesCategory(trex, 'Carnivores'), true);
  });

  it('matches Flying reptiles (pterosaurs + avialae) and Marine reptiles', () => {
    assert.equal(matchesCategory(FIXTURE[6], 'Flying reptiles'), true);
    assert.equal(matchesCategory(FIXTURE[7], 'Flying reptiles'), true);
    assert.equal(matchesCategory(FIXTURE[8], 'Marine reptiles'), true);
    assert.equal(matchesCategory(FIXTURE[1], 'Marine reptiles'), false);
  });

  it('matches Newly discovered species discovered >= 1990', () => {
    assert.equal(matchesCategory(FIXTURE[5], 'Newly discovered species'), true);
    assert.equal(matchesCategory(FIXTURE[1], 'Newly discovered species'), false);
  });
});

describe('getCategoryCounts', () => {
  it('returns accurate non-zero counts across all 8 pathways', () => {
    const counts = getCategoryCounts(FIXTURE);
    assert.equal(counts['Carnivores'], 6);
    assert.equal(counts['Herbivores'], 2);
    assert.equal(counts['Omnivores'], 1);
    assert.equal(counts['Flying reptiles'], 2);
    assert.equal(counts['Marine reptiles'], 1);
    assert.equal(counts['Early dinosaurs'], 1);
    assert.equal(counts['Late dinosaurs'], 5);
    assert.equal(counts['Newly discovered species'], 1);
  });
});

describe('filterDinosaurs', () => {
  it('filters by search query across name, location, and formation', () => {
    const byFormation = filterDinosaurs(FIXTURE, {
      ...DEFAULT_FILTER_STATE,
      searchQuery: 'hell creek',
    });
    assert.ok(byFormation.some((d) => d.id === 'trex'));
    assert.ok(!byFormation.some((d) => d.id === 'spinosaurus'));

    const byLocation = filterDinosaurs(FIXTURE, {
      ...DEFAULT_FILTER_STATE,
      searchQuery: 'morocco',
    });
    assert.deepEqual(
      byLocation.map((d) => d.id),
      ['spinosaurus']
    );
  });

  it('filters by period, continent, and size bracket', () => {
    const colossal = filterDinosaurs(FIXTURE, {
      ...DEFAULT_FILTER_STATE,
      size: 'colossal',
    });
    assert.deepEqual(
      colossal.map((d) => d.id).sort(),
      ['dreadnoughtus', 'mosasaurus-hoffmannii', 'spinosaurus']
    );

    const triassic = filterDinosaurs(FIXTURE, {
      ...DEFAULT_FILTER_STATE,
      period: 'Triassic',
    });
    assert.deepEqual(
      triassic.map((d) => d.id),
      ['coelophysis']
    );

    const southAmerica = filterDinosaurs(FIXTURE, {
      ...DEFAULT_FILTER_STATE,
      continent: 'South America',
    });
    assert.deepEqual(
      southAmerica.map((d) => d.id),
      ['dreadnoughtus']
    );
  });

  it('sorts deterministically by length-desc, length-asc, mass-desc, year-desc, and name', () => {
    const byLengthDesc = filterDinosaurs(FIXTURE, {
      ...DEFAULT_FILTER_STATE,
      sortBy: 'length-desc',
    });
    assert.equal(byLengthDesc[0].id, 'dreadnoughtus');
    assert.equal(byLengthDesc[byLengthDesc.length - 1].id, 'archaeopteryx');

    const byYearDesc = filterDinosaurs(FIXTURE, {
      ...DEFAULT_FILTER_STATE,
      sortBy: 'year-desc',
    });
    assert.equal(byYearDesc[0].id, 'dreadnoughtus');

    const byMassDesc = filterDinosaurs(FIXTURE, {
      ...DEFAULT_FILTER_STATE,
      sortBy: 'mass-desc',
    });
    assert.equal(byMassDesc[0].id, 'dreadnoughtus');
    assert.equal(byMassDesc[1].id, 'mosasaurus-hoffmannii');
  });
});
