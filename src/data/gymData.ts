import {
  FaqItem,
  FitnessProgram,
  GalleryItem,
  MembershipPlan,
  TestimonialItem,
  TrainerProfile,
  TransformationStory,
} from '../types/gym';

export const HERO_IMAGE = '/src/assets/images/hero_ironcore_gym_1798312195080.jpg';
export const ABOUT_INTERIOR_IMAGE = '/src/assets/images/about_gym_interior_1798312194254.jpg';
export const STRENGTH_IMAGE = '/src/assets/images/program_strength_training_1798312193885.jpg';
export const CROSSFIT_IMAGE = '/src/assets/images/program_crossfit_conditioning_1798312196508.jpg';
export const YOGA_IMAGE = '/src/assets/images/program_yoga_recovery_1798312195426.jpg';
export const TRAINER_PORTRAIT_IMAGE = '/src/assets/images/trainer_portrait_showcase_1798312198233.jpg';

export const HERO_STATS = [
  { label: 'Active Members', value: 500, suffix: '+' },
  { label: 'Expert Trainers', value: 15, suffix: '+' },
  { label: 'Fitness Programs', value: 25, suffix: '+' },
  { label: 'Years of Excellence', value: 5, suffix: '+' },
];

export const FITNESS_PROGRAMS: FitnessProgram[] = [
  {
    id: 'strength-training',
    title: 'Strength Training',
    category: 'Strength',
    duration: '60 min',
    level: 'Intermediate · Advanced',
    shortDescription:
      'Periodized compound lifting built around barbell squats, deadlifts, and overhead pressing for maximal force output.',
    fullDescription:
      'Engineered for measurable strength progression. You train on calibrated competition plates and custom power racks with velocity tracking and weekly load cycles guided by our senior strength staff.',
    image: STRENGTH_IMAGE,
    imagePosition: 'center center',
    schedule: 'Mon / Wed / Fri · 06:00, 12:00, 18:00',
    coachLead: 'Marcus Vance',
    outcomes: [
      'Progressive 1RM strength gains across primary lifts',
      'Reinforced joint stability and spinal mechanics',
      'Structured deload and recovery periodization',
    ],
    equipment: ['Eleiko Competition Barbells', 'Calibrated Iron Plates', 'Competition Power Racks'],
  },
  {
    id: 'weight-training',
    title: 'Weight Training',
    category: 'Strength',
    duration: '50 min',
    level: 'All Levels',
    shortDescription:
      'Precision hypertrophy splits combining free weights, custom knurled dumbbells, and plate-loaded machines.',
    fullDescription:
      'Build balanced muscular symmetry and lean density. Every session balances mechanical tension, controlled eccentric tempo, and progressive volume tailored to your limb leverage.',
    image: ABOUT_INTERIOR_IMAGE,
    imagePosition: 'center center',
    schedule: 'Daily · 07:00, 13:00, 17:30, 19:30',
    coachLead: 'Elena Rostova',
    outcomes: [
      'Targeted hypertrophy across upper and lower splits',
      'Improved muscular endurance and posture',
      'Technique mastery on free weights and cables',
    ],
    equipment: ['Custom Matte Dumbbells (2–65 kg)', 'Dual Cable Towers', 'Prime Plate-Loaded Machines'],
  },
  {
    id: 'cardio-endurance',
    title: 'Cardio & Endurance',
    category: 'Conditioning',
    duration: '45 min',
    level: 'All Levels',
    shortDescription:
      'Zone-2 aerobic base building and high-output VO2 max intervals on curved treadmills, rowers, and air bikes.',
    fullDescription:
      'Elevate cardiovascular efficiency and recovery capacity between heavy efforts. Sessions alternate threshold intervals with heart-rate-guided aerobic pacing.',
    image: CROSSFIT_IMAGE,
    imagePosition: 'left center',
    schedule: 'Tue / Thu / Sat · 06:30, 12:30, 18:30',
    coachLead: 'Devon Brooks',
    outcomes: [
      'Higher VO2 max and lactate clearance threshold',
      'Lower resting heart rate within 8 weeks',
      'Sustained stamina without joint impact overload',
    ],
    equipment: ['Woodway Curve Treadmills', 'Concept2 RowErgs & SkiErgs', 'Assault AirBikes'],
  },
  {
    id: 'crossfit',
    title: 'CrossFit',
    category: 'Conditioning',
    duration: '60 min',
    level: 'Scaled · Rx',
    shortDescription:
      'High-intensity metabolic conditioning blending Olympic lifting, gymnastics skill work, and timed team WODs.',
    fullDescription:
      'Train alongside an energetic cohort in our dedicated conditioning bay. Every workout scales cleanly to your current capacity while pushing agility, grit, and total work capacity.',
    image: CROSSFIT_IMAGE,
    imagePosition: 'center top',
    schedule: 'Mon – Sat · 06:00, 08:00, 17:00, 19:00',
    coachLead: 'Devon Brooks',
    outcomes: [
      'Explosive Olympic barbell cycling and power',
      'Gymnastic core control and ring stability',
      'All-around metabolic conditioning under fatigue',
    ],
    equipment: ['Pull-Up Rig Bays', 'Competition Kettlebells', 'Battle Ropes & Plyo Boxes'],
  },
  {
    id: 'yoga-flexibility',
    title: 'Yoga & Flexibility',
    category: 'Mobility & Coaching',
    duration: '50 min',
    level: 'All Levels',
    shortDescription:
      'Breath-led mobility flow and deep fascial decompression in an acoustically quiet studio lit with warm amber coves.',
    fullDescription:
      'Restore end-range joint mobility and nervous-system calm after demanding training blocks. Combines vinyasa sequencing, loaded stretching, and guided breathwork.',
    image: YOGA_IMAGE,
    imagePosition: 'center center',
    schedule: 'Daily · 07:30, 12:00, 20:00',
    coachLead: 'Sora Takahashi',
    outcomes: [
      'Expanded hip, thoracic, and shoulder range of motion',
      'Accelerated recovery and lower cortisol levels',
      'Injury prevention for heavy lifters and runners',
    ],
    equipment: ['Cork Performance Mats', 'Mobility Blocks & Straps', 'Infrared Cove Studio'],
  },
  {
    id: 'personal-training',
    title: 'Personal Training',
    category: 'Mobility & Coaching',
    duration: '60 min',
    level: '1-on-1 Bespoke',
    shortDescription:
      'Dedicated coaching built from your movement screen, body composition data, and weekly recovery rhythm.',
    fullDescription:
      'Work privately with a certified IRONCORE master coach. Includes monthly DEXA-style body composition tracking, custom macro targets, and real-time biomechanics feedback.',
    image: TRAINER_PORTRAIT_IMAGE,
    imagePosition: 'center top',
    schedule: 'By Appointment · 05:30 – 22:00',
    coachLead: 'Elena Rostova',
    outcomes: [
      '100% individualized programming and accountability',
      'Bi-weekly movement diagnostics and check-ins',
      'Integrated nutrition and sleep habit calibration',
    ],
    equipment: ['Private Assessment Suite', 'Force-Plate Diagnostics', 'Full Club Access'],
  },
  {
    id: 'functional-fitness',
    title: 'Functional Fitness',
    category: 'Conditioning',
    duration: '50 min',
    level: 'All Levels',
    shortDescription:
      'Multi-planar turf sled pushes, rotational core power, and athletic carry work engineered for real-world resilience.',
    fullDescription:
      'Move better under load in every plane of motion. Combines prowler sled sprints, sandbag carries, rotational medicine ball throws, and unilateral stability drills.',
    image: HERO_IMAGE,
    imagePosition: 'right center',
    schedule: 'Mon / Wed / Fri / Sat · 09:00, 16:30, 18:30',
    coachLead: 'Marcus Vance',
    outcomes: [
      'Rotational core power and lateral agility',
      'Balanced unilateral leg and shoulder strength',
      'Bulletproof work capacity for sport and daily life',
    ],
    equipment: ['30m Sprint Turf Track', 'Torque Tank Sleds', 'Heavy Sandbags & Kettlebells'],
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'basic',
    name: 'BASIC PLAN',
    tagline: 'Essential floor access for disciplined independent training.',
    monthlyPrice: 59,
    annualPrice: 47,
    features: [
      'Gym access',
      'Basic equipment access',
      'Locker facility',
      'Monthly membership',
    ],
    ctaLabel: 'Choose Plan',
  },
  {
    id: 'pro',
    name: 'PRO PLAN',
    tagline: 'Complete coaching classes, assessments, and nutrition guidance.',
    monthlyPrice: 99,
    annualPrice: 79,
    featured: true,
    features: [
      'Everything in Basic',
      'Group fitness classes',
      'Personal fitness assessment',
      'Nutrition guidance',
    ],
    ctaLabel: 'Choose Plan',
  },
  {
    id: 'elite',
    name: 'ELITE PLAN',
    tagline: 'Private coaching sessions, bespoke programming, and priority access.',
    monthlyPrice: 169,
    annualPrice: 135,
    features: [
      'Everything in Pro',
      'Personal trainer sessions',
      'Customized training program',
      'Priority booking',
    ],
    ctaLabel: 'Choose Plan',
  },
];

