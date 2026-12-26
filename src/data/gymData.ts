export type EquipmentZone = 'strength' | 'cardio' | 'functional';
export type EquipmentFilter = 'all' | EquipmentZone;
export type BranchId = 'bajaj' | 'pratap';
export type ShiftOption = 'Morning (05:00 – 11:30 AM)' | 'Afternoon (11:30 AM – 04:00 PM)' | 'Evening (04:00 – 11:00 PM)';

export interface GalleryPhoto {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  zoneLabel: string;
  src: string;
  alt: string;
  specs: string[];
}

export interface EquipmentItem {
  id: string;
  zone: EquipmentZone;
  name: string;
  countLabel: string;
  description: string;
  brandNote: string;
  details: string[];
  peakTip: string;
}

export interface BranchTiming {
  shift: string;
  hours: string;
}

export interface GymBranch {
  id: BranchId;
  code: string;
  shortName: string;
  fullName: string;
  streetAddress: string;
  landmark: string;
  coords: string;
  mapsUrl: string;
  floorSize: string;
  parkingNote: string;
  pinPositionClass: string;
  timings: BranchTiming[];
}

export interface SavedPass {
  code: string;
  fullName: string;
  phone: string;
  branchId: BranchId;
  branchName: string;
  shift: ShiftOption;
  createdAt: string;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_gym_floor_1798266379075.jpg',
  alt: 'Main strength floor with Olympic power racks, matte black plates, and warm architectural lighting',
  caption: 'Main Training Floor · Nagpur',
  spec: '6,500 SQ FT · AC FLOOR',
};

export const KEY_STATS = [
  { value: '40+', label: 'PRO STATIONS', accent: 'primary' as const },
  { value: '18h', label: 'DAILY ACCESS', accent: 'secondary' as const },
  { value: '60kg', label: 'TOP DUMBBELLS', accent: 'primary' as const },
  { value: '0', label: 'LOCK-IN CONTRACTS', accent: 'secondary' as const },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'rack-floor',
    index: '01',
    title: 'Main Rack Floor',
    subtitle: '6 Olympic power racks & benches',
    zoneLabel: 'Strength Zone',
    src: '/src/assets/images/gallery_rack_floor_1798266379290.jpg',
    alt: 'Row of matte black Olympic power racks and adjustable benches on rubber flooring',
    specs: [
      '6 heavy-gauge 3x3 steel racks with safety spotter arms',
      '20 kg stiff power bars & needle-bearing Olympic bars',
      'Adjustable competition flat-to-incline benches',
    ],
  },
  {
    id: 'deadlift-zone',
    index: '02',
    title: 'Deadlift & PR Zone',
    subtitle: '4 oak-center platforms with chalk',
    zoneLabel: 'Powerlifting Bay',
    src: '/src/assets/images/gallery_deadlift_zone_1798266379450.jpg',
    alt: 'Oak-center deadlift platform loaded with matte bumper plates and steel chalk stand',
    specs: [
      '4 shock-absorbing 30mm rubber + solid oak inlay platforms',
      'Freestanding chalk bowls & deadlift jacks included',
      'Calibrated bumper plates from 5 kg to 25 kg',
    ],
  },
  {
    id: 'dumbbell-wall',
    index: '03',
    title: 'Dumbbell Wall',
    subtitle: '2.5 kg to 60 kg double-pair sets',
    zoneLabel: 'Free Weights',
    src: '/src/assets/images/gallery_dumbbell_wall_1798266379794.jpg',
    alt: 'Long rack of knurled steel and matte black urethane dumbbells up to 60 kg pairs',
    specs: [
      'Full commercial run from 2.5 kg up to 60 kg pairs',
      'Double pairs in the high-demand 10 kg–30 kg bracket',
      'Full-length mirror wall with dedicated bench spacing',
    ],
  },
  {
    id: 'cardio-turf',
    index: '04',
    title: 'Cardio & Sled Turf',
    subtitle: '25m sprint lane & AC treadmills',
    zoneLabel: 'Conditioning',
    src: '/src/assets/images/gallery_cardio_turf_1798266382459.jpg',
    alt: '25-meter charcoal indoor sprint sled turf beside commercial black treadmills and air rowers',
    specs: [
      '25-meter dual sprint turf lanes marked every 5 meters',
      'Weighted prowler sleds, battle ropes, & farmer handles',
      '10 commercial AC treadmills plus flywheel air rowers',
    ],
  },
];

