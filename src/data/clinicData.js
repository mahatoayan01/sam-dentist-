// =============================================================================
// SINGLE EDITABLE CLINIC DATA & COMPLIANCE SWITCHES FILE
// Dr. Sampat's Multispeciality Dental Clinic — Vidyavihar, Mumbai, India
// =============================================================================
// Edit clinic details, timings, treatments, dentists, image paths, and feature
// switches here without modifying page components.
//
// COMPLIANCE NOTE (INDIA — DCI / NDC Revised Code of Ethics Regulations, 2014):
// - Keep showReviews, showRating, showSmileGallery, showOffers, and
//   showDentistPhotos set to FALSE for India unless written legal advice from
//   the State Dental Council / NDC confirms otherwise.
// - When any switch is false, the corresponding section, nav link, heading,
//   route content, and schema.org property disappears completely.
// =============================================================================

export const SITE_SWITCHES = {
  demoMode: true,            // Shows "Demo preview, not the official website" banner + noindex
  showReviews: false,        // OFF for India (DCI/NDC Code of Ethics 2014)
  showRating: false,         // OFF for India (DCI/NDC Code of Ethics 2014)
  showSmileGallery: false,   // OFF for India (No before/after transformation photos)
  showOffers: false,         // OFF for India (No promotional offers or discounts)
  showDentistPhotos: false,  // OFF for India (Placeholders shown for all dentists)
  showVideoConsult: true,    // ON for demo; visibly tagged "Clinic to confirm before going live"
  videoConsultRequiresConfirmation: true,
};

export const CLINIC_INFO = {
  name: "Dr. Sampat's Multispeciality Dental Clinic",
  nameDevanagari: "डॉ. संपत'स मल्टीस्पेशलिटी डेंटल क्लिनिक",
  shortName: "Dr. Sampat's Dental",
  tagline: "Thoughtful, calm multispeciality dental care on the 8th floor in Vidyavihar West.",
  personality: "Multispeciality Dental Clinic",
  country: "India",
  state: "Maharashtra",
  city: "Mumbai",
  neighbourhood: "Vidyavihar West",
  address: {
    line1: "811, Skyline WealthSpace, C2, Nathani Rd",
    landmark: "Near SBI Vidyavihar Branch",
    locality: "Vidyavihar, Mumbai",
    region: "Maharashtra",
    postalCode: "400086",
    countryCode: "IN",
    plusCode: "3VJV+F5 Mumbai, Maharashtra",
    floorNote: "8th Floor, Office No. 811 (confirmed on clinic entrance notice)",
    formatted: "811, Skyline WealthSpace, C2, Nathani Rd, near SBI Vidyavihar Branch, Vidyavihar, Mumbai, Maharashtra 400086",
  },
  coordinates: {
    lat: 19.0811463,
    lng: 72.8929486,
  },
  phoneDisplay: "099301 12532",
  phoneIntl: "+91 99301 12532",
  phoneHref: "tel:+919930112532",
  whatsappNumber: "919930112532", // Placeholder note: clinic to confirm if WhatsApp is active on this number
  whatsappConfirmed: false,
  email: "placeholder-clinic-email@example.com", // Editable placeholder: not listed on Maps
  emailConfirmed: false,
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Dr.%20Sampat%27s%20Multispeciality%20Dental%20Clinic&query_place_id=ChIJc20894PI5zsRYykE0omx2fk",
  externalBookingUrl: "https://clinicia.com/calendar/book?u=saumilsampat",
  instagramHandle: "", // Editable placeholder: none listed on Google Maps
  instagramUrl: "",
  languages: "English, Hindi, Marathi (Placeholder: clinic to confirm exact languages)",
  languagesConfirmed: false,
  insuranceAccepted: "Placeholder: clinic to confirm accepted dental insurance / reimbursement documentation",
  insuranceConfirmed: false,
  equipmentNote: "Standard dental operatory chair with overhead arm light, delivery unit, suction/spittoon, split AC, glass partition, sink, and cabinetry (observed in Maps photo). Clinic to confirm diagnostic imaging and additional equipment.",
  amenities: [
    "Wheelchair-accessible entrance",
    "Restroom available",
    "Appointments recommended / required",
    "Credit cards, Debit cards, Google Pay & NFC mobile payments",
  ],
  timings: [
    { day: "Monday", hours: "10:00 AM – 9:00 PM", open24: "10:00", close24: "21:00" },
    { day: "Tuesday", hours: "10:00 AM – 9:00 PM", open24: "10:00", close24: "21:00" },
    { day: "Wednesday", hours: "10:00 AM – 9:00 PM", open24: "10:00", close24: "21:00" },
    { day: "Thursday", hours: "10:00 AM – 9:00 PM", open24: "10:00", close24: "21:00" },
    { day: "Friday", hours: "10:00 AM – 9:00 PM", open24: "10:00", close24: "21:00" },
    { day: "Saturday", hours: "10:00 AM – 9:00 PM", open24: "10:00", close24: "21:00" },
    { day: "Sunday", hours: "10:00 AM – 2:00 PM", open24: "10:00", close24: "14:00" },
  ],
  timingsSummary: "Mon–Sat: 10 AM – 9 PM · Sun: 10 AM – 2 PM",
  timingsVerified: true,
  emergencyNumbers: [
    { number: "112", label: "National Emergency Response System (India, 24/7 unified police, fire & medical)" },
    { number: "108", label: "Emergency Medical Services / Ambulance (toll-free across Maharashtra & most Indian states)" },
  ],
  bookingSlotsWeekday: [
    "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
    "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM",
    "05:00 PM", "05:30 PM", "06:00 PM", "06:30 PM", "07:00 PM", "07:30 PM", "08:00 PM", "08:30 PM",
  ],
  bookingSlotsSunday: [
    "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM",
  ],
};

