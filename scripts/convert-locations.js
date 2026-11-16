const fs = require('fs');

const raw = fs.readFileSync('src/data/locations.csv', 'utf-8');
const clean = raw.replace(/[\u2013\u2014]/g, '-');
const lines = clean.trim().split('\n');

const regions = [];
const prefectures = [];
const communes = [];
const cantons = [];

for (let i = 1; i < lines.length; i++) {
  const line = lines[i].trim();
  if (!line) continue;
  const cols = line.split(',');
  const [list_name, name, label, order, reg, pref, comm] = cols;
  if (list_name === 'regions') {
    regions.push({ id: name, label: label.trim() });
  } else if (list_name === 'prefectures') {
    prefectures.push({ id: name, label: label.trim(), regionId: reg.trim() });
  } else if (list_name === 'communes') {
    communes.push({ id: name, label: label.trim(), prefectureId: pref.trim() });
  } else if (list_name === 'cantons') {
    cantons.push({ id: name, label: label.trim(), communeId: comm.trim() });
  }
}

const content = `export interface LocationItem {
  id: string;
  label: string;
}

export interface PrefectureItem extends LocationItem {
  regionId: string;
}

export interface CommuneItem extends LocationItem {
  prefectureId: string;
}

export interface CantonItem extends LocationItem {
  communeId: string;
}

export const REGIONS: LocationItem[] = ${JSON.stringify(regions, null, 2)};

export const PREFECTURES: PrefectureItem[] = ${JSON.stringify(prefectures, null, 2)};

export const COMMUNES: CommuneItem[] = ${JSON.stringify(communes, null, 2)};

export const CANTONS: CantonItem[] = ${JSON.stringify(cantons, null, 2)};

export function getPrefecturesByRegion(regionId: string): PrefectureItem[] {
  return PREFECTURES.filter((p) => p.regionId === regionId);
}

export function getCommunesByPrefecture(prefectureId: string): CommuneItem[] {
  return COMMUNES.filter((c) => c.prefectureId === prefectureId);
}

export function getCantonsByCommune(communeId: string): CantonItem[] {
  return CANTONS.filter((c) => c.communeId === communeId);
}
`;

fs.writeFileSync('src/data/togoLocations.ts', content, 'utf-8');
console.log('src/data/togoLocations.ts generated successfully!');
