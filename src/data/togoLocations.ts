export interface LocationItem {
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

export const REGIONS: LocationItem[] = [
  {
    "id": "maritime",
    "label": "Maritime"
  },
  {
    "id": "plateaux",
    "label": "Plateaux-Est"
  },
  {
    "id": "plateaux-ouest",
    "label": "Plateaux-Ouest"
  },
  {
    "id": "centrale",
    "label": "Centrale"
  },
  {
    "id": "kara",
    "label": "Kara"
  },
  {
    "id": "savanes",
    "label": "Savanes"
  }
];

export const PREFECTURES: PrefectureItem[] = [
  {
    "id": "agoe-nyive",
    "label": "Agoè-Nyive",
    "regionId": "maritime"
  },
  {
    "id": "ave",
    "label": "Avé",
    "regionId": "maritime"
  },
  {
    "id": "bas-mono",
    "label": "Bas-Mono",
    "regionId": "maritime"
  },
  {
    "id": "golfe",
    "label": "Golfe",
    "regionId": "maritime"
  },
  {
    "id": "lacs",
    "label": "Lacs",
    "regionId": "maritime"
  },
  {
    "id": "vo",
    "label": "Vô",
    "regionId": "maritime"
  },
  {
    "id": "yoto",
    "label": "Yoto",
    "regionId": "maritime"
  },
  {
    "id": "zio",
    "label": "Zio",
    "regionId": "maritime"
  },
  {
    "id": "agou",
    "label": "Agou",
    "regionId": "plateaux-ouest"
  },
  {
    "id": "akebou",
    "label": "Akébou",
    "regionId": "plateaux-ouest"
  },
  {
    "id": "amou",
    "label": "Amou",
    "regionId": "plateaux-ouest"
  },
  {
    "id": "danyi",
    "label": "Danyi",
    "regionId": "plateaux-ouest"
  },
  {
    "id": "kloto",
    "label": "Kloto",
    "regionId": "plateaux-ouest"
  },
  {
    "id": "kpele",
    "label": "Kpélé",
    "regionId": "plateaux-ouest"
  },
  {
    "id": "wawa",
    "label": "Wawa",
    "regionId": "plateaux-ouest"
  },
  {
    "id": "anie",
    "label": "Anié",
    "regionId": "plateaux"
  },
  {
    "id": "est-mono",
    "label": "Est-Mono",
    "regionId": "plateaux"
  },
  {
    "id": "haho",
    "label": "Haho",
    "regionId": "plateaux"
  },
  {
    "id": "moyen-mono",
    "label": "Moyen-Môno",
    "regionId": "plateaux"
  },
  {
    "id": "ogou",
    "label": "Ogou",
    "regionId": "plateaux"
  },
  {
    "id": "blitta",
    "label": "Blitta",
    "regionId": "centrale"
  },
  {
    "id": "mo",
    "label": "Mô",
    "regionId": "centrale"
  },
  {
    "id": "sotouboua",
    "label": "Sotouboua",
    "regionId": "centrale"
  },
  {
    "id": "tchamba",
    "label": "Tchamba",
    "regionId": "centrale"
  },
  {
    "id": "tchaoudjo",
    "label": "Tchaoudjo",
    "regionId": "centrale"
  },
  {
    "id": "assoli",
    "label": "Assoli",
    "regionId": "kara"
  },
  {
    "id": "bassar",
    "label": "Bassar",
    "regionId": "kara"
  },
  {
    "id": "binah",
    "label": "Binah",
    "regionId": "kara"
  },
  {
    "id": "dankpen",
    "label": "Dankpen",
    "regionId": "kara"
  },
  {
    "id": "doufelgou",
    "label": "Doufelgou",
    "regionId": "kara"
  },
  {
    "id": "keran",
    "label": "Kéran",
    "regionId": "kara"
  },
  {
    "id": "kozah",
    "label": "Kozah",
    "regionId": "kara"
  },
  {
    "id": "cinkasse",
    "label": "Cinkasse",
    "regionId": "savanes"
  },
  {
    "id": "kpendjal",
    "label": "Kpendjal",
    "regionId": "savanes"
  },
  {
    "id": "kpendjal-ouest",
    "label": "Kpendjal-Ouest",
    "regionId": "savanes"
  },
  {
    "id": "oti",
    "label": "Oti",
    "regionId": "savanes"
  },
  {
    "id": "oti-sud",
    "label": "Oti-Sud",
    "regionId": "savanes"
  },
  {
    "id": "tandjoare",
    "label": "Tandjoare",
    "regionId": "savanes"
  },
  {
    "id": "tone",
    "label": "Tône",
    "regionId": "savanes"
  }
];

export const COMMUNES: CommuneItem[] = [
  {
    "id": "golfe-1",
    "label": "Golfe 1",
    "prefectureId": "golfe"
  },
  {
    "id": "golfe-2",
    "label": "Golfe 2",
    "prefectureId": "golfe"
  },
  {
    "id": "golfe-3",
    "label": "Golfe 3",
    "prefectureId": "golfe"
  },
  {
    "id": "golfe-4",
    "label": "Golfe 4",
    "prefectureId": "golfe"
  },
  {
    "id": "golfe-5",
    "label": "Golfe 5",
    "prefectureId": "golfe"
  },
  {
    "id": "golfe-6",
    "label": "Golfe 6",
    "prefectureId": "golfe"
  },
  {
    "id": "golfe-7",
    "label": "Golfe 7",
    "prefectureId": "golfe"
  },
  {
    "id": "agoe-nyive-1",
    "label": "Agoe Nyive 1",
    "prefectureId": "agoe-nyive"
  },
  {
    "id": "agoe-nyive-2",
    "label": "Agoe Nyive 2",
    "prefectureId": "agoe-nyive"
  },
  {
    "id": "agoe-nyive-3",
    "label": "Agoe Nyive 3",
    "prefectureId": "agoe-nyive"
  },
  {
    "id": "agoe-nyive-4",
    "label": "Agoe Nyive 4",
    "prefectureId": "agoe-nyive"
  },
  {
    "id": "agoe-nyive-5",
    "label": "Agoe Nyive 5",
    "prefectureId": "agoe-nyive"
  },
  {
    "id": "agoe-nyive-6",
    "label": "Agoe Nyive 6",
    "prefectureId": "agoe-nyive"
  },
  {
    "id": "ave-1",
    "label": "Avé 1",
    "prefectureId": "ave"
  },
  {
    "id": "ave-2",
    "label": "Avé 2",
    "prefectureId": "ave"
  },
  {
    "id": "bas-mono-1",
    "label": "Bas Mono 1",
    "prefectureId": "bas-mono"
  },
  {
    "id": "bas-mono-2",
    "label": "Bas Mono 2",
    "prefectureId": "bas-mono"
  },
  {
    "id": "lacs-1",
    "label": "Lacs 1",
    "prefectureId": "lacs"
  },
  {
    "id": "lacs-2",
    "label": "Lacs 2",
    "prefectureId": "lacs"
  },
  {
    "id": "lacs-3",
    "label": "Lacs 3",
    "prefectureId": "lacs"
  },
  {
    "id": "lacs-4",
    "label": "Lacs 4",
    "prefectureId": "lacs"
  },
  {
    "id": "vo-1",
    "label": "Vo 1",
    "prefectureId": "vo"
  },
  {
    "id": "vo-2",
    "label": "Vo 2",
    "prefectureId": "vo"
  },
  {
    "id": "vo-3",
    "label": "Vo 3",
    "prefectureId": "vo"
  },
  {
    "id": "vo-4",
    "label": "Vo 4",
    "prefectureId": "vo"
  },
  {
    "id": "yoto-1",
    "label": "Yoto 1",
    "prefectureId": "yoto"
  },
  {
    "id": "yoto-2",
    "label": "Yoto 2",
    "prefectureId": "yoto"
  },
  {
    "id": "yoto-3",
    "label": "Yoto 3",
    "prefectureId": "yoto"
  },
  {
    "id": "zio-1",
    "label": "Zio 1",
    "prefectureId": "zio"
  },
  {
    "id": "zio-2",
    "label": "Zio 2",
    "prefectureId": "zio"
  },
  {
    "id": "zio-3",
    "label": "Zio 3",
    "prefectureId": "zio"
  },
  {
    "id": "zio-4",
    "label": "Zio 4",
    "prefectureId": "zio"
  },
  {
    "id": "agou-1",
    "label": "Agou 1",
    "prefectureId": "agou"
  },
  {
    "id": "agou-2",
    "label": "Agou 2",
    "prefectureId": "agou"
  },
  {
    "id": "akebou-1",
    "label": "Akebou 1",
    "prefectureId": "akebou"
  },
  {
    "id": "akebou-2",
    "label": "Akebou 2",
    "prefectureId": "akebou"
  },
  {
    "id": "amou-1",
    "label": "Amou 1",
    "prefectureId": "amou"
  },
  {
    "id": "amou-2",
    "label": "Amou 2",
    "prefectureId": "amou"
  },
  {
    "id": "amou-3",
    "label": "Amou 3",
    "prefectureId": "amou"
  },
  {
    "id": "anie-1",
    "label": "Anie 1",
    "prefectureId": "anie"
  },
  {
    "id": "anie-2",
    "label": "Anie 2",
    "prefectureId": "anie"
  },
  {
    "id": "danyi-1",
    "label": "Danyi 1",
    "prefectureId": "danyi"
  },
  {
    "id": "danyi-2",
    "label": "Danyi 2",
    "prefectureId": "danyi"
  },
  {
    "id": "est-mono-1",
    "label": "Est-Mono 1",
    "prefectureId": "est-mono"
  },
  {
    "id": "est-mono-2",
    "label": "Est-Mono 2",
    "prefectureId": "est-mono"
  },
  {
    "id": "est-mono-3",
    "label": "Est-Mono 3",
    "prefectureId": "est-mono"
  },
  {
    "id": "haho-1",
    "label": "Haho 1",
    "prefectureId": "haho"
  },
  {
    "id": "haho-2",
    "label": "Haho 2",
    "prefectureId": "haho"
  },
  {
    "id": "haho-3",
    "label": "Haho 3",
    "prefectureId": "haho"
  },
  {
    "id": "haho-4",
    "label": "Haho 4",
    "prefectureId": "haho"
  },
  {
    "id": "kloto-1",
    "label": "Kloto 1",
    "prefectureId": "kloto"
  },
  {
    "id": "kloto-2",
    "label": "Kloto 2",
    "prefectureId": "kloto"
  },
  {
    "id": "kloto-3",
    "label": "Kloto 3",
    "prefectureId": "kloto"
  },
  {
    "id": "kpele-1",
    "label": "Kpele 1",
    "prefectureId": "kpele"
  },
  {
    "id": "kpele-2",
    "label": "Kpele 2",
    "prefectureId": "kpele"
  },
  {
    "id": "moyen-mono-1",
    "label": "Moyen-Mono 1",
    "prefectureId": "moyen-mono"
  },
  {
    "id": "moyen-mono-2",
    "label": "Moyen-Mono 2",
    "prefectureId": "moyen-mono"
  },
  {
    "id": "ogou-1",
    "label": "Ogou 1",
    "prefectureId": "ogou"
  },
  {
    "id": "ogou-2",
    "label": "Ogou 2",
    "prefectureId": "ogou"
  },
  {
    "id": "ogou-3",
    "label": "Ogou 3",
    "prefectureId": "ogou"
  },
  {
    "id": "ogou-4",
    "label": "Ogou 4",
    "prefectureId": "ogou"
  },
  {
    "id": "wawa-1",
    "label": "Wawa 1",
    "prefectureId": "wawa"
  },
  {
    "id": "wawa-2",
    "label": "Wawa 2",
    "prefectureId": "wawa"
  },
  {
    "id": "wawa-3",
    "label": "Wawa 3",
    "prefectureId": "wawa"
  },
  {
    "id": "blitta-1",
    "label": "Blitta 1",
    "prefectureId": "blitta"
  },
  {
    "id": "blitta-2",
    "label": "Blitta 2",
    "prefectureId": "blitta"
  },
  {
    "id": "blitta-3",
    "label": "Blitta 3",
    "prefectureId": "blitta"
  },
  {
    "id": "sotouboua-1",
    "label": "Sotouboua 1",
    "prefectureId": "sotouboua"
  },
  {
    "id": "sotouboua-2",
    "label": "Sotouboua 2",
    "prefectureId": "sotouboua"
  },
  {
    "id": "sotouboua-3",
    "label": "Sotouboua 3",
    "prefectureId": "sotouboua"
  },
  {
    "id": "tchamba-1",
    "label": "Tchamba 1",
    "prefectureId": "tchamba"
  },
  {
    "id": "tchamba-2",
    "label": "Tchamba 2",
    "prefectureId": "tchamba"
  },
  {
    "id": "tchamba-3",
    "label": "Tchamba 3",
    "prefectureId": "tchamba"
  },
  {
    "id": "tchaoudjo-1",
    "label": "Tchaoudjo 1",
    "prefectureId": "tchaoudjo"
  },
  {
    "id": "tchaoudjo-2",
    "label": "Tchaoudjo 2",
    "prefectureId": "tchaoudjo"
  },
  {
    "id": "tchaoudjo-3",
    "label": "Tchaoudjo 3",
    "prefectureId": "tchaoudjo"
  },
  {
    "id": "tchaoudjo-4",
    "label": "Tchaoudjo 4",
    "prefectureId": "tchaoudjo"
  },
  {
    "id": "mo-1",
    "label": "Mô 1",
    "prefectureId": "mo"
  },
  {
    "id": "mo-2",
    "label": "Mô 2",
    "prefectureId": "mo"
  },
  {
    "id": "assoli-1",
    "label": "Assoli 1",
    "prefectureId": "assoli"
  },
  {
    "id": "assoli-2",
    "label": "Assoli 2",
    "prefectureId": "assoli"
  },
  {
    "id": "assoli-3",
    "label": "Assoli 3",
    "prefectureId": "assoli"
  },
  {
    "id": "bassar-1",
    "label": "Bassar 1",
    "prefectureId": "bassar"
  },
  {
    "id": "bassar-2",
    "label": "Bassar 2",
    "prefectureId": "bassar"
  },
  {
    "id": "bassar-3",
    "label": "Bassar 3",
    "prefectureId": "bassar"
  },
  {
    "id": "bassar-4",
    "label": "Bassar 4",
    "prefectureId": "bassar"
  },
  {
    "id": "binah-1",
    "label": "Binah 1",
    "prefectureId": "binah"
  },
  {
    "id": "binah-2",
    "label": "Binah 2",
    "prefectureId": "binah"
  },
  {
    "id": "dankpen-1",
    "label": "Dankpen 1",
    "prefectureId": "dankpen"
  },
  {
    "id": "dankpen-2",
    "label": "Dankpen 2",
    "prefectureId": "dankpen"
  },
  {
    "id": "dankpen-3",
    "label": "Dankpen 3",
    "prefectureId": "dankpen"
  },
  {
    "id": "doufelgou-1",
    "label": "Doufelgou 1",
    "prefectureId": "doufelgou"
  },
  {
    "id": "doufelgou-2",
    "label": "Doufelgou 2",
    "prefectureId": "doufelgou"
  },
  {
    "id": "kozah-1",
    "label": "Kozah 1",
    "prefectureId": "kozah"
  },
  {
    "id": "kozah-2",
    "label": "Kozah 2",
    "prefectureId": "kozah"
  },
  {
    "id": "kozah-3",
    "label": "Kozah 3",
    "prefectureId": "kozah"
  },
  {
    "id": "kozah-4",
    "label": "Kozah 4",
    "prefectureId": "kozah"
  },
  {
    "id": "keran-1",
    "label": "Keran 1",
    "prefectureId": "keran"
  },
  {
    "id": "keran-2",
    "label": "Keran 2",
    "prefectureId": "keran"
  },
  {
    "id": "keran-3",
    "label": "Keran 3",
    "prefectureId": "keran"
  },
  {
    "id": "oti-1",
    "label": "Oti 1",
    "prefectureId": "oti"
  },
  {
    "id": "oti-2",
    "label": "Oti 2",
    "prefectureId": "oti"
  },
  {
    "id": "oti-sud-1",
    "label": "Oti Sud 1",
    "prefectureId": "oti-sud"
  },
  {
    "id": "oti-sud-2",
    "label": "Oti Sud 2",
    "prefectureId": "oti-sud"
  },
  {
    "id": "tandjoare-1",
    "label": "Tandjoare 1",
    "prefectureId": "tandjoare"
  },
  {
    "id": "tandjoare-2",
    "label": "Tandjoare 2",
    "prefectureId": "tandjoare"
  },
  {
    "id": "tone-1",
    "label": "Tone 1",
    "prefectureId": "tone"
  },
  {
    "id": "tone-2",
    "label": "Tone 2",
    "prefectureId": "tone"
  },
  {
    "id": "tone-3",
    "label": "Tone 3",
    "prefectureId": "tone"
  },
  {
    "id": "tone-4",
    "label": "Tone 4",
    "prefectureId": "tone"
  },
  {
    "id": "cinkasse-1",
    "label": "Cinkasse 1",
    "prefectureId": "cinkasse"
  },
  {
    "id": "cinkasse-2",
    "label": "Cinkasse 2",
    "prefectureId": "cinkasse"
  },
  {
    "id": "kpendjal-1",
    "label": "Kpendjal 1",
    "prefectureId": "kpendjal"
  },
  {
    "id": "kpendjal-2",
    "label": "Kpendjal 2",
    "prefectureId": "kpendjal"
  },
  {
    "id": "kpendjal-ouest-1",
    "label": "Kpendjal Ouest 1",
    "prefectureId": "kpendjal-ouest"
  },
  {
    "id": "kpendjal-ouest-2",
    "label": "Kpendjal Ouest 2",
    "prefectureId": "kpendjal-ouest"
  }
];

export const CANTONS: CantonItem[] = [
  {
    "id": "agoe-nyive",
    "label": "Agoé-Nyivé",
    "communeId": "agoe-nyive-1"
  },
  {
    "id": "legbassito",
    "label": "Légbassito",
    "communeId": "agoe-nyive-2"
  },
  {
    "id": "vakpossito",
    "label": "Vakpossito",
    "communeId": "agoe-nyive-3"
  },
  {
    "id": "togble",
    "label": "Togblé",
    "communeId": "agoe-nyive-4"
  },
  {
    "id": "zanguera",
    "label": "Zanguéra",
    "communeId": "agoe-nyive-5"
  },
  {
    "id": "adetikope",
    "label": "Adétikopé",
    "communeId": "agoe-nyive-6"
  },
  {
    "id": "be-est",
    "label": "Bè-Est",
    "communeId": "golfe-1"
  },
  {
    "id": "hedzranawoe",
    "label": "Bè-Centre",
    "communeId": "golfe-2"
  },
  {
    "id": "doumassesse",
    "label": "Bè-Ouest",
    "communeId": "golfe-3"
  },
  {
    "id": "amoutive",
    "label": "Amoutivé",
    "communeId": "golfe-4"
  },
  {
    "id": "aflao-gakli",
    "label": "Aflao-Gakli",
    "communeId": "golfe-5"
  },
  {
    "id": "baguida",
    "label": "Baguida",
    "communeId": "golfe-6"
  },
  {
    "id": "aflao-sagbado",
    "label": "Aflao-Sagbado",
    "communeId": "golfe-7"
  },
  {
    "id": "ando",
    "label": "Ando",
    "communeId": "ave-1"
  },
  {
    "id": "asahoun",
    "label": "Asahoun",
    "communeId": "ave-1"
  },
  {
    "id": "keve",
    "label": "Kévé",
    "communeId": "ave-1"
  },
  {
    "id": "tovegan",
    "label": "Tovégan",
    "communeId": "ave-1"
  },
  {
    "id": "zolo",
    "label": "Zolo",
    "communeId": "ave-1"
  },
  {
    "id": "akepe",
    "label": "Aképé",
    "communeId": "ave-2"
  },
  {
    "id": "badja",
    "label": "Badja",
    "communeId": "ave-2"
  },
  {
    "id": "noepe",
    "label": "Noépé",
    "communeId": "ave-2"
  },
  {
    "id": "afagnagan",
    "label": "Afagnagan",
    "communeId": "bas-mono-1"
  },
  {
    "id": "afagnan-gbleta",
    "label": "Afagnan-Gbléta",
    "communeId": "bas-mono-1"
  },
  {
    "id": "agomeglouzou",
    "label": "Agomé-Glouzou",
    "communeId": "bas-mono-1"
  },
  {
    "id": "kpetsou",
    "label": "Kpétsou",
    "communeId": "bas-mono-1"
  },
  {
    "id": "agbetiko",
    "label": "Agbétiko",
    "communeId": "bas-mono-2"
  },
  {
    "id": "attitongon",
    "label": "Attitongon",
    "communeId": "bas-mono-2"
  },
  {
    "id": "hompou",
    "label": "Hompou",
    "communeId": "bas-mono-2"
  },
  {
    "id": "aneho",
    "label": "Aného",
    "communeId": "lacs-1"
  },
  {
    "id": "glidji",
    "label": "Glidji",
    "communeId": "lacs-1"
  },
  {
    "id": "villeaneho",
    "label": "Ville Aného",
    "communeId": "lacs-1"
  },
  {
    "id": "agouegan",
    "label": "Agouégan",
    "communeId": "lacs-2"
  },
  {
    "id": "aklakou",
    "label": "Aklakou",
    "communeId": "lacs-2"
  },
  {
    "id": "agbedrafo",
    "label": "Agbodrafo",
    "communeId": "lacs-3"
  },
  {
    "id": "anfoin",
    "label": "Anfoin",
    "communeId": "lacs-4"
  },
  {
    "id": "fiata",
    "label": "Fiata",
    "communeId": "lacs-4"
  },
  {
    "id": "ganave",
    "label": "Ganavé",
    "communeId": "lacs-4"
  },
  {
    "id": "vogan",
    "label": "Vogan",
    "communeId": "vo-1"
  },
  {
    "id": "vo-koutime",
    "label": "Vo-Koutimé",
    "communeId": "vo-1"
  },
  {
    "id": "anyronkope",
    "label": "Anyronkopé",
    "communeId": "vo-2"
  },
  {
    "id": "togoville",
    "label": "Togoville",
    "communeId": "vo-2"
  },
  {
    "id": "dagbati",
    "label": "Dagbati",
    "communeId": "vo-3"
  },
  {
    "id": "dzrekpo",
    "label": "Dzrékpo",
    "communeId": "vo-3"
  },
  {
    "id": "mome",
    "label": "Momé",
    "communeId": "vo-3"
  },
  {
    "id": "akoumape",
    "label": "Akoumapé",
    "communeId": "vo-4"
  },
  {
    "id": "hahotoe",
    "label": "Hahotoé",
    "communeId": "vo-4"
  },
  {
    "id": "sevagan",
    "label": "Sévagan",
    "communeId": "vo-4"
  },
  {
    "id": "amoussime",
    "label": "Amoussime",
    "communeId": "yoto-1"
  },
  {
    "id": "kini-kondji",
    "label": "Kini Kondji",
    "communeId": "yoto-1"
  },
  {
    "id": "kouve",
    "label": "Kouvé",
    "communeId": "yoto-1"
  },
  {
    "id": "tabligbo",
    "label": "Tabligbo",
    "communeId": "yoto-1"
  },
  {
    "id": "zafi",
    "label": "Zafi",
    "communeId": "yoto-2"
  },
  {
    "id": "ahepe",
    "label": "Ahépé",
    "communeId": "yoto-2"
  },
  {
    "id": "tchekpo",
    "label": "Tchékpo",
    "communeId": "yoto-2"
  },
  {
    "id": "esse-godjin",
    "label": "Essé-Godjin",
    "communeId": "yoto-3"
  },
  {
    "id": "gboto",
    "label": "Gboto",
    "communeId": "yoto-3"
  },
  {
    "id": "sedome",
    "label": "Sédomé",
    "communeId": "yoto-3"
  },
  {
    "id": "tokpli",
    "label": "Tokpli",
    "communeId": "yoto-3"
  },
  {
    "id": "tomety-kondji",
    "label": "Tométy-Kondji",
    "communeId": "yoto-3"
  },
  {
    "id": "abobo",
    "label": "Abobo",
    "communeId": "zio-1"
  },
  {
    "id": "dalave",
    "label": "Dalavé",
    "communeId": "zio-1"
  },
  {
    "id": "davie",
    "label": "Davié",
    "communeId": "zio-1"
  },
  {
    "id": "djagble",
    "label": "Djagblé",
    "communeId": "zio-1"
  },
  {
    "id": "gbatope",
    "label": "Gbatopé",
    "communeId": "zio-1"
  },
  {
    "id": "gblainvie",
    "label": "Gblainvié",
    "communeId": "zio-1"
  },
  {
    "id": "kpogame",
    "label": "Kpomé",
    "communeId": "zio-1"
  },
  {
    "id": "tsevie",
    "label": "Tsevié",
    "communeId": "zio-1"
  },
  {
    "id": "bolou",
    "label": "Bolou",
    "communeId": "zio-2"
  },
  {
    "id": "kovie",
    "label": "Kovié",
    "communeId": "zio-2"
  },
  {
    "id": "mission-tove",
    "label": "Mission-Tové",
    "communeId": "zio-2"
  },
  {
    "id": "wli",
    "label": "Wli",
    "communeId": "zio-2"
  },
  {
    "id": "agbelouve",
    "label": "Agbélouvé",
    "communeId": "zio-3"
  },
  {
    "id": "game1",
    "label": "Gamé",
    "communeId": "zio-3"
  },
  {
    "id": "gape-centre",
    "label": "Gapé-Centre",
    "communeId": "zio-4"
  },
  {
    "id": "gape-kpodji",
    "label": "Gapé-Kpodji",
    "communeId": "zio-4"
  },
  {
    "id": "badou",
    "label": "Badou",
    "communeId": "wawa-1"
  },
  {
    "id": "kessibo",
    "label": "Késsibo",
    "communeId": "wawa-1"
  },
  {
    "id": "kpete-bena",
    "label": "Kpété-Bena",
    "communeId": "wawa-1"
  },
  {
    "id": "tomegbe",
    "label": "Tomégbé",
    "communeId": "wawa-1"
  },
  {
    "id": "eketo",
    "label": "Ekéto",
    "communeId": "wawa-2"
  },
  {
    "id": "gbadi-n’kougna",
    "label": "Gbadi-N’Kougna",
    "communeId": "wawa-2"
  },
  {
    "id": "gobe",
    "label": "Gobé",
    "communeId": "wawa-2"
  },
  {
    "id": "zogbegan",
    "label": "Zogbegan",
    "communeId": "wawa-3"
  },
  {
    "id": "doume",
    "label": "Doumé",
    "communeId": "wawa-3"
  },
  {
    "id": "klabe-efoukpa",
    "label": "Klabé-Efoukpa",
    "communeId": "wawa-3"
  },
  {
    "id": "okou",
    "label": "Okou",
    "communeId": "wawa-3"
  },
  {
    "id": "ounabe",
    "label": "Ounabé",
    "communeId": "wawa-3"
  },
  {
    "id": "ahassome",
    "label": "Ahassomè",
    "communeId": "moyen-mono-1"
  },
  {
    "id": "tado",
    "label": "Tado",
    "communeId": "moyen-mono-1"
  },
  {
    "id": "tohoun",
    "label": "Tohoun",
    "communeId": "moyen-mono-1"
  },
  {
    "id": "kpekpleme",
    "label": "Kpékplémé",
    "communeId": "moyen-mono-2"
  },
  {
    "id": "saligbe",
    "label": "Saligbé",
    "communeId": "moyen-mono-2"
  },
  {
    "id": "katome",
    "label": "Katomé",
    "communeId": "moyen-mono-2"
  },
  {
    "id": "djama",
    "label": "Djama",
    "communeId": "ogou-1"
  },
  {
    "id": "gnagna",
    "label": "Gnagna",
    "communeId": "ogou-1"
  },
  {
    "id": "woudou",
    "label": "Woudou",
    "communeId": "ogou-1"
  },
  {
    "id": "akpare",
    "label": "Akparé",
    "communeId": "ogou-2"
  },
  {
    "id": "datcha",
    "label": "Datcha",
    "communeId": "ogou-2"
  },
  {
    "id": "katore",
    "label": "Katoré",
    "communeId": "ogou-2"
  },
  {
    "id": "glei",
    "label": "Gléi",
    "communeId": "ogou-3"
  },
  {
    "id": "ountivou",
    "label": "Ountivou",
    "communeId": "ogou-4"
  },
  {
    "id": "kpele-akata",
    "label": "Kpélé-Akata",
    "communeId": "kpele-1"
  },
  {
    "id": "kpele-dawlotou",
    "label": "Kpélé-Dawlotou",
    "communeId": "kpele-1"
  },
  {
    "id": "kpele-novive",
    "label": "Kpélé-Novivé",
    "communeId": "kpele-1"
  },
  {
    "id": "kpele-govie",
    "label": "Kpélé-Govié",
    "communeId": "kpele-1"
  },
  {
    "id": "kpele-dutoe",
    "label": "Kpélé-Dutoé",
    "communeId": "kpele-2"
  },
  {
    "id": "kpele-centre",
    "label": "Kpélé-Centre",
    "communeId": "kpele-2"
  },
  {
    "id": "kpele-gbaledze",
    "label": "Kpélé-Gbalédzé",
    "communeId": "kpele-2"
  },
  {
    "id": "kpele-kame",
    "label": "Kpélé-Kamé",
    "communeId": "kpele-2"
  },
  {
    "id": "kpele-nord",
    "label": "Kpélé-Nord",
    "communeId": "kpele-2"
  },
  {
    "id": "kpalime",
    "label": "Kpalimé",
    "communeId": "kloto-1"
  },
  {
    "id": "hanyigba",
    "label": "Hanyigba",
    "communeId": "kloto-1"
  },
  {
    "id": "kpadape",
    "label": "Kpadapé",
    "communeId": "kloto-1"
  },
  {
    "id": "tome",
    "label": "Tomé",
    "communeId": "kloto-1"
  },
  {
    "id": "tove",
    "label": "Tové",
    "communeId": "kloto-1"
  },
  {
    "id": "wome",
    "label": "Womé",
    "communeId": "kloto-1"
  },
  {
    "id": "gbalave",
    "label": "Gbalavé",
    "communeId": "kloto-1"
  },
  {
    "id": "yokele",
    "label": "Yokélé",
    "communeId": "kloto-1"
  },
  {
    "id": "lavie",
    "label": "Lavié",
    "communeId": "kloto-2"
  },
  {
    "id": "lavie-apedome",
    "label": "Lavié-Apédomé",
    "communeId": "kloto-2"
  },
  {
    "id": "kpime",
    "label": "Kpimé",
    "communeId": "kloto-2"
  },
  {
    "id": "agometomegbe",
    "label": "Agomé-Tomégbé",
    "communeId": "kloto-3"
  },
  {
    "id": "agome-yoh",
    "label": "Agomé-Yoh",
    "communeId": "kloto-3"
  },
  {
    "id": "kuma",
    "label": "Kuma",
    "communeId": "kloto-3"
  },
  {
    "id": "atsave",
    "label": "Atsavé",
    "communeId": "haho-1"
  },
  {
    "id": "dalia",
    "label": "Dalia",
    "communeId": "haho-1"
  },
  {
    "id": "notse",
    "label": "Notsé",
    "communeId": "haho-1"
  },
  {
    "id": "asrama",
    "label": "Asrama",
    "communeId": "haho-2"
  },
  {
    "id": "djemeni",
    "label": "Djéméni",
    "communeId": "haho-2"
  },
  {
    "id": "akpakpakpe",
    "label": "Akpakpakpe",
    "communeId": "haho-3"
  },
  {
    "id": "kpedome",
    "label": "Kpédomé",
    "communeId": "haho-3"
  },
  {
    "id": "hahomegbe",
    "label": "Hahomegbe",
    "communeId": "haho-3"
  },
  {
    "id": "ayito",
    "label": "Ayito",
    "communeId": "haho-4"
  },
  {
    "id": "wahala",
    "label": "Wahala",
    "communeId": "haho-4"
  },
  {
    "id": "danyi-attigba",
    "label": "Danyi-Attigba",
    "communeId": "danyi-1"
  },
  {
    "id": "danyi-kakpa",
    "label": "Danyi-Kakpa",
    "communeId": "danyi-1"
  },
  {
    "id": "yikpa",
    "label": "Yikpa",
    "communeId": "danyi-1"
  },
  {
    "id": "ahlon",
    "label": "Ahlon",
    "communeId": "danyi-2"
  },
  {
    "id": "danyi-elavagno",
    "label": "Danyi-Elavagno",
    "communeId": "danyi-2"
  },
  {
    "id": "danyikpeto-evita",
    "label": "Danyi-Kpeto-Evita",
    "communeId": "danyi-2"
  },
  {
    "id": "elavagnon",
    "label": "Elavagnon",
    "communeId": "est-mono-1"
  },
  {
    "id": "gbadjahe",
    "label": "Gbadjahè",
    "communeId": "est-mono-1"
  },
  {
    "id": "badincope",
    "label": "Badin-Copé",
    "communeId": "est-mono-2"
  },
  {
    "id": "kamina",
    "label": "Kamina",
    "communeId": "est-mono-2"
  },
  {
    "id": "moretan",
    "label": "Morétan",
    "communeId": "est-mono-2"
  },
  {
    "id": "kpessi",
    "label": "Kpéssi",
    "communeId": "est-mono-3"
  },
  {
    "id": "nyamassila",
    "label": "Nyamassila",
    "communeId": "est-mono-3"
  },
  {
    "id": "agouagbetiko",
    "label": "Agou-Nyogbo-Agbetiko",
    "communeId": "agou-1"
  },
  {
    "id": "agou-akplolo",
    "label": "Agou-Akplolo",
    "communeId": "agou-1"
  },
  {
    "id": "agou-atigbe",
    "label": "Agou-Atigbé",
    "communeId": "agou-1"
  },
  {
    "id": "agou-iboe",
    "label": "Agou-Iboé",
    "communeId": "agou-1"
  },
  {
    "id": "agou-kebo",
    "label": "Agou-Kébo",
    "communeId": "agou-1"
  },
  {
    "id": "agou-nyogbo",
    "label": "Agou-Nyogbo",
    "communeId": "agou-1"
  },
  {
    "id": "agou-tavie",
    "label": "Agou-Tavié",
    "communeId": "agou-1"
  },
  {
    "id": "gadja",
    "label": "Gadja",
    "communeId": "agou-1"
  },
  {
    "id": "kati",
    "label": "Kati",
    "communeId": "agou-1"
  },
  {
    "id": "assahoun-fiagbe",
    "label": "Assahoun-Fiagbé",
    "communeId": "agou-1"
  },
  {
    "id": "klonou",
    "label": "Klonou",
    "communeId": "agou-1"
  },
  {
    "id": "agotime-nord",
    "label": "Agotime-Nord",
    "communeId": "agou-2"
  },
  {
    "id": "agotime-sud(adzakpa)",
    "label": "Agotime-Sud(Adzakpa)",
    "communeId": "agou-2"
  },
  {
    "id": "amoussoukope",
    "label": "Amoussoukopé",
    "communeId": "agou-2"
  },
  {
    "id": "djon",
    "label": "Djon",
    "communeId": "akebou-1"
  },
  {
    "id": "gbende",
    "label": "Gbendè",
    "communeId": "akebou-1"
  },
  {
    "id": "kougnohou",
    "label": "Kougnohou",
    "communeId": "akebou-1"
  },
  {
    "id": "veh",
    "label": "Veh",
    "communeId": "akebou-1"
  },
  {
    "id": "yala",
    "label": "Yala",
    "communeId": "akebou-1"
  },
  {
    "id": "kamina-akebou",
    "label": "Kamina-Akébou",
    "communeId": "akebou-2"
  },
  {
    "id": "kpalave",
    "label": "Kpalavé",
    "communeId": "akebou-2"
  },
  {
    "id": "seregbene",
    "label": "Sérégbénè",
    "communeId": "akebou-2"
  },
  {
    "id": "adiva",
    "label": "Adiva",
    "communeId": "amou-1"
  },
  {
    "id": "imle",
    "label": "Imlè",
    "communeId": "amou-1"
  },
  {
    "id": "ouma(amlame)",
    "label": "Ouma(Amlamé)",
    "communeId": "amou-1"
  },
  {
    "id": "amou-oblo",
    "label": "Amou-Oblo",
    "communeId": "amou-2"
  },
  {
    "id": "ekpegnon",
    "label": "Ekpégnon",
    "communeId": "amou-2"
  },
  {
    "id": "kpategan",
    "label": "Kpatégan",
    "communeId": "amou-2"
  },
  {
    "id": "sodo",
    "label": "Sodo",
    "communeId": "amou-2"
  },
  {
    "id": "avedji-itadji",
    "label": "Avédji-Itadji",
    "communeId": "amou-3"
  },
  {
    "id": "evou",
    "label": "Evou",
    "communeId": "amou-3"
  },
  {
    "id": "game",
    "label": "Gamé",
    "communeId": "amou-3"
  },
  {
    "id": "hiheatro",
    "label": "Hihéatro",
    "communeId": "amou-3"
  },
  {
    "id": "okpakoue",
    "label": "Okpahoé",
    "communeId": "amou-3"
  },
  {
    "id": "otadi",
    "label": "Otadi",
    "communeId": "amou-3"
  },
  {
    "id": "temedja",
    "label": "Témédja",
    "communeId": "amou-3"
  },
  {
    "id": "anie",
    "label": "Anié",
    "communeId": "anie-1"
  },
  {
    "id": "kolo-kope",
    "label": "Kolo-Kopé",
    "communeId": "anie-1"
  },
  {
    "id": "palakoko",
    "label": "Palakoko",
    "communeId": "anie-1"
  },
  {
    "id": "adogbenou",
    "label": "Adogbenou",
    "communeId": "anie-2"
  },
  {
    "id": "atchinedji",
    "label": "Atchinédji",
    "communeId": "anie-2"
  },
  {
    "id": "glitto",
    "label": "Glitto",
    "communeId": "anie-2"
  },
  {
    "id": "adjeide",
    "label": "Adjéidè",
    "communeId": "tchamba-1"
  },
  {
    "id": "affem",
    "label": "Affem",
    "communeId": "tchamba-1"
  },
  {
    "id": "alibii",
    "label": "Alibi 1",
    "communeId": "tchamba-1"
  },
  {
    "id": "larini",
    "label": "Larini",
    "communeId": "tchamba-1"
  },
  {
    "id": "tchamba",
    "label": "Tchamba",
    "communeId": "tchamba-1"
  },
  {
    "id": "bago",
    "label": "Bago",
    "communeId": "tchamba-2"
  },
  {
    "id": "koussountou",
    "label": "Koussountou",
    "communeId": "tchamba-2"
  },
  {
    "id": "balanka",
    "label": "Balanka",
    "communeId": "tchamba-3"
  },
  {
    "id": "goubi",
    "label": "Goubi",
    "communeId": "tchamba-3"
  },
  {
    "id": "kaboli",
    "label": "Kaboli",
    "communeId": "tchamba-3"
  },
  {
    "id": "kadambara",
    "label": "Kadambara",
    "communeId": "tchaoudjo-1"
  },
  {
    "id": "kpangalam",
    "label": "Kpangalam",
    "communeId": "tchaoudjo-1"
  },
  {
    "id": "sokode(komah)",
    "label": "Sokodé (Komah)",
    "communeId": "tchaoudjo-1"
  },
  {
    "id": "tchalo",
    "label": "Tchalo",
    "communeId": "tchaoudjo-1"
  },
  {
    "id": "kparatao",
    "label": "Kparatao",
    "communeId": "tchaoudjo-1"
  },
  {
    "id": "lama-tessi",
    "label": "Lama-Tessi",
    "communeId": "tchaoudjo-2"
  },
  {
    "id": "aleheride",
    "label": "Aléhéridè",
    "communeId": "tchaoudjo-3"
  },
  {
    "id": "amaide",
    "label": "Amaidè",
    "communeId": "tchaoudjo-3"
  },
  {
    "id": "kemeni",
    "label": "Kéméni",
    "communeId": "tchaoudjo-3"
  },
  {
    "id": "kolina",
    "label": "Kolina",
    "communeId": "tchaoudjo-3"
  },
  {
    "id": "agoulou",
    "label": "Agouloudè",
    "communeId": "tchaoudjo-4"
  },
  {
    "id": "kpassouade",
    "label": "Kpassouadè",
    "communeId": "tchaoudjo-4"
  },
  {
    "id": "wassarabo",
    "label": "Wassarabou",
    "communeId": "tchaoudjo-4"
  },
  {
    "id": "kaniamboua",
    "label": "Kaniamboua",
    "communeId": "sotouboua-1"
  },
  {
    "id": "sotouboua",
    "label": "Sotouboua",
    "communeId": "sotouboua-1"
  },
  {
    "id": "tabinde",
    "label": "Tabindè",
    "communeId": "sotouboua-1"
  },
  {
    "id": "adjengre",
    "label": "Adjengré",
    "communeId": "sotouboua-2"
  },
  {
    "id": "aouda",
    "label": "Aouda",
    "communeId": "sotouboua-2"
  },
  {
    "id": "fazao",
    "label": "Fazao",
    "communeId": "sotouboua-2"
  },
  {
    "id": "sessaro",
    "label": "Séssaro",
    "communeId": "sotouboua-2"
  },
  {
    "id": "titigbe",
    "label": "Titigbé",
    "communeId": "sotouboua-2"
  },
  {
    "id": "bodjonde",
    "label": "Bodjondè",
    "communeId": "sotouboua-3"
  },
  {
    "id": "kazaboua",
    "label": "Kazaboua",
    "communeId": "sotouboua-3"
  },
  {
    "id": "tchebebe",
    "label": "Tchébébé",
    "communeId": "sotouboua-3"
  },
  {
    "id": "blitta-gare",
    "label": "Blitta-Gare",
    "communeId": "blitta-1"
  },
  {
    "id": "pagala-gare",
    "label": "Pagala-Gare",
    "communeId": "blitta-1"
  },
  {
    "id": "waragni",
    "label": "Waragni",
    "communeId": "blitta-1"
  },
  {
    "id": "doufouli",
    "label": "Doufouli",
    "communeId": "blitta-1"
  },
  {
    "id": "blitta-village",
    "label": "Blitta-Village",
    "communeId": "blitta-1"
  },
  {
    "id": "tchaloude",
    "label": "Tchaloudè",
    "communeId": "blitta-1"
  },
  {
    "id": "yaloumbe",
    "label": "Yaloumbè",
    "communeId": "blitta-1"
  },
  {
    "id": "agbandi",
    "label": "Agbandi",
    "communeId": "blitta-2"
  },
  {
    "id": "langabou",
    "label": "Langabou",
    "communeId": "blitta-2"
  },
  {
    "id": "koffiti",
    "label": "Koffiti",
    "communeId": "blitta-2"
  },
  {
    "id": "tchare-baou",
    "label": "Tcharè-Baou",
    "communeId": "blitta-2"
  },
  {
    "id": "mpoti",
    "label": "M'poti",
    "communeId": "blitta-3"
  },
  {
    "id": "tintchro",
    "label": "Tintchro",
    "communeId": "blitta-3"
  },
  {
    "id": "atchintse",
    "label": "Atchintsè",
    "communeId": "blitta-3"
  },
  {
    "id": "diguengue",
    "label": "Diguengué",
    "communeId": "blitta-3"
  },
  {
    "id": "yegue",
    "label": "Yégué",
    "communeId": "blitta-3"
  },
  {
    "id": "tchifama",
    "label": "Tchifama",
    "communeId": "blitta-3"
  },
  {
    "id": "dikpeleou",
    "label": "Dikpéléou",
    "communeId": "blitta-3"
  },
  {
    "id": "katchenke",
    "label": "Katchenkè",
    "communeId": "blitta-3"
  },
  {
    "id": "pagala-village",
    "label": "Pagala-Village",
    "communeId": "blitta-3"
  },
  {
    "id": "welly",
    "label": "Welly",
    "communeId": "blitta-3"
  },
  {
    "id": "boulohou",
    "label": "Boulohou",
    "communeId": "mo-1"
  },
  {
    "id": "djarkpanga",
    "label": "Djarkpanga",
    "communeId": "mo-1"
  },
  {
    "id": "kagningbara",
    "label": "Kagningbara",
    "communeId": "mo-1"
  },
  {
    "id": "saiboude",
    "label": "Saïboudè",
    "communeId": "mo-2"
  },
  {
    "id": "tindjassi",
    "label": "Tindjassi",
    "communeId": "mo-2"
  },
  {
    "id": "bafilo",
    "label": "Bafilo",
    "communeId": "assoli-1"
  },
  {
    "id": "boulade",
    "label": "Bouladè",
    "communeId": "assoli-1"
  },
  {
    "id": "dako",
    "label": "Dako",
    "communeId": "assoli-1"
  },
  {
    "id": "aledjo",
    "label": "Alédjo",
    "communeId": "assoli-2"
  },
  {
    "id": "koumonde",
    "label": "Koumondè",
    "communeId": "assoli-2"
  },
  {
    "id": "soudou",
    "label": "Soudou",
    "communeId": "assoli-3"
  },
  {
    "id": "lama",
    "label": "Lama",
    "communeId": "kozah-1"
  },
  {
    "id": "landa",
    "label": "Landa",
    "communeId": "kozah-1"
  },
  {
    "id": "lassa",
    "label": "Lassa",
    "communeId": "kozah-1"
  },
  {
    "id": "soumdina",
    "label": "Soumdina",
    "communeId": "kozah-1"
  },
  {
    "id": "koumea",
    "label": "Kouméa",
    "communeId": "kozah-2"
  },
  {
    "id": "pya",
    "label": "Pya",
    "communeId": "kozah-2"
  },
  {
    "id": "sarakawa",
    "label": "Sarakawa",
    "communeId": "kozah-2"
  },
  {
    "id": "tchare",
    "label": "Tcharè",
    "communeId": "kozah-2"
  },
  {
    "id": "tchitchao",
    "label": "Tchitchao",
    "communeId": "kozah-2"
  },
  {
    "id": "yade",
    "label": "Yadè",
    "communeId": "kozah-2"
  },
  {
    "id": "bohou",
    "label": "Bohou",
    "communeId": "kozah-2"
  },
  {
    "id": "awandjelo",
    "label": "Awandjelo",
    "communeId": "kozah-3"
  },
  {
    "id": "kpinzinde",
    "label": "Kpinzindè",
    "communeId": "kozah-3"
  },
  {
    "id": "atchangbade",
    "label": "Atchangbadè",
    "communeId": "kozah-4"
  },
  {
    "id": "djamde",
    "label": "Djamdè",
    "communeId": "kozah-4"
  },
  {
    "id": "agbande-yaka",
    "label": "Agbandè-Yaka",
    "communeId": "doufelgou-1"
  },
  {
    "id": "baga",
    "label": "Baga",
    "communeId": "doufelgou-1"
  },
  {
    "id": "koka",
    "label": "Koka",
    "communeId": "doufelgou-1"
  },
  {
    "id": "massedena",
    "label": "Massédéna",
    "communeId": "doufelgou-1"
  },
  {
    "id": "niamtougou",
    "label": "Niamtougou",
    "communeId": "doufelgou-1"
  },
  {
    "id": "pouda",
    "label": "Pouda",
    "communeId": "doufelgou-1"
  },
  {
    "id": "siou",
    "label": "Siou",
    "communeId": "doufelgou-1"
  },
  {
    "id": "tenega",
    "label": "Ténéga",
    "communeId": "doufelgou-1"
  },
  {
    "id": "defale",
    "label": "Défalé",
    "communeId": "doufelgou-2"
  },
  {
    "id": "kpaha",
    "label": "Kpaha",
    "communeId": "doufelgou-2"
  },
  {
    "id": "alloum",
    "label": "Alloum",
    "communeId": "doufelgou-2"
  },
  {
    "id": "kadjala",
    "label": "Kadjala",
    "communeId": "doufelgou-2"
  },
  {
    "id": "leon",
    "label": "Léon",
    "communeId": "doufelgou-2"
  },
  {
    "id": "tchore",
    "label": "Tchoré",
    "communeId": "doufelgou-2"
  },
  {
    "id": "bassar",
    "label": "Bassar",
    "communeId": "bassar-1"
  },
  {
    "id": "kalanga",
    "label": "Kalanga",
    "communeId": "bassar-1"
  },
  {
    "id": "baghan",
    "label": "Baghan",
    "communeId": "bassar-1"
  },
  {
    "id": "bandjeli",
    "label": "Bandjeli",
    "communeId": "bassar-2"
  },
  {
    "id": "bitchabe",
    "label": "Bitchabe",
    "communeId": "bassar-2"
  },
  {
    "id": "dimouri",
    "label": "Dimouri",
    "communeId": "bassar-2"
  },
  {
    "id": "kabou",
    "label": "Kabou",
    "communeId": "bassar-3"
  },
  {
    "id": "manga",
    "label": "Manga",
    "communeId": "bassar-3"
  },
  {
    "id": "sandaafowou",
    "label": "Sanda-Afowou",
    "communeId": "bassar-4"
  },
  {
    "id": "sanda-kagbanda",
    "label": "Sanda-Kagbanda",
    "communeId": "bassar-4"
  },
  {
    "id": "boufale",
    "label": "Boufalé",
    "communeId": "binah-1"
  },
  {
    "id": "lama-dessi",
    "label": "Lama-Dessi",
    "communeId": "binah-1"
  },
  {
    "id": "pagouda",
    "label": "Pagouda",
    "communeId": "binah-1"
  },
  {
    "id": "pessare",
    "label": "Pessaré",
    "communeId": "binah-1"
  },
  {
    "id": "pitikita",
    "label": "Pitikita",
    "communeId": "binah-1"
  },
  {
    "id": "solla",
    "label": "Solla",
    "communeId": "binah-1"
  },
  {
    "id": "kemerida",
    "label": "Kémérida",
    "communeId": "binah-2"
  },
  {
    "id": "ketao",
    "label": "Kétao",
    "communeId": "binah-2"
  },
  {
    "id": "sirka",
    "label": "Sirka",
    "communeId": "binah-2"
  },
  {
    "id": "guerin-kouka",
    "label": "Guerin-Kouka",
    "communeId": "dankpen-1"
  },
  {
    "id": "katchamba",
    "label": "Katchamba",
    "communeId": "dankpen-1"
  },
  {
    "id": "nampoch",
    "label": "Nampoch",
    "communeId": "dankpen-1"
  },
  {
    "id": "koulfeikou",
    "label": "Koulfeikou",
    "communeId": "dankpen-1"
  },
  {
    "id": "koutchitcheou",
    "label": "Koutchitchéou",
    "communeId": "dankpen-2"
  },
  {
    "id": "namon",
    "label": "Namon",
    "communeId": "dankpen-2"
  },
  {
    "id": "natchibore",
    "label": "Natchiboré",
    "communeId": "dankpen-2"
  },
  {
    "id": "natchitikpi",
    "label": "Natchitikpi",
    "communeId": "dankpen-2"
  },
  {
    "id": "kidjaboum",
    "label": "Kidjabou",
    "communeId": "dankpen-3"
  },
  {
    "id": "bapure",
    "label": "Bapuré",
    "communeId": "dankpen-3"
  },
  {
    "id": "nandouta",
    "label": "Nandouta",
    "communeId": "dankpen-3"
  },
  {
    "id": "naware",
    "label": "Nawaré",
    "communeId": "dankpen-3"
  },
  {
    "id": "atalote",
    "label": "Ataloté",
    "communeId": "keran-2"
  },
  {
    "id": "helota",
    "label": "Hélota",
    "communeId": "keran-2"
  },
  {
    "id": "ossacre",
    "label": "Ossacré",
    "communeId": "keran-2"
  },
  {
    "id": "kante",
    "label": "Kantè",
    "communeId": "keran-1"
  },
  {
    "id": "pesside",
    "label": "Pessidè",
    "communeId": "keran-1"
  },
  {
    "id": "akponte",
    "label": "Akpontè",
    "communeId": "keran-1"
  },
  {
    "id": "koutougou",
    "label": "Koutougou",
    "communeId": "keran-3"
  },
  {
    "id": "nadoba",
    "label": "Nadoba",
    "communeId": "keran-3"
  },
  {
    "id": "warengo",
    "label": "Warengo",
    "communeId": "keran-3"
  },
  {
    "id": "boade",
    "label": "Boadé",
    "communeId": "cinkasse-1"
  },
  {
    "id": "cinkasse",
    "label": "Cinkassé",
    "communeId": "cinkasse-1"
  },
  {
    "id": "gouloungoussi",
    "label": "Gouloungoussi",
    "communeId": "cinkasse-1"
  },
  {
    "id": "noaga",
    "label": "Noaga",
    "communeId": "cinkasse-1"
  },
  {
    "id": "biankouri",
    "label": "Biankouri",
    "communeId": "cinkasse-2"
  },
  {
    "id": "nadjoundi",
    "label": "Nadjoundi",
    "communeId": "cinkasse-2"
  },
  {
    "id": "sam-naba",
    "label": "Sam-Naba",
    "communeId": "cinkasse-2"
  },
  {
    "id": "timbou",
    "label": "Timbou",
    "communeId": "cinkasse-2"
  },
  {
    "id": "koundjoare",
    "label": "Koundjoaré",
    "communeId": "kpendjal-1"
  },
  {
    "id": "mandouri",
    "label": "Mandouri",
    "communeId": "kpendjal-1"
  },
  {
    "id": "tambigou",
    "label": "Tambigou",
    "communeId": "kpendjal-1"
  },
  {
    "id": "borgou",
    "label": "Borgou",
    "communeId": "kpendjal-2"
  },
  {
    "id": "namoundjoga",
    "label": "Namoundjoga",
    "communeId": "kpendjal-ouest-2"
  },
  {
    "id": "papri",
    "label": "Papri",
    "communeId": "kpendjal-ouest-2"
  },
  {
    "id": "pogno",
    "label": "Pogno",
    "communeId": "kpendjal-ouest-2"
  },
  {
    "id": "tambonga",
    "label": "Tambonga",
    "communeId": "kpendjal-ouest-2"
  },
  {
    "id": "naki-est",
    "label": "Naki Est",
    "communeId": "kpendjal-ouest-1"
  },
  {
    "id": "nayega",
    "label": "Nayega",
    "communeId": "kpendjal-ouest-1"
  },
  {
    "id": "ogaro",
    "label": "Ogaro",
    "communeId": "kpendjal-ouest-1"
  },
  {
    "id": "barkoissi",
    "label": "Barkoissi",
    "communeId": "oti-2"
  },
  {
    "id": "galangashie",
    "label": "Galangashie",
    "communeId": "oti-2"
  },
  {
    "id": "loko",
    "label": "Loko",
    "communeId": "oti-2"
  },
  {
    "id": "nagbeni",
    "label": "Nagbéni",
    "communeId": "oti-2"
  },
  {
    "id": "tchanaga",
    "label": "Tchanaga",
    "communeId": "oti-2"
  },
  {
    "id": "fare",
    "label": "Faré",
    "communeId": "oti-1"
  },
  {
    "id": "mango",
    "label": "Mango",
    "communeId": "oti-1"
  },
  {
    "id": "sadori",
    "label": "Sadori",
    "communeId": "oti-1"
  },
  {
    "id": "gando",
    "label": "Gando",
    "communeId": "oti-sud-1"
  },
  {
    "id": "mogou",
    "label": "Mogou",
    "communeId": "oti-sud-1"
  },
  {
    "id": "sagbiebou",
    "label": "Sagbiebou",
    "communeId": "oti-sud-1"
  },
  {
    "id": "tchamonga",
    "label": "Tchamonga",
    "communeId": "oti-sud-1"
  },
  {
    "id": "koumongou",
    "label": "Koumongou",
    "communeId": "oti-sud-2"
  },
  {
    "id": "kountoare",
    "label": "Kountoaré",
    "communeId": "oti-sud-2"
  },
  {
    "id": "nali",
    "label": "Nali",
    "communeId": "oti-sud-2"
  },
  {
    "id": "takpamba",
    "label": "Takpamba",
    "communeId": "oti-sud-2"
  },
  {
    "id": "bagou",
    "label": "Bagou",
    "communeId": "tandjoare-2"
  },
  {
    "id": "doukpergou",
    "label": "Doukpergou",
    "communeId": "tandjoare-2"
  },
  {
    "id": "lokpanou",
    "label": "Lokpanou",
    "communeId": "tandjoare-2"
  },
  {
    "id": "mamproug",
    "label": "Mamproug",
    "communeId": "tandjoare-2"
  },
  {
    "id": "nano",
    "label": "Nano",
    "communeId": "tandjoare-2"
  },
  {
    "id": "sangou",
    "label": "Sangou",
    "communeId": "tandjoare-2"
  },
  {
    "id": "sissiak",
    "label": "Sissiak",
    "communeId": "tandjoare-2"
  },
  {
    "id": "tampialime",
    "label": "Tampialime",
    "communeId": "tandjoare-2"
  },
  {
    "id": "bogou",
    "label": "Bogou",
    "communeId": "tandjoare-1"
  },
  {
    "id": "bombouaka",
    "label": "Bombouaka",
    "communeId": "tandjoare-1"
  },
  {
    "id": "boulogou",
    "label": "Boulogou",
    "communeId": "tandjoare-1"
  },
  {
    "id": "goundoga",
    "label": "Goundoga",
    "communeId": "tandjoare-1"
  },
  {
    "id": "loko1",
    "label": "Loko",
    "communeId": "tandjoare-1"
  },
  {
    "id": "nandoga",
    "label": "Nandoga",
    "communeId": "tandjoare-1"
  },
  {
    "id": "pligou",
    "label": "Pligou",
    "communeId": "tandjoare-1"
  },
  {
    "id": "tamongue",
    "label": "Tamongue",
    "communeId": "tandjoare-1"
  },
  {
    "id": "bidjenga",
    "label": "Bidjenga",
    "communeId": "tone-1"
  },
  {
    "id": "dapaong",
    "label": "Dapaong",
    "communeId": "tone-1"
  },
  {
    "id": "kourientre",
    "label": "Kourientre",
    "communeId": "tone-1"
  },
  {
    "id": "natigou",
    "label": "Natigou",
    "communeId": "tone-1"
  },
  {
    "id": "pana",
    "label": "Pana",
    "communeId": "tone-1"
  },
  {
    "id": "poissongui",
    "label": "Poissongui",
    "communeId": "tone-1"
  },
  {
    "id": "toaga",
    "label": "Toaga",
    "communeId": "tone-1"
  },
  {
    "id": "nanergou",
    "label": "Nanergou",
    "communeId": "tone-2"
  },
  {
    "id": "naki-ouest",
    "label": "Naki-Ouest",
    "communeId": "tone-2"
  },
  {
    "id": "namare",
    "label": "Namaré",
    "communeId": "tone-2"
  },
  {
    "id": "lotogou",
    "label": "Lotogou",
    "communeId": "tone-3"
  },
  {
    "id": "nioukpourma",
    "label": "Nioukpourma",
    "communeId": "tone-3"
  },
  {
    "id": "tami",
    "label": "Tami",
    "communeId": "tone-3"
  },
  {
    "id": "warkambou",
    "label": "Warkambou",
    "communeId": "tone-3"
  },
  {
    "id": "katindi",
    "label": "Kantindi",
    "communeId": "tone-4"
  },
  {
    "id": "korbongou",
    "label": "Korbongou",
    "communeId": "tone-4"
  },
  {
    "id": "louanga",
    "label": "Louanga",
    "communeId": "tone-4"
  },
  {
    "id": "sanfatoute",
    "label": "Sanfatoute",
    "communeId": "tone-4"
  }
];

export function getPrefecturesByRegion(regionId: string): PrefectureItem[] {
  return PREFECTURES.filter((p) => p.regionId === regionId);
}

export function getCommunesByPrefecture(prefectureId: string): CommuneItem[] {
  return COMMUNES.filter((c) => c.prefectureId === prefectureId);
}

export function getCantonsByCommune(communeId: string): CantonItem[] {
  return CANTONS.filter((c) => c.communeId === communeId);
}