// All local image paths live here. Every file begins with "dr-sampats-multispeciality-dental-clinic-".
// Every non-clinic photo is explicitly labelled "Sample image" across the site.
export const CLINIC_IMAGES = {
  hero: {
    src: "/images/dr-sampats-multispeciality-dental-clinic-hero-lounge.jpg",
    alt: "Warm minimalist lounge interior with beige vertical panels and ambient lighting (sample image, not the clinic's own premises)",
    label: "Sample image",
    caption: "Architectural calm interior inspiration — replace with the clinic's own reception photograph before going live.",
    source: "Unsplash (free license)",
  },
  operatory: {
    src: "/images/dr-sampats-multispeciality-dental-clinic-operatory-chair.jpg",
    alt: "Clean modern dental clinic room with empty dental chair and natural light (sample image)",
    label: "Sample image",
    caption: "Sample operatory view — replace with Dr. Sampat's own 8th-floor operatory photograph from Google Maps.",
    source: "Unsplash (free license)",
  },
  operatoryAlt: {
    src: "/images/dr-sampats-multispeciality-dental-clinic-dental-suite.jpg",
    alt: "Bright modern dental treatment suite with dental chair and cabinetry (sample image)",
    label: "Sample image",
    caption: "Sample clinical suite — replace with verified clinic interior photography.",
    source: "Unsplash (free license)",
  },
  waitingLounge: {
    src: "/images/dr-sampats-multispeciality-dental-clinic-waiting-area.jpg",
    alt: "Minimalist indoor waiting lounge with neutral seating and clean architectural lines (sample image)",
    label: "Sample image",
    caption: "Sample waiting area — clinic's actual waiting area features a dark wooden bench with beige cushions and cream walls.",
    source: "Unsplash (free license)",
  },
  consultation: {
    src: "/images/dr-sampats-multispeciality-dental-clinic-consultation-room.jpg",
    alt: "Warm minimalist office space with wooden chairs and calm natural lighting (sample image)",
    label: "Sample image",
    caption: "Sample consultation room — clinic's actual desk displays a framed Indian Dental Association certificate.",
    source: "Unsplash (free license)",
  },
  oralCare: {
    src: "/images/dr-sampats-multispeciality-dental-clinic-oral-care.jpg",
    alt: "Bamboo toothbrushes resting neatly in a white ceramic holder (sample image)",
    label: "Sample image",
    caption: "Daily oral hygiene education illustration photograph.",
    source: "Unsplash (free license)",
  },
  dentalTools: {
    src: "/images/dr-sampats-multispeciality-dental-clinic-instruments.jpg",
    alt: "Clean dental examination mirrors and hand instruments arranged on a tray (sample image)",
    label: "Sample image",
    caption: "Sample instrument tray — replace with clinic's own sterilisation area photo after clinic confirmation.",
    source: "Unsplash (free license)",
  },
  hygienePrep: {
    src: "/images/dr-sampats-multispeciality-dental-clinic-daily-hygiene.jpg",
    alt: "Minimalist bamboo toothbrush and toothpaste preparation on a neutral surface (sample image)",
    label: "Sample image",
    caption: "Educational hygiene visual for patient guide and draft health tips.",
    source: "Unsplash (free license)",
  },
};

export const CLINIC_TOUR_ITEMS = [
  {
    id: "tour-reception",
    title: "Reception & Waiting Lounge",
    actualDescription: "Observed on Maps: White-framed glass entrance door opening onto a dark wooden bench with beige cushion, pillows, and cream grooved walls.",
    image: CLINIC_IMAGES.waitingLounge,
  },
  {
    id: "tour-operatory",
    title: "Operatory & Dental Suite",
    actualDescription: "Observed on Maps: White dental unit with dark brown upholstered chair, overhead arm light, delivery unit, suction/spittoon, split AC, glass partition, and lower cabinetry.",
    image: CLINIC_IMAGES.operatory,
  },
  {
    id: "tour-consultation",
    title: "Consultation Desk",
    actualDescription: "Observed on Maps: Dark wood desk, brown chair, warm cream wall, recessed shelving, pendant lamp, and a framed Indian Dental Association (IDA) certificate.",
    image: CLINIC_IMAGES.consultation,
  },
  {
    id: "tour-hygiene",
    title: "Instruments & Preparation",
    actualDescription: "Placeholder: Clinic to supply verified photograph of sterilisation protocol and autoclave area before going live.",
    image: CLINIC_IMAGES.dentalTools,
  },
];

