import { ServiceItem, PortfolioItem, Testimonial, ProcessStep } from './types';
import heroImg from './assets/images/atelier-hero.webp';
import detailImg from './assets/images/atelier-detail.webp';
import suitImg from './assets/images/atelier-suit.webp';

export const IMAGES = {
  hero: heroImg,
  detail: detailImg,
  suit: suitImg
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'bespoke',
    title: 'Szycie Miarowe Bespoke (Su Misura)',
    shortDesc: 'Artyzm igły stworzony od podstaw specyficznie na Twoją sylwetkę.',
    longDesc: 'Tradycyjna, prestiżowa forma krawiectwa. Tworzymy indywidualne szablony bezpośrednio z Twoich wymiarów. Ponad 80 godzin ręcznej pracy mistrzów krawieckich, płócienne wkłady piersiowe (full canvas) oraz niepowtarzalny charakter.',
    basePrice: 'od 5 500 PLN',
    features: [
      'Unikalny papierowy szablon krojczy',
      'Własnoręcznie pikowane piką lnianą klapy marynarki',
      'Tkaniny od Loro Piana, Zegna, Scabal',
      'Minimum dwie przymiarki kontrolne',
      'Personalizowane detale, rogowe guziki, jedwabne nici'
    ],
    durationEstimate: '4 - 6 tygodni',
    iconName: 'scissors'
  },
  {
    id: 'upcycling',
    title: 'Poprawki Premium & Upcycling',
    shortDesc: 'Tchnięcie drugiego życia w Twoją dotychczasową garderobę.',
    longDesc: 'Ekskluzywne poprawki krawieckie i kastomizacja odzieży. Rekonstruujemy i dopasowujemy marynarki, płaszcze oraz suknie ślubne tak, aby leżały nienagannie, zachowując szacunek dla historii krawiectwa oraz idei ekologicznego luksusu.',
    basePrice: 'od 250 PLN',
    features: [
      'Przebudowa konstrukcji ramion i pleców',
      'Skracanie rękawów od góry (pachy)',
      'Taliowanie z zachowaniem oryginalnego ściegu',
      'Wymiana podszewek na 100% cupro lub jedwab',
      'Nowoczesny upcycling starych fasonów'
    ],
    durationEstimate: '3 - 7 dni',
    iconName: 'sparkles'
  },
  {
    id: 'business',
    title: 'Szycie dla Biznesu & Capsule',
    shortDesc: 'Niewerbalny manifest sukcesu i biznesowej elegancji.',
    longDesc: 'Dedykowane pakiety profesjonalnego wizerunku i szafy kapsułowej dla kadry managerskiej oraz liderów biznesu. Tworzymy spójny, wyrafinowany look, który komunikuje profesjonalizm, charyzmę i doskonały gust.',
    basePrice: 'od 3 800 PLN',
    features: [
      'Garderoba kapsułowa w duchu quiet luxury',
      'Ekskluzywne koszule tkane we Włoszech',
      'Haftowane ręcznie monogramy dyskretne',
      'Konsultacja osobistej stylistki w Atelier',
      'Możliwość dojazdu krawca do biura klienta'
    ],
    durationEstimate: '2 - 4 tygodnie',
    iconName: 'briefcase'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: 1,
    title: 'Konsultacja geometryczna i miara',
    subtitle: 'Krok 01 — Spotkanie wstępne',
    description: 'W przytulnej atmosferze naszego Atelier, przy filiżance doskonałej kawy lub kieliszku whisky, poznajemy Twoje potrzeby. Wybieramy krój, surowce i zdejmujemy ponad 30 kluczowych wymiarów sylwetki, analizując anatomię, postawę i nawyki ruchowe.',
    duration: 'Ok. 1.5 godziny',
    details: [
      'Analiza typu sylwetki i naturalnej postawy ciała',
      'Wybór z próbnika ponad 2000 włoskich i angielskich wełen i kaszmirów',
      'Projektowanie detali (kształt klap, kieszeni, szerokość stebnowania)'
    ]
  },
  {
    stepNumber: 2,
    title: 'Przymiarka konstrukcyjna',
    subtitle: 'Krok 02 — Modelowanie w locie',
    description: 'Po przygotowaniu pierwszego szkieletu ubrania z surowego płótna bawełnianego spotykamy się w pół drogi. To tutaj dzieje się prawdziwa magia docięcia proporcji, rzeźbienia linii ramion oraz korekt milimetrowych bezpośrednio na Tobie.',
    duration: 'Ok. 1 godziny',
    details: [
      'Ocena balansu marynarki bądź sukni w ruchu',
      'Korekty długości, naprężeń materiału i uciągu',
      'Przymiarka z docelowym obuwiem i koszulą'
    ]
  },
  {
    stepNumber: 3,
    title: 'Odbiór i finalna sygnatura',
    subtitle: 'Krok 03 — Dzieło skończone',
    description: 'Trzecie spotkanie to chwila czystej satysfakcji. Założysz gotowy produkt, wykończony rzemieślniczym ściegiem i sygnowany Twoim monogramem. Każdy garnitur czy suknia opuszcza nasze progi w dedykowanym, cedrowym pokrowcu.',
    duration: 'Ok. 30 minut',
    details: [
      'Końcowa akceptacja dopasowania w świetle dziennym',
      'Wręczenie certyfikatu unikalności z zapisanym numerem szablonu',
      'Instrukcja pielęgnacji i przechowywania odzieży premium'
    ]
  }
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'item-1',
    title: 'Trzyczęściowy Garnitur Sartorialny',
    category: 'garnitury',
    categoryLabel: 'Szycie miarowe',
    fabric: 'Wełna czesankowa Loro Piana Super 150s z domieszką jedwabiu',
    workHours: 92,
    description: 'Głęboki grafit, szerokie klapy ostre, ręcznie stebnowane brzegi (milano stitch), kamizelka jednorzędowa oraz spodnie z wysokim stanem i dwiema zakładkami.',
    image: IMAGES.suit // Using our beautifully generated suit representation image!
  },
  {
    id: 'item-2',
    title: 'Płaszcz Dwurzędowy Cassino',
    category: 'okrycia',
    categoryLabel: 'Płaszcze zimowe',
    fabric: '100% Kaszmir od Piacenza, gramatura 480g w kolorze ciemnego beżu',
    workHours: 74,
    description: 'Ekskluzywny płaszcz polo z raglanowymi rękawami, pasem marszczonym z tyłu (martingal) oraz miękką neapolitańską konstrukcją ramion.',
    image: IMAGES.detail // Detail photo fits the fine texture perfectly!
  },
  {
    id: 'item-3',
    title: 'Klasyczna Dyplomatka Midnight Blue',
    category: 'okrycia',
    categoryLabel: 'Biznesowy klasyk',
    fabric: 'Wełna dziewicza Escorial z podszewką z czystego jedwabiu jacquard',
    workHours: 65,
    description: 'Klasyczny, formalny płaszcz z klapami otwartymi, idealny do garniturów wieczorowych. Minimalistyczny sznyt w duchu najwyższej elegancji formalnej.',
    image: IMAGES.hero // Beautiful dark-toned perspective
  },
  {
    id: 'item-4',
    title: 'Dopasowana Suknia Smokingowa',
    category: 'suknie',
    categoryLabel: 'Kreacje koktajlowe',
    fabric: 'Czarne jedwabne cady połączone z satynowym rewersem szalowym',
    workHours: 88,
    description: 'Długa, asymetryczna suknia wieczorowa o kroju garniturowym. Wydłuża sylwetkę, nadaje drapieżnego i jednocześnie wytwornego wyrazu na gale i wydarzenia premierowe.',
    image: IMAGES.suit
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    author: 'Aleksander Wiśniewski',
    role: 'Założyciel funduszu inwestycyjnego',
    text: 'Szycie u Igły & Nitki to przeżycie wręcz mistyczne. Pierwszy raz poczułem, co oznacza pełna swoboda ruchów w wełnianej zbroi. Garnitur leży bezbłędnie zarówno na stojąco, jak i podczas wielogodzinnych podróży biznesowych.',
    recommendedService: 'Szycie Miarowe Bespoke',
    rating: 5,
    date: 'Maja 2026'
  },
  {
    id: 'test-2',
    author: 'Helena Radziwiłł',
    role: 'Scenarzystka & Kolekcjonerka sztuki',
    text: 'Upcycling starego płaszcza wełnianego po dziadku przerósł moje najśmielsze oczekiwania. Atelier nie tylko zachowało duszę historii płaszcza, ale ukształtowało z niego nowoczesną, piękną dyplomatkę oversize w ułamku sekundy. Prawdziwi artyści.',
    recommendedService: 'Poprawki Premium & Upcycling',
    rating: 5,
    date: 'Kwietnia 2026'
  },
  {
    id: 'test-3',
    author: 'Mateusz Grabowski',
    role: 'Architekt i Dyrektor kreatywny',
    text: 'Sprostowanie mojej asymetrycznej postawy pleców to był majstersztyk. W tradycyjnych sklepach nic na mnie nie leżało. Tutaj szablon skrojony pod moją sylwetkę zbalansował całą budowę ramion. Estetyka quiet luxury w czystej postaci.',
    recommendedService: 'Pakiet Biznesowy Capsule',
    rating: 5,
    date: 'Marca 2026'
  }
];

export const ATELIER_INFO = {
  address: 'ul. Mysia 5, III Piętro, 00-496 Warszawa',
  phone: '+48 22 621 90 80',
  email: 'atelier@iglanitka.pl',
  hours: [
    { days: 'Poniedziałek – Piątek', time: '10:00 – 19:00' },
    { days: 'Sobota (rezerwacje)', time: '09:00 – 15:00' },
    { days: 'Niedziela', time: 'Zamknięte (czas wytchnienia)' }
  ],
  coordinatePlaceholder: 'Warszawa, Śródmieście'
};
