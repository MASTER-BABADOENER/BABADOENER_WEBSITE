export const siteConfig = {
  brandName: 'Baba Döner',
  tagline: '100 % Kalbfleisch · 24 Std. gereifter Teig · Hausgemachte Soßen',
  heroHeadline: 'Hunger mitgebracht?',
  heroSubheadline:
    'Frisches 100 % Kalbfleisch, 24 Stunden gereifter Teig und hausgemachte Soßen – direkt in Nienburg (Weser) zum Abholen oder liefern lassen.',
  owner: 'Dewran Baydak',
  address: {
    street: 'Verdener Landstraße 170',
    postalCode: '31582',
    city: 'Nienburg (Weser)',
    country: 'Deutschland',
    countryCode: 'DE',
    full: 'Verdener Landstraße 170, 31582 Nienburg (Weser)',
  },
  phone: {
    display: '0177 845 23 42',
    e164: '+491778452342',
    whatsapp: '491778452342',
  },
  email: 'baba.doener31@gmail.com',
  // USt-IdNr. hier eintragen, sobald vergeben (z.B. 'DE123456789').
  // Solange leer, wird der § 27a UStG-Abschnitt im Impressum nicht angezeigt.
  vatId: '',
  domain: 'baba-doener-nienburg.de',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Verdener+Landstra%C3%9Fe+170%2C+31582+Nienburg+(Weser)',
  openingHours: {
    displayDays: 'Montag – Sonntag',
    displayShort: 'Mo – So',
    displayTime: '11:00 – 22:00 Uhr',
    openHour: 11,
    openMinute: 0,
    closeHour: 22,
    closeMinute: 0,
    timezone: 'Europe/Berlin',
    schemaDays: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ],
    schemaOpens: '11:00',
    schemaCloses: '22:00',
  },
  delivery: {
    minOrderCity: 15.0,
    minOrderOutside: 25.0,
    minOrderPickup: 0.0,
    deliveryFee: 0.0,
    areaLabel: 'Nienburg (Weser)',
    cityLabel: 'Stadt Nienburg (Weser)',
    outsideLabel: 'Außerhalb der Stadt Nienburg',
    paymentNote: 'Nur Barzahlung',
    paymentDetail: 'Barzahlung bei Lieferung oder Abholung vor Ort.',
  },
  usps: [
    {
      label: '100 % Kalbfleisch',
      detail: 'Täglich frisch gesteckt & gegrillt',
    },
    {
      label: '24 Std. gereifter Teig',
      detail: 'Außen knusprig, innen luftig',
    },
    {
      label: 'Hausgemachte Soßen',
      detail: 'Tzatziki, Scharf, Chili-Cheese & Cocktail',
    },
  ],
  promo: {
    enabled: true,
    title: 'NEUERÖFFNUNG AM 30.12.2026',
    dealLabel: 'Döner Tasche nur 2,50 €',
    originalPriceLabel: 'statt 8,50 €',
    condition: 'Nur bei Abholung vor Ort am 30.12.2026 (nicht gültig bei Lieferung).',
    // MEZ (UTC+1) im Dezember
    startsAtIso: '2026-12-30T00:00:00+01:00',
    endsAtIso: '2026-12-30T22:00:00+01:00',
    promoDayLiveTitle: 'HEUTE NEUERÖFFNUNG!',
    promoDayLiveDetail:
      'Döner Tasche nur 2,50 € (statt 8,50 €) – heute bis 22:00 Uhr bei Abholung vor Ort!',
  },
  legal: {
    lastUpdated: 'Dezember 2026',
    supervisoryAuthority: {
      name: 'Der Landesbeauftragte für den Datenschutz Niedersachsen (LfD Niedersachsen)',
      street: 'Prinzenstraße 5',
      city: '30159 Hannover',
      website: 'https://lfd.niedersachsen.de',
    },
  },
} as const;