// Dentists: Only Dr. Saumil Chetan Sampat is publicly named (Dr. Saumil on Maps + IDA certificate + public directories).
// Qualifications & MSDC reg. no. from public listings carry a "Clinic to confirm" note.
// Associate/visiting specialists use clear editable placeholders — never invented.
export const DENTISTS = [
  {
    id: "dr-saumil-sampat",
    name: "Dr. Saumil Chetan Sampat",
    role: "Lead Dentist · Prosthodontist & Implantologist",
    qualifications: "BDS, MDS (Prosthodontics and Crown & Bridge), Certificate in Oral Implantology — Clinic to confirm",
    registration: "Maharashtra State Dental Council (MSDC) Reg. No.: A-18067 — Clinic to confirm",
    memberships: "Indian Dental Association (IDA certificate visible in clinic office photo); Indian Prosthodontic Society (IPS — clinic to confirm)",
    bio: "Public directory listings identify Dr. Saumil Chetan Sampat as the lead practitioner at Dr. Sampat's Multispeciality Dental Clinic, focusing on prosthodontics, restorative crowns and bridges, and dental implant care. Please confirm exact academic titles, affiliations, and clinical biography with the clinic before launch.",
    photo: null, // Kept null while showDentistPhotos is false
    isConfirmedName: true,
    needsClinicVerification: true,
  },
  {
    id: "specialist-endodontist",
    name: "Visiting / Associate Specialist — Name to be added",
    role: "Endodontics & Restorative Dentistry (Placeholder)",
    qualifications: "Editable placeholder: add verified BDS / MDS qualification",
    registration: "Editable placeholder: add State Dental Council registration number",
    memberships: "Editable placeholder: add verified professional memberships",
    bio: "Multispeciality clinics typically coordinate care with visiting specialists. Replace this card with verified practitioner details or remove it if not applicable.",
    photo: null,
    isConfirmedName: false,
    needsClinicVerification: true,
  },
  {
    id: "specialist-orthodontist",
    name: "Visiting / Associate Specialist — Name to be added",
    role: "Orthodontics / Paediatric Care (Placeholder)",
    qualifications: "Editable placeholder: add verified BDS / MDS qualification",
    registration: "Editable placeholder: add State Dental Council registration number",
    memberships: "Editable placeholder: add verified professional memberships",
    bio: "Editable placeholder for an additional team member. Do not publish unverified names or qualifications.",
    photo: null,
    isConfirmedName: false,
    needsClinicVerification: true,
  },
];