export const EQUIPMENT_ITEMS: EquipmentItem[] = [
  {
    id: 'olympic-racks',
    zone: 'strength',
    name: 'Olympic Racks',
    countLabel: '6 UNITS',
    description: 'Heavy-gauge steel racks with safety arms, 20 kg Olympic bars, and calibrated plates.',
    brandNote: '75×75mm 11-gauge steel uprights',
    details: [
      'Laser-cut numbered hole spacing for fast J-cup resets',
      'Multi-grip pull-up crossmembers on every bay',
      'Dedicated plate storage horns loaded with 1.25 kg–25 kg plates',
    ],
    peakTip: 'Busiest 6:30–8:30 PM. Early 5:30 AM and afternoon slots stay wide open.',
  },
  {
    id: 'plate-loaded',
    zone: 'strength',
    name: 'Plate-Loaded',
    countLabel: '14 STATIONS',
    description: 'Iso-lateral chest press, T-bar row, 45° leg press, hack squat, and cable crossovers.',
    brandNote: 'Independent converging-arm leverage',
    details: [
      '45° linear bearing leg press rated beyond 600 kg load',
      'Pendulum/hack squat combo with non-slip diamond footplate',
      'Dual-stack adjustable cable crossovers with rope & V-bar sets',
    ],
    peakTip: 'Two matching chest press and lat pulldown stations keep sets moving.',
  },
  {
    id: 'dumbbells',
    zone: 'strength',
    name: 'Dumbbells',
    countLabel: '2.5–60 KG',
    description: 'Double sets of 10 kg–30 kg dumbbells and EZ-curl bars so nobody waits at peak hours.',
    brandNote: 'Anti-roll urethane heads, chrome knurl',
    details: [
      'Balanced 32mm knurled steel handles across heavy pairs',
      '6 heavy-duty adjustable benches parked directly in front',
      'Pre-loaded straight & EZ-curl barbell rack up to 50 kg',
    ],
    peakTip: 'Double pairs in 10–30 kg eliminate waiting during push/pull evenings.',
  },
  {
    id: 'deadlift-bays',
    zone: 'strength',
    name: 'Deadlift Bays',
    countLabel: '4 BAYS',
    description: 'Shock-absorbing oak platforms with chalk stands, deadlift jacks, and bumper plates.',
    brandNote: '8×6 ft vibration-damped platforms',
    details: [
      '20 kg stiff power bars with aggressive center knurling',
      'Dedicated bar jack and magnetic spring collars at each bay',
      'Magnesium carbonate chalk bowls refilled daily',
    ],
    peakTip: 'Respect the oak center and control drops on heavy bumper sets.',
  },
  {
    id: 'treadmills',
    zone: 'cardio',
    name: 'Commercial AC Treadmills',
    countLabel: '10 UNITS',
    description: '15% incline, 22 km/h top speed, and cushioned decks for steady-state or sprint intervals.',
    brandNote: '4.0 HP AC continuous-duty motors',
    details: [
      'Shock-absorbing elastomer decks built to protect knees',
      'Quick-jump speed and incline paddles for HIIT finishers',
      'Positioned under high-velocity AC vents facing glass wall',
    ],
    peakTip: 'No 20-minute cap during morning or afternoon off-peak hours.',
  },
  {
    id: 'rowers-bikes',
    zone: 'cardio',
    name: 'Air Rowers & Assault Bikes',
    countLabel: '6 UNITS',
    description: 'Flywheel rowers and dual-action fan bikes for low-impact warmups and HIIT finishers.',
    brandNote: 'Variable air-resistance flywheels',
    details: [
      'Backlit split-pace monitors for 500m/1000m intervals',
      '4-way adjustable seat geometry for shorter & taller riders',
      'Heavy steel frames anchored beside the sprint turf',
    ],
    peakTip: 'Ideal 5-minute full-body primer before heavy squat or pull sessions.',
  },
  {
    id: 'sled-turf',
    zone: 'functional',
    name: '25m Prowler Sled Turf',
    countLabel: '2 LANES',
    description: 'Indoor sprint turf with weighted prowler sleds, farmer\'s walk handles, and battle ropes.',
    brandNote: 'High-density UV-stable turf strip',
    details: [
      'High/low push handle prowler sleds with Olympic sleeves',
      '15m braided poly-dac battle ropes anchored at baseline',
      'Heavy-duty steel farmer\'s walk carry handles',
    ],
    peakTip: 'Lane 1 is reserved for sled pushes; Lane 2 is open for lunges & carries.',
  },
  {
    id: 'kettlebells-rig',
    zone: 'functional',
    name: 'Kettlebells & Rig',
    countLabel: '8–40 KG',
    description: 'Multi-grip pull-up rig, gymnastic rings, plyo boxes, and cast-iron kettlebells.',
    brandNote: 'Powder-coated iron & Baltic birch',
    details: [
      'Complete cast-iron kettlebell line: 8, 12, 16, 20, 24, 32, 40 kg',
      '3-height soft foam & wooden plyometric jump boxes',
      'Suspension rings, ab wheels, & heavy resistance bands',
    ],
    peakTip: 'Great corner for mobility warmups, weighted dips, and core finishers.',
  },
];