export const TRAINERS: TrainerProfile[] = [
  {
    id: 'elena-rostova',
    name: 'Elena Rostova',
    role: 'Head of Strength & Performance',
    specialization: 'Powerlifting & Biomechanics',
    experienceYears: 9,
    bio: 'Former national collegiate weightlifting finalist specializing in barbell mechanics and sustainable strength cycles.',
    image: TRAINER_PORTRAIT_IMAGE,
    imagePosition: 'center top',
    accentInitials: 'ER',
    certifications: 'CSCS · USAW Level 2',
    socials: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
      twitter: 'https://x.com',
    },
  },
  {
    id: 'marcus-vance',
    name: 'Marcus Vance',
    role: 'Senior Strength Coach',
    specialization: 'Strength & Hypertrophy',
    experienceYears: 11,
    bio: 'Builds resilient physiques through progressive overload, tempo control, and strict movement execution.',
    image: STRENGTH_IMAGE,
    imagePosition: 'center 20%',
    accentInitials: 'MV',
    certifications: 'NSCA-CPT · FRCms',
    socials: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
      twitter: 'https://x.com',
    },
  },
  {
    id: 'devon-brooks',
    name: 'Devon Brooks',
    role: 'Conditioning Director',
    specialization: 'CrossFit & Metabolic Conditioning',
    experienceYears: 8,
    bio: 'Designs high-output metabolic intervals and Olympic barbell conditioning blocks for competitive and everyday athletes.',
    image: CROSSFIT_IMAGE,
    imagePosition: 'center 15%',
    accentInitials: 'DB',
    certifications: 'CF-L3 · Precision Nutrition L1',
    socials: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
      twitter: 'https://x.com',
    },
  },
  {
    id: 'sora-takahashi',
    name: 'Sora Takahashi',
    role: 'Mobility & Recovery Lead',
    specialization: 'Yoga, Flexibility & Breathwork',
    experienceYears: 7,
    bio: 'Integrates athletic vinyasa flow, articular mobility, and nervous-system recovery for peak longevity.',
    image: YOGA_IMAGE,
    imagePosition: 'center 20%',
    accentInitials: 'ST',
    certifications: 'E-RYT 500 · Kinstretch',
    socials: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
      twitter: 'https://x.com',
    },
  },
];