// All 12 treatments selected from the allowed list.
// Confirmation status reflects public listings & Maps review topic chips vs. unconfirmed items.
// Any treatment NOT explicitly listed by the clinic carries confirmed: false and displays "Sample: confirm with clinic".
export const TREATMENTS = [
  {
    slug: "check-up-and-cleaning",
    index: "01",
    name: "Check-up & Cleaning",
    category: "Preventive",
    confirmed: false,
    diagramKey: "preventive",
    shortDesc: "Routine oral examination, plaque and tartar removal, and tailored daily hygiene guidance.",
    whatItIs: "A routine dental check-up evaluates the teeth, gums, bite, and soft tissues of the mouth. Professional cleaning (scaling and polishing) removes hardened plaque (tartar) and surface deposits that home brushing cannot clear.",
    whoItsFor: "Adults, teenagers, and children visiting for regular preventive maintenance, gum freshness, or an initial dental assessment before planning other care.",
    steps: [
      "Brief discussion of dental history and any areas of concern.",
      "Visual examination of teeth, existing restorations, and gum margins.",
      "Gentle removal of plaque and tartar deposits using ultrasonic or hand instruments.",
      "Polishing of tooth surfaces and home brushing/interdental care review.",
    ],
    visitsNeeded: "Usually 1 visit (approximately 30–45 minutes), depending on build-up.",
    aftercare: "Avoid very hot, cold, or strongly pigmented foods for a few hours if gums feel tender. Resume twice-daily soft brushing and daily interdental cleaning.",
    risks: "Temporary mild gum sensitivity or slight bleeding for a day or two after cleaning. Existing deep sensitivity may be noticed once tartar is removed.",
    fee: null,
  },
  {
    slug: "fillings",
    index: "02",
    name: "Fillings",
    category: "Restorative",
    confirmed: true,
    diagramKey: "crown",
    shortDesc: "Tooth-coloured restorative fillings designed to repair minor decay, chips, or worn enamel.",
    whatItIs: "Dental fillings restore teeth affected by cavities or small structural chips. After removing softened decay, the dentist fills and shapes the space with a restorative material to protect the tooth and restore normal biting contact.",
    whoItsFor: "Patients with early-to-moderate tooth decay, chipped tooth edges, worn biting surfaces, or older fillings that need replacement.",
    steps: [
      "Clinical assessment and discussion of restorative material options.",
      "Local numbing where clinically required for comfort.",
      "Careful cleaning and preparation of the affected area.",
      "Layered placement, shaping, curing, and bite adjustment of the filling.",
    ],
    visitsNeeded: "Usually 1 visit for routine restorations.",
    aftercare: "Wait until any numbness wears off before chewing on that side. Temporary sensitivity to temperature can settle over a few days; contact the clinic if the bite feels high.",
    risks: "Mild post-procedure sensitivity, gradual wear or staining over time, or the possibility of deeper decay later requiring further treatment such as root canal care.",
    fee: null,
  },
  {
    slug: "root-canal",
    index: "03",
    name: "Root Canal Treatment",
    category: "Restorative",
    confirmed: true,
    diagramKey: "implant",
    shortDesc: "Treatment to clean, disinfect, and seal the inner canal system of an inflamed or infected tooth.",
    whatItIs: "Root canal treatment (endodontic therapy) addresses infection or inflammation inside the pulp chamber and roots of a tooth. The goal is to retain the natural tooth structure while clearing bacteria and sealing the canals.",
    whoItsFor: "Patients with deep decay reaching the nerve, a cracked tooth, prolonged sensitivity, or a tooth previously treated that needs re-treatment.",
    steps: [
      "Clinical exam and necessary dental imaging (clinic to confirm imaging setup).",
      "Local numbing and isolation of the tooth.",
      "Cleaning and shaping of the internal root canals.",
      "Biocompatible filling and sealing of the canals, followed by a restorative filling or crown if advised.",
    ],
    visitsNeeded: "1 to 3 visits depending on canal anatomy, infection, or whether it is a re-treatment.",
    aftercare: "Avoid biting hard foods on the treated tooth until the final restoration or crown is placed. Maintain gentle brushing and attend follow-up visits.",
    risks: "Mild post-visit soreness, flare-up of existing infection, curved or hidden canal anatomy, instrument fatigue, or re-infection requiring further care.",
    fee: null,
  },
  {
    slug: "extraction",
    index: "04",
    name: "Tooth Extraction",
    category: "Surgical",
    confirmed: false,
    diagramKey: "implant",
    shortDesc: "Planned removal of teeth that cannot be reliably restored, with clear healing guidance.",
    whatItIs: "Extraction is the controlled removal of a tooth from its socket when restorative options are no longer feasible, or when an impacted or severely damaged tooth poses ongoing risk to surrounding tissues.",
    whoItsFor: "Patients with severely decayed, fractured, mobile, or problematic teeth where preservation is not clinically practical.",
    steps: [
      "Clinical evaluation and review of medical history and medications.",
      "Local anaesthesia to numb the area thoroughly.",
      "Careful loosening and removal of the tooth.",
      "Placement of sterile gauze and written post-extraction care instructions.",
    ],
    visitsNeeded: "1 visit for the procedure, with a follow-up check if sutures are placed.",
    aftercare: "Keep gentle pressure on gauze as directed, avoid spitting or straws for 24 hours, choose soft cool foods, and refrain from smoking during initial healing.",
    risks: "Swelling, bruising, temporary jaw stiffness, bleeding, dry socket, or proximity to neighbouring roots, nerves, or sinus structures (discussed beforehand).",
    fee: null,
  },
  {
    slug: "crowns-and-bridges",
    index: "05",
    name: "Crowns & Bridges",
    category: "Prosthodontics",
    confirmed: true,
    diagramKey: "crown",
    shortDesc: "Custom-fitted caps and fixed bridges crafted to protect weakened teeth or span a gap.",
    whatItIs: "A dental crown covers and reinforces a tooth that is heavily restored, fractured, or root-canal treated. A bridge joins custom crowns to adjacent teeth or implants to fill the space left by missing teeth.",
    whoItsFor: "Patients needing structural protection after root canal care, replacement of worn crowns, or a fixed option for one or more missing teeth.",
    steps: [
      "Examination, shade matching, and discussion of ceramic or metal-ceramic options.",
      "Conservative shaping of the supporting tooth or teeth and impression/scan.",
      "Placement of a temporary crown or bridge while the lab fabricates the final piece.",
      "Trial fit, bite verification, and cementation of the final restoration.",
    ],
    visitsNeeded: "Typically 2 to 3 visits spaced over 1–2 weeks.",
    aftercare: "Brush normally and clean carefully around the gumline and beneath bridge spans using floss threaders or interdental brushes.",
    risks: "Temporary sensitivity, chipping of ceramic under heavy biting forces, loosening over time, or decay around supporting tooth margins if hygiene lapses.",
    fee: null,
  },
  {
    slug: "dentures",
    index: "06",
    name: "Dentures",
    category: "Prosthodontics",
    confirmed: true,
    diagramKey: "crown",
    shortDesc: "Removable complete, partial, or implant-retained dentures tailored for everyday chewing and speech.",
    whatItIs: "Dentures are custom-made removable appliances replacing several or all missing teeth in an arch. Depending on bone support and preference, they may rest on the gums, clasp to existing teeth, or connect to implants.",
    whoItsFor: "Patients missing multiple teeth or full arches seeking an adaptable, maintainable replacement option.",
    steps: [
      "Oral assessment and discussion of removable vs. implant-retained choices.",
      "Primary and final impressions along with jaw relation measurements.",
      "Wax trial fitting to verify tooth position, speech, and comfort.",
      "Delivery of the finished denture and scheduled adjustment visits.",
    ],
    visitsNeeded: "Usually 4 to 5 visits to achieve a careful, comfortable fit.",
    aftercare: "Remove and clean dentures daily with a soft brush and mild cleanser, soak overnight as advised, and keep gums and any remaining teeth clean.",
    risks: "Initial fullness, mild sore spots during adaptation, gradual changes in jawbone fit over years requiring relining, or breakage if dropped.",
    fee: null,
  },
  {
    slug: "implants",
    index: "07",
    name: "Dental Implants",
    category: "Prosthodontics",
    confirmed: true,
    diagramKey: "implant",
    shortDesc: "Titanium or ceramic root replacements supporting single crowns, bridges, or stabilised dentures.",
    whatItIs: "A dental implant is a small biocompatible post placed into the jawbone to serve as an artificial tooth root. After healing, a custom abutment and crown, bridge, or denture is attached above the gumline.",
    whoItsFor: "Adults with one or more missing teeth and adequate bone volume (or suitable grafting options), assessed individually during consultation.",
    steps: [
      "Comprehensive clinical evaluation and imaging to review bone quality.",
      "Treatment planning including timeline, restoration type, and informed consent.",
      "Surgical placement of the implant post under appropriate anaesthesia.",
      "Healing period allowing bone integration, followed by placement of the custom crown or prosthesis.",
    ],
    visitsNeeded: "Multiple visits spread across several months (exact timeline depends on individual healing).",
    aftercare: "Follow post-surgical soft diet and hygiene instructions closely. Long-term care includes regular brushing, interdental cleaning, and periodic check-ups.",
    risks: "Temporary swelling or soreness, infection, failure to integrate with bone, sinus or nerve proximity, or mechanical loosening of screws or crowns over time.",
    fee: null,
  },
  {
    slug: "braces-and-aligners",
    index: "08",
    name: "Braces & Aligners",
    category: "Orthodontics",
    confirmed: true,
    diagramKey: "aligners",
    shortDesc: "Fixed brackets or clear removable aligner plans to gently guide tooth position and bite balance.",
    whatItIs: "Orthodontic treatment gradually moves crowded, spaced, or misaligned teeth into more functional and balanced positions using either fixed braces (metal or ceramic) or sequential clear aligner trays.",
    whoItsFor: "Children, teens, and adults with crowding, gaps, crossbites, overbites, or shifting teeth after previous orthodontics.",
    steps: [
      "Assessment of teeth, jaw alignment, and oral health readiness.",
      "Records (impressions/scans and planning) to map gradual tooth movement.",
      "Fitting of braces or delivery of the first set of clear aligners.",
      "Periodic review visits, followed by retainers to help maintain results.",
    ],
    visitsNeeded: "Regular review visits every 4–8 weeks throughout treatment (duration varies by case).",
    aftercare: "Clean thoroughly around brackets or aligner trays after meals. Wear retainers as instructed after active treatment concludes.",
    risks: "Temporary pressure or mild cheek irritation after adjustments, risk of enamel decalcification if hygiene lapses, root shortening in rare cases, or relapse without retainers.",
    fee: null,
  },
  {
    slug: "whitening",
    index: "09",
    name: "Teeth Whitening",
    category: "Cosmetic",
    confirmed: false,
    diagramKey: "preventive",
    shortDesc: "Supervised brightening assessment for natural tooth enamel (results vary by individual shade).",
    whatItIs: "Professional teeth whitening uses regulated bleaching agents under dental supervision to lighten surface and intrinsic stains on natural teeth. It does not change the shade of crowns, veneers, or existing fillings.",
    whoItsFor: "Adults with healthy teeth and gums wishing to lighten extrinsic staining from tea, coffee, or ageing after a dental check-up.",
    steps: [
      "Dental check-up to confirm gums and enamel are healthy prior to whitening.",
      "Baseline shade recording and cleaning if required.",
      "Protected application of whitening gel (in-clinic or dentist-guided home trays).",
      "Post-care advice to minimise temporary sensitivity and staining.",
    ],
    visitsNeeded: "1 clinic visit or guided take-home protocol over 1–2 weeks.",
    aftercare: "Avoid heavily coloured beverages and tobacco for 24–48 hours. Use a gentle desensitising toothpaste if mild sensitivity occurs.",
    risks: "Temporary tooth sensitivity, minor gum irritation, uneven lightening around existing restorations, and natural shade regression over time.",
    fee: null,
  },
  {
    slug: "veneers",
    index: "10",
    name: "Dental Veneers",
    category: "Cosmetic",
    confirmed: false,
    diagramKey: "crown",
    shortDesc: "Thin custom ceramic or composite facings bonded to front surfaces of selected teeth.",
    whatItIs: "Veneers are thin layered shells placed on the visible front surface of teeth to address minor chipping, stubborn discolouration, small gaps, or uneven tooth proportions while aiming to keep preparation conservative.",
    whoItsFor: "Adults with healthy gums and sufficient enamel who have discussed both conservative options (bonding/whitening/aligners) and veneers with a dentist.",
    steps: [
      "Consultation, bite evaluation, and discussion of realistic outcomes.",
      "Conservative preparation of selected tooth surfaces where required.",
      "Impressions or scans for custom ceramic fabrication (or direct composite layering).",
      "Trial placement and adhesive bonding once fit and shade are confirmed.",
    ],
    visitsNeeded: "Usually 2 to 3 visits for ceramic veneers; 1 visit for direct composite veneers.",
    aftercare: "Avoid biting directly into hard objects or using front teeth as tools. Consider a nightguard if teeth grinding is present.",
    risks: "Enamel preparation is generally irreversible for ceramic veneers. Risks include temporary sensitivity, chipping, debonding, or eventual replacement over years.",
    fee: null,
  },
  {
    slug: "gum-care",
    index: "11",
    name: "Gum Care",
    category: "Preventive",
    confirmed: false,
    diagramKey: "preventive",
    shortDesc: "Assessment and supportive management for bleeding gums, gingivitis, and periodontal health.",
    whatItIs: "Gum care (periodontal therapy) focuses on reducing inflammation and bacterial plaque around and beneath the gumline to protect the bone and ligaments that support your teeth.",
    whoItsFor: "Patients noticing bleeding while brushing, swollen or tender gums, persistent bad breath, gum recession, or loose teeth.",
    steps: [
      "Gentle probing and recording of gum pocket depths and plaque levels.",
      "Thorough cleaning above and, where indicated, beneath the gumline.",
      "Tailored instruction on brushing angle, floss, and interdental brushes.",
      "Scheduled recall review to monitor gum stability.",
    ],
    visitsNeeded: "1 to 2 visits initially, followed by periodic maintenance reviews.",
    aftercare: "Keep gums gently clean even if tender for a day or two. Avoid tobacco products, which slow gum healing and increase periodontal risk.",
    risks: "Temporary gum sensitivity, mild shrinkage of swollen gums revealing small spaces between teeth, or need for ongoing specialist care in advanced cases.",
    fee: null,
  },
  {
    slug: "childrens-dentistry",
    index: "12",
    name: "Children's Dentistry",
    category: "Paediatric",
    confirmed: true,
    diagramKey: "aligners",
    shortDesc: "Calm, age-appropriate check-ups, habit guidance, and preventive care for growing smiles.",
    whatItIs: "Children's dentistry supports oral health from the eruption of early milk teeth through adolescence, emphasising gentle acclimatisation, cavity prevention, fluoride guidance, and monitoring jaw growth.",
    whoItsFor: "Infants, young children, and school-age kids for first visits, routine check-ups, preventive sealants, or cavity management.",
    steps: [
      "Unhurried welcome and parent/guardian conversation to build comfort.",
      "Gentle visual check of milk and emerging permanent teeth.",
      "Preventive cleaning, dietary/brushing coaching, or treatment discussion as needed.",
      "Clear written follow-up guidance for parents.",
    ],
    visitsNeeded: "Routine check-ups every 6 months, or as individually advised.",
    aftercare: "Supervise brushing twice daily using a pea-sized or rice-grain smear of fluoride toothpaste appropriate to the child's age.",
    risks: "Mild worry during early visits (addressed patiently); untreated milk-tooth decay can affect comfort and emerging adult teeth.",
    fee: null,
  },
];