export const GYM_BRANCHES: Record<BranchId, GymBranch> = {
  bajaj: {
    id: 'bajaj',
    code: '01',
    shortName: 'Bajaj Nagar',
    fullName: 'Location 01 — Bajaj Nagar, Nagpur',
    streetAddress: 'Plot 14, South Ambazari Rd, Bajaj Nagar, Nagpur 440010',
    landmark: 'Near VNIT Gate / Ambazari Lake stretch',
    coords: '21.1245° N, 79.0518° E',
    mapsUrl: 'https://maps.google.com/?q=Bajaj+Nagar+Nagpur+Maharashtra',
    floorSize: '6,500 sq ft · AC Flagship',
    parkingNote: 'Dedicated basement two-wheeler & car parking',
    pinPositionClass: 'top-[32%] left-[22%] sm:left-[28%]',
    timings: [
      { shift: 'Morning Shift', hours: '05:00 AM – 11:30 AM' },
      { shift: 'Afternoon Open', hours: '11:30 AM – 04:00 PM' },
      { shift: 'Evening Peak', hours: '04:00 PM – 11:00 PM' },
      { shift: 'Sunday', hours: '06:00 AM – 02:00 PM' },
    ],
  },
  pratap: {
    id: 'pratap',
    code: '02',
    shortName: 'Pratap Nagar',
    fullName: 'Location 02 — Pratap Nagar, Nagpur',
    streetAddress: '2nd Floor, Ring Road Plaza, Pratap Nagar, Nagpur 440022',
    landmark: 'Opp. Khamla Square connecting Ring Road',
    coords: '21.1142° N, 79.0486° E',
    mapsUrl: 'https://maps.google.com/?q=Pratap+Nagar+Nagpur+Maharashtra',
    floorSize: '5,200 sq ft · Full Turf Floor',
    parkingNote: 'Open front parking along Ring Road service lane',
    pinPositionClass: 'bottom-[20%] right-[12%] sm:right-[18%]',
    timings: [
      { shift: 'Morning Shift', hours: '05:00 AM – 11:30 AM' },
      { shift: 'Afternoon Open', hours: '11:30 AM – 04:00 PM' },
      { shift: 'Evening Peak', hours: '04:00 PM – 11:00 PM' },
      { shift: 'Sunday', hours: '06:00 AM – 02:00 PM' },
    ],
  },
};
