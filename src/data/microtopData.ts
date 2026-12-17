export type ProductGroup = 'toate' | 'revizie' | 'franare' | 'caroserie';

export interface AutoPartCategory {
  id: string;
  name: string;
  group: Exclude<ProductGroup, 'toate'>;
  summary: string;
  examples: string;
  previewImage: string;
}

export interface MicrotopLocation {
  id: 'magazin' | 'service' | 'poitiers' | 'chisinau';
  label: string;
  shortTitle: string;
  address: string;
  phones: Array<{ display: string; href: string }>;
  roleNote: string;
  photo: string;
  photoAlt: string;
  mapsQueryUrl: string;
  mapsEmbedUrl: string;
}

export interface StorePhoto {
  id: string;
  src: string;
  alt: string;
  group: 'iorga' | 'poitiers' | 'bucium' | 'chisinau';
  caption: string;
}

export const COMPANY_INFO = {
  brand: 'Micro Top',
  legalName: 'MICRO TOP S.R.L.',
  cui: 'RO6041891',
  foundedYear: 1994,
  city: 'Iași',
  mainAddress: 'Bd. Nicolae Iorga nr. 1–2, Iași',
  mainPhoneDisplay: '0232 234 298',
  mainPhoneHref: 'tel:+40232234298',
  servicePhoneMobileDisplay: '0748 399 364',
  servicePhoneMobileHref: 'tel:+40748399364',
  servicePhoneFixedDisplay: '0232 277 949',
  servicePhoneFixedHref: 'tel:+40232277949',
  email: 'microtopiasi@yahoo.com',
  headline: 'Piese auto, consumabile și service în Iași — din 1994.',
  subheadline:
    'Compania Micro Top S.R.L. vă pune la dispoziție produse de calitate: piese și accesorii auto, filtre, ambreiaje, sisteme de frânare și elemente de direcție, din stoc propriu și la comandă rapidă.',
  aboutParagraphs: [
    'Înființată în 1994 la Iași, Micro Top S.R.L. combină experiența de peste 30 de ani pe piața pieselor auto cu o rețea proprie de magazin, două depozite locale și service auto în Bucium.',
    'Structura companiei noastre, flexibilitatea și diversificarea produselor și serviciilor ne permit adaptarea continuă la schimbările și cererile pieței auto din România.',
    'Respectăm proceduri clare de lucru, care asigură un nivel înalt și constant în calitatea produselor și serviciilor noastre. Ne preocupăm de instruirea continuă a personalului pentru a fi mereu la curent cu tot ce este nou și pregătiți în fața oricărei provocări tehnice.',
  ],
};

export const STUDIO_SHOWCASE = [
  {
    id: 'brakes-oil',
    title: 'Frânare, Filtre & Uleiuri',
    subtitle: 'Discuri ventilate, plăcuțe ceramice, filtre și lubrifianți dedicați reviziei periodice.',
    src: './images/studio-brakes-oil.jpg',
    alt: 'Disc de frână perforat, plăcuțe de frână, filtru și ulei de motor',
  },
  {
    id: 'clutch-steering',
    title: 'Ambreiaje, Rulmenți & Direcție',
    subtitle: 'Kituri complete de ambreiaj, volante, bucșe, bielete și rulmenți roată pe stoc.',
    src: './images/studio-clutch-steering.jpg',
    alt: 'Placă de presiune ambreiaj, rulment butuc și cap de bară direcție',
  },
  {
    id: 'lights-consumables',
    title: 'Faruri, Baterii & Consumabile',
    subtitle: 'Faruri, elemente optice, bujii, filtre de aer/polen și acumulatori auto.',
    src: './images/studio-lights-consumables.jpg',
    alt: 'Far auto LED, filtru aer, bujii și baterie auto 12V',
  },
];

