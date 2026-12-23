import { DashboardAppointment, DashboardOrder, DashboardMessage } from './types';

export const MOCK_APPOINTMENTS: DashboardAppointment[] = [
  {
    id: 'APP-501',
    name: 'Krzysztof Kowalczyk',
    email: 'k.kowalczyk@corporate.pl',
    phone: '+48 501 987 654',
    serviceType: 'bespoke',
    preferredDate: '2026-06-03',
    preferredTime: '11:00',
    notes: 'Szycie garnituru ślubnego, marzy mi się ciemny grafit we wzór jodełki (herringbone) z wełny Super 150s.',
    status: 'Confirmed',
    createdAt: '2026-05-30'
  },
  {
    id: 'APP-502',
    name: 'Barbara Jagiellońska',
    email: 'barbara.jag@artgallery.pl',
    phone: '+48 602 456 789',
    serviceType: 'upcycling',
    preferredDate: '2026-06-04',
    preferredTime: '14:00',
    notes: 'Taliowanie wełnianego płaszcza vintage po dziadku. Chcę nadać mu nowoczesną linię oversize z nową jedwabną podszewką.',
    status: 'Pending',
    createdAt: '2026-05-31'
  },
  {
    id: 'APP-503',
    name: 'Stanisław Leszczyński',
    email: 'leszczynski@l-investment.pl',
    phone: '+48 701 123 234',
    serviceType: 'business',
    preferredDate: '2026-06-05',
    preferredTime: '15:30',
    notes: 'Konsultacja odnośnie pełnego pakietu szafy biznesowej kapsułowej na sezon letni. Trzy garnitury, 5 koszul premium.',
    status: 'Confirmed',
    createdAt: '2026-05-29'
  },
  {
    id: 'APP-504',
    name: 'Karolina Grabowska',
    email: 'karolina@grabowska-media.pl',
    phone: '+48 505 444 333',
    serviceType: 'konsultacja',
    preferredDate: '2026-06-08',
    preferredTime: '10:00',
    notes: 'Zaprojektowanie sukni smokingowej na czerwcową premierę w Operze Narodowej. Próba tkanin i szkicowanie.',
    status: 'Pending',
    createdAt: '2026-05-31'
  }
];

export const MOCK_ORDERS: DashboardOrder[] = [
  {
    id: 'ORD-2001',
    clientName: 'Janusz Radziwiłł',
    email: 'janusz@radziwill.pl',
    phone: '+48 509 888 777',
    garmentType: 'Dwurzędowy Płaszcz Kaszmirowy Polo',
    fabric: '100% Kaszmir Piacenza (480g) w barwie słomkowej',
    price: 7400,
    status: 'Konstrukcja',
    estimatedCompletion: '2026-06-25',
    createdAt: '2026-05-20'
  },
  {
    id: 'ORD-2002',
    clientName: 'Aleksander Wiśniewski',
    email: 'aleks@wisniewski.com',
    phone: '+48 602 111 222',
    garmentType: 'Trzyczęściowy Garnitur Ślubny',
    fabric: 'Wełna Merino Loro Piana Super 150s z jedwabiem',
    price: 5500,
    status: 'Przymiarka',
    estimatedCompletion: '2026-06-12',
    createdAt: '2026-05-15'
  },
  {
    id: 'ORD-2003',
    clientName: 'Helena Radziwiłł',
    email: 'helena@radziwill.com',
    phone: '+48 701 999 888',
    garmentType: 'Jedwabna Suknia Smokingowa',
    fabric: 'Czarne jedwabne cady połączone z satynowym rewersem szalowym',
    price: 4500,
    status: 'Pomiar',
    estimatedCompletion: '2026-06-30',
    createdAt: '2026-05-28'
  },
  {
    id: 'ORD-2004',
    clientName: 'Mateusz Grabowski',
    email: 'mateusz@grabowski-arch.pl',
    phone: '+48 505 444 333',
    garmentType: 'Marynarka Sportowa Capsule Classic',
    fabric: 'Wełna Escorial z Nowej Zelandii',
    price: 3800,
    status: 'Gotowy',
    estimatedCompletion: '2026-05-30',
    createdAt: '2026-05-10'
  }
];

export const MOCK_MESSAGES: DashboardMessage[] = [
  {
    id: 'MSG-101',
    name: 'Julian Ursyn-Niemcewicz',
    email: 'julian.u.n@sartorial.pl',
    subject: 'Zapytanie o dostępność ciężkich flaneli Fox Brothers',
    message: 'Dzień dobry, czy w Państwa Atelier posiadają Państwo aktualne próbniki flaneli wełnianej od brytyjskiej tkalni Fox Brothers w kolorze szarości średniej? Planuję uszycie u Państwa marynarki flanelowej typu blazer na jesień.',
    date: '2026-05-22',
    isRead: true
  },
  {
    id: 'MSG-102',
    name: 'Zofia Nałkowska',
    email: 'zofia@nalkowska.pl',
    subject: 'Poprawka jedwabnej kreacji wieczorowej vintage',
    message: 'Szanowni Państwo, zakupiłam unikalną suknię vintage z jedwabnego szantungu. Suknia potrzebuje zwężenia w talii, rekonstrukcji pachy oraz uniesienia konstrukcji ramion. Czy wykonujecie Państwo tak wyrafinowane poprawki rekonstrukcyjne?',
    date: '2026-05-30',
    isRead: false
  },
  {
    id: 'MSG-103',
    name: 'Fryderyk Chopin',
    email: 'f.chopin@muzyka.pl',
    subject: 'Kosztorys dojazdu krawca do gabinetu artysty',
    message: 'Szanowni Państwo, ze względu na napięty grafik prób koncertowych w Filharmonii nie mam fizycznej możliwości dotarcia na ul. Mysią. Czy krawiec miarowy dojeżdża do apartamentu klienta na terenie Warszawy Śródmieście w celu zdjęcia miar do koszul?',
    date: '2026-05-31',
    isRead: false
  }
];