export const TRANSFORMATIONS: TransformationStory[] = [
  {
    id: 't1',
    memberName: 'Daniel Mercer',
    program: 'Pro Plan · Strength & Nutrition',
    timeframe: '16 Weeks',
    metricOutcome: '-14 kg Fat Loss · +5.5 kg Lean Mass',
    beforeSummary: '98 kg · Chronic lower-back stiffness and stalled desk-bound energy.',
    afterSummary: '89.5 kg · 190 kg deadlift PR and consistent 5:30 AM training cadence.',
    beforeStat: '26% Body Fat',
    afterStat: '14% Body Fat',
    quote:
      'IRONCORE replaced guesswork with an exact blueprint. Every workout had clear targets and coaching eyes on my form.',
    rating: 5,
  },
  {
    id: 't2',
    memberName: 'Nadia Patel',
    program: 'Elite Plan · Personal Training & Yoga',
    timeframe: '20 Weeks',
    metricOutcome: '+42% Squat Strength · Pain-Free Mobility',
    beforeSummary: 'Post-marathon knee instability and inconsistent upper-body strength.',
    afterSummary: 'Pain-free pistol squats, 8 strict pull-ups, and sub-20 5K pace.',
    beforeStat: '155 lb Back Squat',
    afterStat: '220 lb Back Squat',
    quote:
      'Pairing heavy barbell days with guided mobility changed how I move inside and outside the gym.',
    rating: 5,
  },
  {
    id: 't3',
    memberName: 'Kieran Alvarez',
    program: 'Pro Plan · CrossFit & Conditioning',
    timeframe: '12 Weeks',
    metricOutcome: '-18 bpm Resting HR · +32% Work Capacity',
    beforeSummary: 'Fatigued after 10 minutes of intervals with zero structured warm-up.',
    afterSummary: 'Completed first regional conditioning benchmark Rx in 14:40.',
    beforeStat: '74 bpm Resting HR',
    afterStat: '56 bpm Resting HR',
    quote:
      'The community pushes you without ego, and the coaches scale every movement intelligently so you progress safely.',
    rating: 5,
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rev-1',
    name: 'Hannah Lindqvist',
    role: 'Architect · Member since 2023',
    plan: 'Elite Plan',
    rating: 5,
    outcomeMetric: '+35 kg Deadlift in 4 Months',
    quote:
      'Walking into IRONCORE at 6 AM feels like stepping into a private athletic sanctuary. Zero crowding, calibrated steel, and coaches who genuinely know your training history.',
  },
  {
    id: 'rev-2',
    name: 'Julian Vance-Carter',
    role: 'Surgical Resident · Member since 2024',
    plan: 'Pro Plan',
    rating: 5,
    outcomeMetric: '-11 kg in 14 Weeks',
    quote:
      'With unpredictable hospital shifts, I needed structured nutrition guidance and efficient 50-minute sessions. The Pro Plan kept me accountable without burning me out.',
  },
  {
    id: 'rev-3',
    name: 'Priya Nair',
    role: 'Product Lead · Member since 2022',
    plan: 'Pro Plan',
    rating: 5,
    outcomeMetric: '3-Year Streak · Zero Injuries',
    quote:
      'Most gyms force you to pick between heavy lifting or mindful recovery. Here, the strength bay and the amber-lit mobility studio live under one roof.',
  },
  {
    id: 'rev-4',
    name: 'Trevor Callahan',
    role: 'Endurance Cyclist · Member since 2024',
    plan: 'Basic Plan',
    rating: 5,
    outcomeMetric: '+18% Peak Sprint Power',
    quote:
      'Even on the Basic Plan, the equipment caliber and locker rooms outclass every club in the district. Clean, quiet, and built for serious work.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Main Strength & Rig Floor',
    category: 'Gym Interior',
    caption: '12 matte-black power racks under recessed linear architectural lighting.',
    image: HERO_IMAGE,
    imagePosition: 'center center',
    spanClass: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'g2',
    title: 'Custom Dumbbell Vault',
    category: 'Weight Area',
    caption: 'Precision-knurled dumbbells up to 65 kg paired with oak acoustic paneling.',
    image: ABOUT_INTERIOR_IMAGE,
    imagePosition: 'center center',
  },
  {
    id: 'g3',
    title: 'Deadlift & Barbell Platform',
    category: 'Weight Area',
    caption: 'Shock-absorbent lifting platforms with calibrated competition bumper plates.',
    image: STRENGTH_IMAGE,
    imagePosition: 'center center',
  },
  {
    id: 'g4',
    title: 'Metabolic Conditioning Bay',
    category: 'Cardio & Conditioning',
    caption: 'Battle ropes, sled turf, curved treadmills, and Concept2 ergometers.',
    image: CROSSFIT_IMAGE,
    imagePosition: 'center center',
  },
  {
    id: 'g5',
    title: 'Amber Cove Mobility Studio',
    category: 'Group & Studio',
    caption: 'Guided flexibility, breathwork, and small-group recovery sessions.',
    image: YOGA_IMAGE,
    imagePosition: 'center center',
  },
  {
    id: 'g6',
    title: '1-on-1 Coaching Assessment',
    category: 'Group & Studio',
    caption: 'Private biomechanics review and individualized session programming.',
    image: TRAINER_PORTRAIT_IMAGE,
    imagePosition: 'center 25%',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Can I tour the club or book a trial workout before choosing a plan?',
    answer:
      'Yes. Use any Join Now button or submit the contact form below to schedule a complimentary 60-minute facility tour and baseline movement session with a coach.',
  },
  {
    id: 'faq-2',
    question: 'Can I upgrade, downgrade, or pause my membership later?',
    answer:
      'All monthly memberships carry zero long-term lock-in. You can switch between Basic, Pro, and Elite tiers or pause for travel with 7 days notice prior to your billing date.',
  },
  {
    id: 'faq-3',
    question: 'What amenities are included in the locker rooms?',
    answer:
      'Every membership includes digital smart lockers, rain showers, organic grooming essentials, chilled eucalyptus towels, and filtered hydration stations.',
  },
  {
    id: 'faq-4',
    question: 'Do I need prior lifting experience to join Strength Training or CrossFit?',
    answer:
      'No prior barbell experience is required. Our Pro and Elite onboarding includes a personal fitness assessment so coaches scale weights and mechanics safely from day one.',
  },
  {
    id: 'faq-5',
    question: 'What are peak hours and how does priority booking work?',
    answer:
      'Peak floor windows are 06:30–08:30 and 17:30–19:30 on weekdays. Pro members book classes 7 days ahead, while Elite members receive 14-day priority booking and reserved rack windows.',
  },
];
