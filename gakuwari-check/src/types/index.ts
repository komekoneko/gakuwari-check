export type CityId = "london" | "paris" | "rome" | "venice" | "barcelona";
export type Judgement = "available" | "conditional" | "unavailable";
export type City = {
  nameJp: string;
  id: CityId;   
  flag: string;
};
