export interface Pays {
  id: string;
  name: string;
  capitalCity: string;
  region: { value: string };
}

export interface PopulationRecord {
  value: number | null;
}

export type WorldBankResponse<T> = [unknown, T[] | null];