export const PART_CATEGORIES: AutoPartCategory[] = [
  {
    id: 'consumabile-auto',
    name: 'Consumabile auto & Uleiuri',
    group: 'revizie',
    summary: 'Uleiuri de motor sintetice, antigel, lichid de frână, bujii și curele de accesorii.',
    examples: 'Revizie completă pentru autoturisme și utilitare',
    previewImage: './images/studio-brakes-oil.jpg',
  },
  {
    id: 'filtre-ulei',
    name: 'Filtre ulei, aer, habitaclu & combustibil',
    group: 'revizie',
    summary: 'Seturi complete de filtrare compatibile exact după seria de șasiu (VIN).',
    examples: 'Identificare rapidă după talon în magazinul din Nicolae Iorga',
    previewImage: './images/studio-lights-consumables.jpg',
  },
  {
    id: 'sisteme-franare',
    name: 'Sisteme de frânare',
    group: 'franare',
    summary: 'Discuri de frână pline și ventilate, plăcuțe, etriere, senzori ABS și furtunuri.',
    examples: 'Montaj disponibil și în service-ul propriu Șos. Bucium nr. 3',
    previewImage: './images/studio-brakes-oil.jpg',
  },
  {
    id: 'ambreiaje',
    name: 'Ambreiaje & Volante',
    group: 'franare',
    summary: 'Kituri complete (placă presiune, disc, rulment hidraulic) și volante cu masă dublă.',
    examples: 'Disponibilitate rapidă din depozitele Poitiers și Calea Chișinăului',
    previewImage: './images/studio-clutch-steering.jpg',
  },
  {
    id: 'cutii-viteza',
    name: 'Cutii de viteză & Transmisie',
    group: 'franare',
    summary: 'Planetare, burdufuri, uleiuri transmisie manuală/automată și suporturi cutie.',
    examples: 'Consultanță tehnică pentru codurile corecte de piesă',
    previewImage: './images/studio-clutch-steering.jpg',
  },
  {
    id: 'directie-suspensie',
    name: 'Direcție & Suspensie',
    group: 'franare',
    summary: 'Bielete antiruliu, capete de bară, brațe, pivoți, amortizoare și flanșe.',
    examples: 'Verificare și înlocuire directă în service-ul Micro Top Bucium',
    previewImage: './images/studio-clutch-steering.jpg',
  },
  {
    id: 'faruri',
    name: 'Faruri, Stopuri & Iluminat',
    group: 'caroserie',
    summary: 'Blocuri optice, becuri halogen/Xenon/LED, proiectoare ceață și semnalizări.',
    examples: 'Compatibilitate verificată pe cod OEM',
    previewImage: './images/studio-lights-consumables.jpg',
  },
  {
    id: 'lunete-geamuri',
    name: 'Lunetă & Elemente Caroserie',
    group: 'caroserie',
    summary: 'Lunete, parbrize, oglinzi laterale, bare, grile și elemente de fixare.',
    examples: 'Comandă rapidă cu ridicare din Iași',
    previewImage: './images/studio-lights-consumables.jpg',
  },
  {
    id: 'cauciucuri',
    name: 'Cauciucuri & Roți',
    group: 'caroserie',
    summary: 'Anvelope vară/iarnă/all-season, prezoane, senzori presiune și jante.',
    examples: 'Recomandări pe dimensiunile omologate ale mașinii',
    previewImage: './images/studio-clutch-steering.jpg',
  },
  {
    id: 'accesorii-auto',
    name: 'Accesorii auto & Baterii',
    group: 'revizie',
    summary: 'Acumulatori 12V, ștergătoare, covorașe dedicate, truse legislative și becuri.',
    examples: 'Stoc permanent pe rafturile din Bd. Nicolae Iorga nr. 1–2',
    previewImage: './images/studio-lights-consumables.jpg',
  },
];

export const LOCATIONS: MicrotopLocation[] = [
  {
    id: 'magazin',
    label: 'Magazin Principal',
    shortTitle: 'Micro Top Iași — Magazin',
    address: 'Bd. Nicolae Iorga nr. 1–2, Iași',
    phones: [{ display: '0232 234 298', href: 'tel:+40232234298' }],
    roleNote: 'Vânzare piese & accesorii auto, identificare după seria de șasiu (VIN), ridicare comenzi.',
    photo: './images/store/centru1.jpg',
    photoAlt: 'Magazinul principal Micro Top Iași de pe Bd. Nicolae Iorga nr. 1–2',
    mapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=Bulevardul+Nicolae+Iorga+1+Iasi+Micro+Top',
    mapsEmbedUrl: 'https://www.google.com/maps?q=Bulevardul+Nicolae+Iorga+1,+Ia%C8%99i&output=embed',
  },
  {
    id: 'service',
    label: 'Service Auto Bucium',
    shortTitle: 'Micro Top Iași — Service Auto',
    address: 'Șos. Bucium nr. 3, Iași',
    phones: [
      { display: '0748 399 364', href: 'tel:+40748399364' },
      { display: '0232 277 949', href: 'tel:+40232277949' },
    ],
    roleNote: 'Montaj piese, mecanică auto, frâne, direcție, revizii și întreținere rapidă.',
    photo: './images/store/bucium1.jpg',
    photoAlt: 'Service Auto Micro Top din Șoseaua Bucium nr. 3, Iași',
    mapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=Soseaua+Bucium+3+Iasi',
    mapsEmbedUrl: 'https://www.google.com/maps?q=Soseaua+Bucium+3,+Ia%C8%99i&output=embed',
  },
  {
    id: 'poitiers',
    label: 'Depozit 1 Poitiers',
    shortTitle: 'Micro Top Iași — Depozit 1',
    address: 'B-dul Poitiers nr. 50, Iași',
    phones: [{ display: '0232 234 298', href: 'tel:+40232234298' }],
    roleNote: 'Stoc extins de consumabile, piese motor, filtre, frânare și aprovizionare rapidă.',
    photo: './images/store/produse2_poitiers.jpg',
    photoAlt: 'Rafturi cu piese și stoc în Depozitul Micro Top Poitiers nr. 50',
    mapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=Bulevardul+Poitiers+50+Iasi',
    mapsEmbedUrl: 'https://www.google.com/maps?q=Bulevardul+Poitiers+50,+Ia%C8%99i&output=embed',
  },
  {
    id: 'chisinau',
    label: 'Depozit 2 Chișinăului',
    shortTitle: 'Micro Top Iași — Depozit 2',
    address: 'Calea Chișinăului nr. 1, Iași',
    phones: [{ display: '0232 234 298', href: 'tel:+40232234298' }],
    roleNote: 'Punct logistic și depozitare piese voluminoase, ambreiaje, elemente caroserie și anvelope.',
    photo: './images/store/chisinau1.jpg',
    photoAlt: 'Depozitul Micro Top de pe Calea Chișinăului nr. 1, Iași',
    mapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=Calea+Chisinaului+1+Iasi',
    mapsEmbedUrl: 'https://www.google.com/maps?q=Calea+Chisinaului+1,+Ia%C8%99i&output=embed',
  },
];

