// Roadmap: kva som er gjort, kva som skjer no og kva som kjem.
// Rediger fritt. Sida /vegen-vidare/ vert bygd frå denne fila.
// Status: 'ferdig' | 'no' (i arbeid) | 'snart' (planlagt) | 'ide' (kanskje, ein gong)

export const ROADMAP_OPPDATERT = '2026-12-09'; // ÅÅÅÅ-MM-DD, vert vist som «Sist oppdatert»

export type RoadmapStatus = 'ferdig' | 'no' | 'snart' | 'ide';

export const ROADMAP_STATUS: Record<RoadmapStatus, { namn: string; under: string }> = {
  no: { namn: 'Under arbeid', under: 'Dette jobbar eg med no (når eg får tid).' },
  snart: { namn: 'Planlagt', under: 'Neste steg. Ingen dato, men det kjem.' },
  ide: { namn: 'Idear', under: 'Kanskje ein gong. Tips meg gjerne om du vil ha noko av dette.' },
  ferdig: { namn: 'Ferdig', under: 'Det som allereie er på plass.' },
};

export const ROADMAP: { tittel: string; tekst?: string; status: RoadmapStatus }[] = [
  // --- Under arbeid ---
  {
    status: 'no',
    tittel: 'Fleire øvingar',
    tekst: 'Fleire øvingar i begge kategoriane og på alle tre nivå, så trekkinga vert meir variert.',
  },
  {
    status: 'no',
    tittel: 'Notar for alle stemmingar',
    tekst: 'Eigne PDF-ar for C-, E♭- og F-instrument, og F-nøkkel, på alle øvingane.',
  },

  // --- Planlagt ---
  {
    status: 'snart',
    tittel: 'Fleire toneartar',
    tekst: 'Same øving i fleire toneartar, så alle instrument får noko å spele.',
  },

  // --- Idear ---
  {
    status: 'ide',
    tittel: 'Lyd i fleire tempo',
    tekst: 'Eit roleg øvetempo i tillegg til fullt tempo.',
  },

  // --- Ferdig ---
  { status: 'ferdig', tittel: 'Trekk dagens dobbel', tekst: 'To tilfeldige øvingar, éi for klang og éi for teknikk, med «Bytt denne» og delbar lenke.' },
  { status: 'ferdig', tittel: 'Val av nivå', tekst: 'Nybyrjar, middels eller viderekomen før du trekk.' },
  { status: 'ferdig', tittel: 'Instrumentval', tekst: 'Vel stemming, nøkkel og toneart. Du får notar for ditt instrument.' },
  { status: 'ferdig', tittel: 'Oversikt over alle øvingar', tekst: 'Søk, filtrer og sorter på nivå, toneart, tempo, tonehøgd og rytme.' },
];
