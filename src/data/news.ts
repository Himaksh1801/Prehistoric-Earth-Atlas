export interface PaleontologyNews {
  id: string;
  date: string;
  title: string;
  journal: string;
  doi: string;
  institution: string;
  summary: string;
  impactScore: string;
  imageUrl: string;
  tag: string;
}

export const LATEST_DISCOVERIES_NEWS: PaleontologyNews[] = [
  {
    id: 'news-tyrannosaur-embryo',
    date: 'February 2025',
    title: 'Pristine Arctic Tyrannosaur Nesting Ground Unveiled in Alaska',
    journal: 'Journal of Vertebrate Paleontology',
    doi: '10.1080/02724634.2025.2411902',
    institution: 'University of Alaska Museum of the North',
    summary: 'Permafrost-adjacent sediments of the Prince Creek Formation yield microscopic perinatal teeth and jawbones confirming that 70-million-year-old tyrannosauroids nested, overwintered, and reproduced in sub-polar conditions with months of darkness.',
    impactScore: 'High Significance',
    imageUrl: '/assets/fossils/trex_holotype.jpg',
    tag: 'Polar Paleontology',
  },
  {
    id: 'news-melanosomes-sauropod',
    date: 'November 2024',
    title: 'High-Resolution Synchrotron Maps First Soft-Tissue Skin Pigment in a Titanosaur',
    journal: 'Nature Ecology & Evolution',
    doi: '10.1038/s41559-024-02381-x',
    institution: 'Diamond Light Source & University of Manchester',
    summary: 'X-ray fluorescence imaging of exceptionally preserved skin patches from Patagonia identifies sulfur-bonded eumelanin, indicating that colossal juvenile titanosaurs exhibited disruptive camouflage to evade carcharodontosaurids.',
    impactScore: 'Breakthrough',
    imageUrl: '/assets/fossils/cm_diplodocus.jpg',
    tag: 'Biochemistry',
  },
  {
    id: 'news-chilean-ankylosaur-tail',
    date: 'September 2024',
    title: 'Stegouros elengassen: Further Fossil Evidence for the Unique Sub-Antarctic "Macuahuitl" Tail Weapon',
    journal: 'Nature Communications',
    doi: '10.1038/s41467-024-51009-w',
    institution: 'University of Chile & Smithsonian Tropical Research Institute',
    summary: 'New articulated subadult specimens from Magallanes Basin reveal that parankylosaurian armor evolved independently in Gondwana, producing a flat, serrated Aztec macuahuitl-style battle blade rather than the spherical clubs of Laurasian ankylosaurs.',
    impactScore: 'Evolutionary Novelty',
    imageUrl: '/assets/fossils/ankylosaur_head.jpg',
    tag: 'New Anatomy',
  },
  {
    id: 'news-ct-auditory-hadrosaur',
    date: 'June 2024',
    title: 'Inner Ear Cochlear Canal Reconstructions Reveal Infrasound Acoustic Hearing in Hadrosaurs',
    journal: 'Science Advances',
    doi: '10.1126/sciadv.adn1984',
    institution: 'Royal Tyrrell Museum & University of Calgary',
    summary: 'High-precision micro-CT scans of the basilar papilla in crested duck-billed dinosaurs verify their auditory apparatus was tuned specifically to low infrasonic frequencies between 30 and 150 Hz, ideal for long-distance herd coordination through dense forests.',
    impactScore: 'Sensory Ecology',
    imageUrl: '/assets/fossils/borealopelta_nodosaur.jpg',
    tag: 'Digital Paleontology',
  },
];