// Non-diagnostic "What brings you in?" shortcuts on Home
export const BRING_YOU_IN_SHORTCUTS = [
  {
    id: "toothache",
    label: "Toothache",
    note: "Explore restorative options",
    treatmentSlug: "root-canal",
    secondarySlug: "fillings",
  },
  {
    id: "bleeding-gums",
    label: "Bleeding gums",
    note: "Explore preventive & gum care",
    treatmentSlug: "gum-care",
    secondarySlug: "check-up-and-cleaning",
  },
  {
    id: "crooked-teeth",
    label: "Crooked teeth",
    note: "Explore braces & aligners",
    treatmentSlug: "braces-and-aligners",
    secondarySlug: "check-up-and-cleaning",
  },
  {
    id: "missing-tooth",
    label: "Missing tooth",
    note: "Explore implants, bridges & dentures",
    treatmentSlug: "implants",
    secondarySlug: "crowns-and-bridges",
  },
  {
    id: "whiter-smile",
    label: "Whiter smile",
    note: "Explore brightening & veneers",
    treatmentSlug: "whitening",
    secondarySlug: "veneers",
  },
  {
    id: "childs-first-visit",
    label: "Child's first visit",
    note: "Explore children's dentistry",
    treatmentSlug: "childrens-dentistry",
    secondarySlug: "check-up-and-cleaning",
  },
];

