export type SzallasKategoria = 'Hotel' | 'Pension' | 'Apartment' | 'Guesthouse';
export type FoglalasStatusz = 'Pending' | 'Confirmed' | 'Cancelled';

export interface SzallashelyListaElem {
  id: string;
  name: string;
  location: string;
  category: SzallasKategoria;
}

export interface Szallashely extends SzallashelyListaElem {
  description: string;
  address: string;
  roomPrices: {
    Standard: number;
    Superior: number;
    Family: number;
  };
}

export interface SzallashelyAdatok {
  name: string;
  location: string;
  address: string;
  category: SzallasKategoria;
  description: string;
  roomPrices: {
    Standard: number;
    Superior: number;
    Family: number;
  };
}

export interface Foglalas {
  id: string;
  guestName: string;
  propertyName: string;
  start: string;
  end: string;
  status: FoglalasStatusz;
}

export interface AttekintesAdatok {
  today: {
    booked: number;
    checkIns: number;
    checkOuts: number;
  };
  recentBookings: {
    id: string;
    guestName: string;
    propertyName: string;
    start: string;
    end: string;
  }[];
  upcomingCheckIns: {
    guestName: string;
    propertyName: string;
    date: string;
  }[];
}

export interface BelepesValasz {
  token: string;
}
