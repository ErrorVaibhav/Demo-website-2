import heroGymFloor from '../assets/images/hero_gym_floor_1798266379075.jpg';
import rackFloorImg from '../assets/images/gallery_rack_floor_1798266379290.jpg';
import dumbbellWallImg from '../assets/images/gallery_dumbbell_wall_1798266379794.jpg';
import cardioTurfImg from '../assets/images/gallery_cardio_turf_1798266382459.jpg';
import demoBarbellGrip from '../assets/images/demo_barbell_grip.jpg';
import demoDeadliftChalk from '../assets/images/demo_deadlift_chalk.jpg';
import demoCardioAirrunner from '../assets/images/demo_cardio_airrunner.jpg';
import demoStrengthRdl from '../assets/images/demo_strength_rdl.jpg';
import demoBarbellFloor from '../assets/images/demo_barbell_floor.jpg';

export type EquipmentZone = 'strength' | 'cardio' | 'functional';
export type EquipmentFilter = 'all' | EquipmentZone;
export type BranchId = 'bajaj' | 'pratap';
export type ShiftOption =
  | 'Morning (05:00 – 11:30 AM)'
  | 'Afternoon (11:30 AM – 04:00 PM)'
  | 'Evening (04:00 – 11:00 PM)';

export interface GalleryPhoto {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  zoneLabel: string;
  src: string;
  alt: string;
  objectPosition?: string;
  specs: string[];
}