export const VISIT_STEPS = [
  {
    step: "01",
    title: "Request a convenient time",
    body: "Call 099301 12532 or send a booking request online. Nothing is confirmed until our reception team replies with your slot.",
  },
  {
    step: "02",
    title: "Calm conversation & exam",
    body: "Meet the dentist at our 8th-floor Skyline WealthSpace clinic to discuss your priorities without rushing or sales pressure.",
  },
  {
    step: "03",
    title: "Clear options & timeline",
    body: "We explain suitable care pathways, expected visits, and aftercare plainly so you can decide comfortably at your own pace.",
  },
  {
    step: "04",
    title: "Follow-up & preventive care",
    body: "Receive straightforward written aftercare instructions and sensible recall timing to keep teeth and gums steady long term.",
  },
];

export const HYGIENE_STANDARDS = [
  {
    id: "hygiene-1",
    title: "Instrument Sterilisation Protocol",
    status: "Sample: confirm with clinic",
    detail: "Placeholder: Clinic to confirm autoclave class (e.g., B-class vacuum autoclave), indicator strip logging, and pouched storage workflow before publishing.",
  },
  {
    id: "hygiene-2",
    title: "Single-Use Disposables",
    status: "Sample: confirm with clinic",
    detail: "Placeholder: Clinic to verify which items are strictly single-use per patient (such as suction tips, gloves, masks, and barrier sleeves).",
  },
  {
    id: "hygiene-3",
    title: "Surface & Chair Disinfection",
    status: "Sample: confirm with clinic",
    detail: "Placeholder: Clinic to confirm medical-grade surface wiping between appointments and daily dental unit waterline maintenance.",
  },
  {
    id: "hygiene-4",
    title: "Hand Hygiene & Protective Wear",
    status: "Sample: confirm with clinic",
    detail: "Placeholder: Clinic to confirm clinical team PPE standards and hand-hygiene protocol.",
  },
];