export const STORE_GALLERY: StorePhoto[] = [
  { id: 'g1', src: './images/store/centru1.jpg', alt: 'Fațada magazinului Micro Top Bd. Nicolae Iorga nr. 1–2', group: 'iorga', caption: 'Magazin Principal — Bd. Nicolae Iorga nr. 1–2' },
  { id: 'g2', src: './images/store/echipa.jpg', alt: 'Echipa Micro Top Iași', group: 'bucium', caption: 'Echipa Micro Top Iași' },
  { id: 'g3', src: './images/store/masina1.jpg', alt: 'Autoturism livrare Micro Top Iași', group: 'bucium', caption: 'Flotă proprie de distribuție în Iași' },
  { id: 'g4', src: './images/store/produse5_niorga.jpg', alt: 'Rafturi piese și accesorii magazin Nicolae Iorga', group: 'iorga', caption: 'Stoc magazin Nicolae Iorga' },
  { id: 'g5', src: './images/store/produse6_niorga.jpg', alt: 'Uleiuri și consumabile expuse la Nicolae Iorga', group: 'iorga', caption: 'Lubrifianți & consumabile — Nicolae Iorga' },
  { id: 'g6', src: './images/store/produse7_niorga.jpg', alt: 'Zonă filtre și componente motor Nicolae Iorga', group: 'iorga', caption: 'Filtre și piese schimb — Nicolae Iorga' },
  { id: 'g7', src: './images/store/produse8_niorga.jpg', alt: 'Accesorii auto pe stoc în magazin', group: 'iorga', caption: 'Accesorii auto pe stoc' },
  { id: 'g8', src: './images/store/produse9_niorga.jpg', alt: 'Piese și consumabile pentru livrare imediată', group: 'iorga', caption: 'Stoc disponibil la tejghea' },
  { id: 'g9', src: './images/store/produse2_poitiers.jpg', alt: 'Depozitul Micro Top Poitiers nr. 50 — culoar stoc', group: 'poitiers', caption: 'Depozit 1 — Bd. Poitiers nr. 50' },
  { id: 'g10', src: './images/store/produse3_poitiers.jpg', alt: 'Rafturi aprovizionate în Depozitul Poitiers', group: 'poitiers', caption: 'Rafturi depozit Poitiers' },
  { id: 'g11', src: './images/store/produse4_poitiers.jpg', alt: 'Cutii piese și ambalaje originale Poitiers', group: 'poitiers', caption: 'Organizare stoc Poitiers' },
  { id: 'g12', src: './images/store/produse1.jpg', alt: 'Gamă piese și lubrifianți pe stoc', group: 'poitiers', caption: 'Selecție produse în depozit' },
  { id: 'g13', src: './images/store/bucium1.jpg', alt: 'Exterior Service Auto Micro Top Șos. Bucium nr. 3', group: 'bucium', caption: 'Service Auto — Șos. Bucium nr. 3' },
  { id: 'g14', src: './images/store/bucium2.jpg', alt: 'Atelier Service Bucium', group: 'bucium', caption: 'Rampa de lucru — Service Bucium' },
  { id: 'g15', src: './images/store/bucium3.jpg', alt: 'Zonă recepție și intervenții Service Bucium', group: 'bucium', caption: 'Service & montaj piese Bucium' },
  { id: 'g16', src: './images/store/chisinau1.jpg', alt: 'Depozit 2 Micro Top Calea Chișinăului nr. 1', group: 'chisinau', caption: 'Depozit 2 — Calea Chișinăului nr. 1' },
];