export interface ProgramCard {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
  filterTarget: EquipmentZone;
  highlights: string[];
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
  image: string;
  imageAlt: string;
  highlights: string[];
  pinPositionClass: string;
  timings: BranchTiming[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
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
  src: heroGymFloor,
  alt: 'Main strength floor with Olympic power racks, matte black plates, and warm architectural lighting',
  caption: 'Main Training Floor · Nagpur',
  spec: '6,500 SQ FT · AC FLOOR',
};

export const MARQUEE_WORDS = [
  'Heavy Iron',
  '6 Olympic Racks',
  '60 kg Dumbbells',
  '25m Sled Turf',
  'Deadlift Platforms',
  '₹500 / Month',
  'Bajaj Nagar',
  'Pratap Nagar',
  'Zero Lock-In',
  'Open 7 Days',
];

export const ANIMATED_STATS = [
  { target: 40, suffix: '+', label: 'Pro Stations' },
  { target: 18, suffix: 'h', label: 'Daily Access' },
  { target: 60, suffix: ' kg', label: 'Top Dumbbells' },
  { target: 500, prefix: '₹', suffix: '', label: 'Monthly Pass' },
];

export const ABOUT_PILLARS = [
  {
    index: '01',
    title: 'Built Around Free Weights',
    body: 'Six Olympic power racks, four oak-inlay deadlift bays, and double sets of 10–30 kg dumbbells so peak hours stay moving.',
  },
  {
    index: '02',
    title: 'Zero Pushy Sales',
    body: 'One straightforward ₹500/month rate with no hidden joining charges, no pressure calls, and no forced annual lock-in.',
  },
  {
    index: '03',
    title: 'Two Full AC Nagpur Floors',
    body: 'Train at Bajaj Nagar or Pratap Nagar on a single pass with commercial AC decks, indoor turf, and clean parking.',
  },
];

export const PROGRAM_CARDS: ProgramCard[] = [
  {
    id: 'strength-training',
    index: '01',
    title: 'Olympic Strength',
    subtitle: 'Racks, calibrated plates & hypertrophy machines',
    description:
      'Six 3×3 steel power racks paired with 14 converging plate-loaded stations built for serious progressive overload.',
    image: demoBarbellGrip,
    alt: 'Lifter gripping a heavy loaded Olympic barbell on dark rubber flooring',
    filterTarget: 'strength',
    highlights: ['6 Power Racks', '14 Plate-Loaded', '2.5–60 kg Dumbbells'],
  },
  {
    id: 'deadlift-power',
    index: '02',
    title: 'Deadlift & PR Zone',
    subtitle: 'Oak-center platforms with chalk & stiff bars',
    description:
      'Four shock-absorbing competition platforms loaded with matte bumper plates, deadlift jacks, and fresh chalk daily.',
    image: demoDeadliftChalk,
    alt: 'Heavy deadlift setup with chalk footprints on black rubber gym flooring',
    filterTarget: 'strength',
    highlights: ['4 Deadlift Bays', '20 kg Power Bars', 'Chalk Included'],
  },
  {
    id: 'conditioning-turf',
    index: '03',
    title: 'Conditioning & Turf',
    subtitle: '25m sprint lane, prowler sleds & air bikes',
    description:
      'High-output finishers across dual sprint turf lanes, weighted sleds, battle ropes, air rowers, and 4.0 HP AC treadmills.',
    image: demoCardioAirrunner,
    alt: 'Athlete sprinting on an Assault AirRunner next to commercial treadmills',
    filterTarget: 'functional',
    highlights: ['25m Sled Turf', '10 AC Treadmills', '6 Rowers & Bikes'],
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'strength-floor',
    index: '01',
    title: 'Heavy Free Weights',
    subtitle: 'Red & black strength floor built to lift',
    zoneLabel: 'Strength Zone',
    src: demoStrengthRdl,
    alt: 'Athlete performing heavy dumbbell Romanian deadlifts in a dark red and black gym',
    objectPosition: 'object-top',
    specs: [
      'Full run of heavy urethane dumbbells for compound work',
      '6 heavy-duty adjustable flat-to-incline benches',
      'Open rubber flooring with generous rack spacing',
    ],
  },
  {
    id: 'deadlift-zone',
    index: '02',
    title: 'Deadlift & PR Zone',
    subtitle: '4 oak-center platforms with chalk',
    zoneLabel: 'Powerlifting Bay',
    src: demoBarbellFloor,
    alt: 'Athlete setting up for a heavy barbell deadlift on black rubber tiles',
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
    src: dumbbellWallImg,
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
    src: demoCardioAirrunner,
    alt: 'Athlete sprinting on an Assault AirRunner next to commercial treadmills by large windows',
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
    description: "Indoor sprint turf with weighted prowler sleds, farmer's walk handles, and battle ropes.",
    brandNote: 'High-density UV-stable turf strip',
    details: [
      'High/low push handle prowler sleds with Olympic sleeves',
      '15m braided poly-dac battle ropes anchored at baseline',
      "Heavy-duty steel farmer's walk carry handles",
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
    image: rackFloorImg,
    imageAlt: 'Ironhouse Bajaj Nagar flagship strength floor with Olympic power racks',
    highlights: ['6 Olympic Racks', '4 Deadlift Bays', 'Basement Parking'],
    pinPositionClass: 'top-[32%] left-[18%] sm:left-[26%]',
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
    image: cardioTurfImg,
    imageAlt: 'Ironhouse Pratap Nagar floor featuring 25-meter sled turf and cardio zone',
    highlights: ['25m Sled Turf', '10 AC Treadmills', 'Ring Road Access'],
    pinPositionClass: 'bottom-[20%] right-[10%] sm:right-[16%]',
    timings: [
      { shift: 'Morning Shift', hours: '05:00 AM – 11:30 AM' },
      { shift: 'Afternoon Open', hours: '11:30 AM – 04:00 PM' },
      { shift: 'Evening Peak', hours: '04:00 PM – 11:00 PM' },
      { shift: 'Sunday', hours: '06:00 AM – 02:00 PM' },
    ],
  },
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'lock-in',
    question: 'Is the ₹500/month pass really with zero annual lock-in?',
    answer:
      'Yes. You pay month-to-month at the front desk with no long-term contracts, cancellation fees, or surprise registration charges.',
  },
  {
    id: 'both-branches',
    question: 'Can I train at both Bajaj Nagar and Pratap Nagar?',
    answer:
      'Every active monthly pass grants full access to both Nagpur branches across all shifts—strength floor, deadlift bays, cardio deck, and 25m sled turf included.',
  },
  {
    id: 'online-payment',
    question: 'Do I need to pay anything online when reserving my pass?',
    answer:
      'Nothing online. Generating your walk-in pass code simply locks in the ₹500/month rate and saves your preferred shift so you can pay at the desk on your first visit.',
  },
  {
    id: 'peak-hours',
    question: 'When are the quietest hours to grab a power rack?',
    answer:
      'Evenings between 6:30 PM and 8:30 PM are the liveliest. Early mornings (5:00–6:30 AM) and afternoon open sessions (11:30 AM–4:00 PM) keep racks and platforms wide open.',
  },
  {
    id: 'chalk-gear',
    question: 'Is lifting chalk allowed on the deadlift platforms?',
    answer:
      'Yes—magnesium carbonate chalk bowls sit right beside all four oak-inlay deadlift bays and are refilled daily. We only ask members to brush down bars after heavy pulls.',
  },
];