// 4 Educational Health Articles — ALL clearly marked "Draft: to be reviewed by the dentist"
export const HEALTH_ARTICLES = [
  {
    slug: "preparing-for-your-first-dental-visit",
    category: "Patient Guide",
    readTime: "4 min read",
    draftLabel: "Draft: to be reviewed by the dentist",
    datePlaceholder: "Draft article",
    title: "Preparing for your first dental visit as an adult",
    summary: "What to bring, what happens during an unhurried first check-up, and simple questions you can ask your dentist.",
    image: CLINIC_IMAGES.consultation,
    sections: [
      {
        heading: "Keep it simple before you arrive",
        body: "Bring a list of any regular medicines you take and note down any previous dental records or radiographs if you have them handy. There is no need to know dental terms—plain language always works well.",
      },
      {
        heading: "Expect a conversation first",
        body: "A first appointment usually centres on listening, examining the teeth and gums visually, and talking through findings clearly. Any treatment options and visit timelines can be considered before deciding how to proceed.",
      },
      {
        heading: "Helpful questions to ask",
        body: "Consider asking which findings are urgent versus optional, how many visits an option typically takes, what aftercare looks like, and what preventive habits help most between check-ups.",
      },
    ],
  },
  {
    slug: "everyday-care-for-bleeding-gums",
    category: "Gum Health",
    readTime: "3 min read",
    draftLabel: "Draft: to be reviewed by the dentist",
    datePlaceholder: "Draft article",
    title: "Why gentle daily habits matter when gums feel tender",
    summary: "Practical brushing technique, interdental cleaning basics, and when it is worth booking an in-person gum check.",
    image: CLINIC_IMAGES.oralCare,
    sections: [
      {
        heading: "Soft bristles, steady pressure",
        body: "Scrubbing harder rarely cleans better and can irritate the gum margin. Using a soft-bristled brush angled gently toward the gumline with short strokes helps clear plaque without abrasion.",
      },
      {
        heading: "Spaces between teeth count",
        body: "Toothbrush bristles miss the tight contact areas between teeth. Floss or appropriately sized interdental brushes remove daily build-up where gum inflammation often starts.",
      },
      {
        heading: "When to arrange a check-up",
        body: "If bleeding continues for more than a week or is accompanied by swelling, loose teeth, or persistent discomfort, arrange an in-person examination so a dentist can check properly.",
      },
    ],
  },
  {
    slug: "understanding-crowns-bridges-and-implants",
    category: "Restorative Care",
    readTime: "5 min read",
    draftLabel: "Draft: to be reviewed by the dentist",
    datePlaceholder: "Draft article",
    title: "Comparing crowns, bridges, and implants in plain terms",
    summary: "A neutral overview of three common ways dentists protect damaged teeth or replace missing ones.",
    image: CLINIC_IMAGES.operatory,
    sections: [
      {
        heading: "Crowns protect an existing tooth",
        body: "When a tooth root is healthy and retained but the upper portion is weakened by decay or fracture, a crown fits over it to restore strength and chewing shape.",
      },
      {
        heading: "Bridges span a space using neighbours",
        body: "A fixed bridge joins a replacement tooth to crowns placed on neighbouring teeth. It avoids surgery but depends on the strength and hygiene of the supporting teeth.",
      },
      {
        heading: "Implants replace the root itself",
        body: "An implant acts as an independent foundation in the jawbone without reshaping adjacent teeth. Suitability depends on bone volume, overall health, and healing time assessed in clinic.",
      },
    ],
  },
  {
    slug: "childs-first-dental-check-up",
    category: "Children's Care",
    readTime: "4 min read",
    draftLabel: "Draft: to be reviewed by the dentist",
    datePlaceholder: "Draft article",
    title: "Making a child's first dental visit calm and predictable",
    summary: "How parents can introduce the idea of a dental visit naturally without creating unnecessary worry.",
    image: CLINIC_IMAGES.hygienePrep,
    sections: [
      {
        heading: "Keep descriptions light and factual",
        body: "Avoid saying words like 'it won't hurt' or sharing dramatic stories. Simply mention that the dentist will count their teeth and help keep them clean and strong.",
      },
      {
        heading: "Morning appointments often help",
        body: "Young children are usually more relaxed earlier in the day before tiredness sets in. Bringing a favourite small item can add familiarity.",
      },
      {
        heading: "Build routines at home",
        body: "Supervising twice-daily brushing with an age-appropriate amount of fluoride toothpaste and keeping sugary snacks to mealtimes builds steady habits early.",
      },
    ],
  },
];

export const FAQ_ITEMS = [
  {
    q: "Where exactly is Dr. Sampat's Multispeciality Dental Clinic located?",
    a: "We are at 811, Skyline WealthSpace, C2, Nathani Road, near SBI Vidyavihar Branch, Vidyavihar West, Mumbai, Maharashtra 400086 (8th floor). Plus code: 3VJV+F5 Mumbai, Maharashtra.",
  },
  {
    q: "What are the clinic's opening hours?",
    a: "Monday to Saturday: 10:00 AM to 9:00 PM. Sunday: 10:00 AM to 2:00 PM. Appointments are recommended and required in advance.",
  },
  {
    q: "Is the building wheelchair accessible?",
    a: "Yes. Google Maps lists a wheelchair-accessible entrance and a restroom at the premises.",
  },
  {
    q: "What payment methods are accepted?",
    a: "Credit cards, debit cards, Google Pay, and NFC mobile payments are listed as accepted on the clinic's Google Maps profile. Please confirm fee estimates directly with the clinic during your consultation.",
  },
  {
    q: "Does the online booking form immediately confirm my slot?",
    a: "No. Submitting the booking form opens a pre-filled WhatsApp or email request. Your appointment is only confirmed once the clinic team replies directly.",
  },
  {
    q: "Is a video consultation suitable for a toothache emergency?",
    a: "No. Video consultations are only for initial discussions, second opinions, braces check-ins, or follow-ups. For facial swelling affecting breathing or swallowing, uncontrolled bleeding, or a serious face or jaw injury, seek emergency medical care immediately (dial 112 or 108 in India).",
  },
  {
    q: "Are online treatment fees or insurance partnerships listed here?",
    a: "No fees or insurance tie-ups were listed on Google Maps. Please contact 099301 12532 directly to ask about consultation charges and any documentation needed for reimbursement.",
  },
];

