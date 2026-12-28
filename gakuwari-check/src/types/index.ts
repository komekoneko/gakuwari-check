export type CityId = 'london' | 'paris' | 'rome' | 'venice' | 'barcelona' | 'florence';
export type Judgement = 'available' | 'conditional' | 'unavailable' | 'free';
export type Currency = 'EUR' | 'GBP';
export type Photo = {
  src: string;
  author: string;
  license: string;
  sourceUrl?: string
}

export type City = {
  id: CityId;
  nameJp: string;
  flag: string;
};

export type Spot = {
  id: string;
  nameJp: string;
  aliases: string[];
  city: CityId;
  judgement: Judgement;
  regularPrice: number;
  studentPrice?: number;
  currency: Currency;
  requirements: string[];
  condition?: string;
  officialUrl: string;
  checkedAt: string;
};