// Educational Instagram posts placeholder (no Instagram link found on Maps)
export const INSTAGRAM_PLACEHOLDERS = [
  {
    id: "ig-1",
    topic: "Brushing Technique",
    title: "2 minutes, twice daily — soft bristles at a gentle 45° angle",
    status: "Educational draft placeholder",
  },
  {
    id: "ig-2",
    topic: "When to Replace a Brush",
    title: "Switch toothbrushes every 3 months or sooner if bristles fray",
    status: "Educational draft placeholder",
  },
  {
    id: "ig-3",
    topic: "Water & Enamel",
    title: "Rinsing with plain water after tea or coffee helps clear surface acids",
    status: "Educational draft placeholder",
  },
  {
    id: "ig-4",
    topic: "Floss First",
    title: "Interdental cleaning helps reach areas a toothbrush cannot cover",
    status: "Educational draft placeholder",
  },
];

// DEMO ONLY — FAKE PATIENTS FOR OWNER DASHBOARD
// Explicitly fictional data. Never enter real patient records into this demo.
export const DEMO_BOOKINGS = [
  {
    id: "DS-DEMO-101",
    patientName: "Demo Patient A (Fake)",
    age: 34,
    phone: "+91 90000 00101",
    email: "demo.a@example.com",
    visitType: "Clinic visit",
    dentist: "Dr. Saumil Chetan Sampat",
    reason: "Check-up & Cleaning",
    patientStatus: "New",
    date: "2026-12-31",
    time: "11:00 AM",
    status: "Confirmed",
    paymentStatus: "Demo — Paid (₹0 real)",
    amountDemo: 500,
    meetingLink: "",
  },
  {
    id: "DS-DEMO-102",
    patientName: "Demo Patient B (Fake)",
    age: 42,
    phone: "+91 90000 00102",
    email: "demo.b@example.com",
    visitType: "Video consultation",
    dentist: "Dr. Saumil Chetan Sampat",
    reason: "Second opinion — Implants",
    patientStatus: "New",
    date: "2026-12-31",
    time: "03:30 PM",
    status: "Pending",
    paymentStatus: "Demo — Pending",
    amountDemo: 500,
    meetingLink: "",
  },
  {
    id: "DS-DEMO-103",
    patientName: "Demo Patient C (Fake)",
    age: 29,
    phone: "+91 90000 00103",
    email: "demo.c@example.com",
    visitType: "Clinic visit",
    dentist: "Dr. Saumil Chetan Sampat",
    reason: "Braces & Aligners follow-up",
    patientStatus: "Returning",
    date: "2026-12-31",
    time: "05:30 PM",
    status: "Completed",
    paymentStatus: "Demo — Paid (₹0 real)",
    amountDemo: 800,
    meetingLink: "",
  },
  {
    id: "DS-DEMO-104",
    patientName: "Demo Patient D (Fake)",
    age: 16,
    phone: "+91 90000 00104",
    email: "demo.d@example.com",
    visitType: "Video consultation",
    dentist: "Visiting / Associate Specialist — Name to be added",
    reason: "Braces check-in (Guardian consent noted)",
    patientStatus: "Returning",
    date: "2027-01-02",
    time: "12:00 PM",
    status: "Confirmed",
    paymentStatus: "Demo — Paid (₹0 real)",
    amountDemo: 500,
    meetingLink: "https://meet.google.com/demo-link-placeholder",
  },
  {
    id: "DS-DEMO-105",
    patientName: "Demo Patient E (Fake)",
    age: 51,
    phone: "+91 90000 00105",
    email: "demo.e@example.com",
    visitType: "Clinic visit",
    dentist: "Dr. Saumil Chetan Sampat",
    reason: "Crowns & Bridges consultation",
    patientStatus: "New",
    date: "2027-01-02",
    time: "04:00 PM",
    status: "Cancelled",
    paymentStatus: "Demo — Refunded",
    amountDemo: 0,
    meetingLink: "",
  },
  {
    id: "DS-DEMO-106",
    patientName: "Demo Patient F (Fake)",
    age: 38,
    phone: "+91 90000 00106",
    email: "demo.f@example.com",
    visitType: "Clinic visit",
    dentist: "Dr. Saumil Chetan Sampat",
    reason: "Follow-up visit",
    patientStatus: "Returning",
    date: "2026-12-30",
    time: "06:30 PM",
    status: "No-show",
    paymentStatus: "Demo — Unpaid",
    amountDemo: 0,
    meetingLink: "",
  },
];

// Demo-only login credentials (clearly labelled insecure on the login page)
export const DEMO_OWNER_AUTH = {
  email: "owner@demo-sampatdental.local",
  passcode: "DEMO-2026",
};
