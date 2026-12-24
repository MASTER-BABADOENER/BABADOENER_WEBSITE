export interface AllergenEntry {
  code: string;
  label: string;
}

export interface OptionChoice {
  id: string;
  label: string;
  priceDelta?: number;
}

export interface MenuVariant {
  id: string;
  label: string;
  shortLabel: string;
  price: number;
  extraToppingPrice?: number;
}

export type CategoryId =
  | 'doener'
  | 'lahmacun'
  | 'pide'
  | 'pizza'
  | 'salate'
  | 'extras'
  | 'sossen'
  | 'getraenke';

export interface MenuCategory {
  id: CategoryId;
  name: string;
  shortName: string;
  subtitle?: string;
}

export interface MenuItem {
  id: string;
  categoryId: CategoryId;
  name: string;
  description: string;
  price: number;
  variants?: MenuVariant[];
  pfand?: number;
  unitPriceLabel?: string;
  allergens: string[];
  popular?: boolean;
  vegetarian?: boolean;
  badge?: string;
  image?: string;
  // Option config
  meatChoice?: boolean;
  sideChoice?: boolean;
  dressingChoice?: boolean;
  hasSauces?: boolean;
  defaultSauces?: string[];
  saucesOptional?: boolean;
  saladToggles?: boolean;
  extraExclusions?: string[];
  allowExtraToppings?: boolean;
  directAdd?: boolean;
}

export const ALLERGENS: AllergenEntry[] = [
  { code: 'A', label: 'Glutenhaltiges Getreide (Weizen, Roggen, Gerste, Hafer, Dinkel)' },
  { code: 'B', label: 'Krebstiere' },
  { code: 'C', label: 'Eier' },
  { code: 'D', label: 'Fisch' },
  { code: 'E', label: 'Erdnüsse' },
  { code: 'F', label: 'Soja' },
  { code: 'G', label: 'Milch / Laktose' },
  { code: 'H', label: 'Schalenfrüchte (Nüsse)' },
  { code: 'I', label: 'Sellerie' },
  { code: 'J', label: 'Senf' },
  { code: 'K', label: 'Sesam' },
  { code: 'L', label: 'Schwefeldioxid / Sulfite' },
  { code: 'M', label: 'Lupinen' },
  { code: 'N', label: 'Weichtiere' },
];

export const ADDITIVES: AllergenEntry[] = [
  { code: '1', label: 'mit Farbstoff' },
  { code: '2', label: 'mit Konservierungsstoff' },
  { code: '3', label: 'mit Antioxidationsmittel' },
  { code: '4', label: 'mit Geschmacksverstärker' },
  { code: '5', label: 'geschwefelt' },
  { code: '6', label: 'geschwärzt' },
  { code: '7', label: 'gewachst' },
  { code: '8', label: 'mit Phosphat' },
  { code: '9', label: 'mit Süßungsmittel' },
  { code: '10', label: 'enthält eine Phenylalaninquelle' },
  { code: '11', label: 'koffeinhaltig' },
  { code: '12', label: 'chininhaltig' },
  { code: '13', label: 'taurinhaltig' },
];

export const ALLERGEN_DISCLAIMER =
  'Die Kennzeichnung erfolgt nach bestem Wissen. Trotz sorgfältiger Zubereitung können Spuren weiterer Allergene enthalten sein. Fragen Sie gern unser Personal. Alle Preise in Euro inkl. gesetzlicher MwSt. Änderungen und Irrtümer vorbehalten.';

export const SAUCE_OPTIONS: OptionChoice[] = [
  { id: 'tzatziki', label: 'Tzatziki (hausgemacht)' },
  { id: 'scharf', label: 'Scharfe Soße (hausgemacht)' },
  { id: 'chili-cheese', label: 'Chili-Cheese' },
  { id: 'cocktail', label: 'Cocktailsoße' },
  { id: 'ohne-sosse', label: 'Ohne Soße' },
];

export const MEAT_OPTIONS: OptionChoice[] = [
  { id: 'kalb', label: 'Kalbfleisch' },
  { id: 'haehnchen', label: 'Hähnchenfleisch' },
];

export const SIDE_OPTIONS: OptionChoice[] = [
  { id: 'pommes', label: 'Pommes' },
  { id: 'reis', label: 'Reis' },
];

export const DRESSING_OPTIONS: OptionChoice[] = [
  { id: 'joghurt', label: 'Joghurt-Dressing' },
  { id: 'kraeuter', label: 'Kräuter-Dressing' },
  { id: 'ohne', label: 'Ohne Dressing' },
];

export const SALAD_EXCLUSION_OPTIONS: string[] = [
  'Ohne Zwiebeln',
  'Ohne Tomaten',
  'Ohne Rotkraut',
  'Ohne Eisbergsalat',
  'Ohne Salat',
];

export const PIZZA_EXTRA_TOPPINGS: string[] = [
  'Extra Käse',
  'Mozzarella',
  'Weichkäse',
  'Dönerfleisch Kalb',
  'Dönerfleisch Hähnchen',
  'Sucuk',
  'Rindersalami',
  'Schinken',
  'Thunfisch',
  'Champignons',
  'Zwiebeln',
  'Mais',
  'Jalapeños',
  'Sauce Hollandaise',
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'doener',
    name: 'Döner & Klassiker',
    shortName: 'Döner',
    subtitle: 'Mit 100 % Kalbfleisch oder saftigem Hähnchenfleisch',
  },
  {
    id: 'lahmacun',
    name: 'Lahmacun',
    shortName: 'Lahmacun',
    subtitle: 'Knusprig dünn ausgerollt & frisch belegt',
  },
  {
    id: 'pide',
    name: 'Pide',
    shortName: 'Pide',
    subtitle: 'Aus 24 Std. gereiftem Teig frisch gebacken',
  },
  {
    id: 'pizza',
    name: 'Pizza',
    shortName: 'Pizza',
    subtitle: 'Klein (Ø 24 cm) oder Groß (Ø 30 cm) · Extra-Belag: klein 1,50 € · groß 2,50 €',
  },
  {
    id: 'salate',
    name: 'Salate',
    shortName: 'Salate',
    subtitle: 'Knackig frisch mit Joghurt- oder Kräuter-Dressing',
  },
  {
    id: 'extras',
    name: 'Extras',
    shortName: 'Extras',
    subtitle: 'Perfekt zum Kombinieren',
  },
  {
    id: 'sossen',
    name: 'Soßen',
    shortName: 'Soßen',
    subtitle: 'Hausgemachte Klassiker & Chili-Cheese',
  },
  {
    id: 'getraenke',
    name: 'Getränke',
    shortName: 'Getränke',
    subtitle: 'Gut gekühlt · Alle Getränke zzgl. 0,25 € Pfand',
  },
];

const pizzaVariants = (small: number, large: number): MenuVariant[] => [
  { id: '24cm', label: 'Klein (Ø 24 cm)', shortLabel: '24 cm', price: small, extraToppingPrice: 1.5 },
  { id: '30cm', label: 'Groß (Ø 30 cm)', shortLabel: '30 cm', price: large, extraToppingPrice: 2.5 },
];

export const MENU_ITEMS: MenuItem[] = [
  // ================= DÖNER & KLASSIKER (12) =================
  {
    id: 'doener-tasche-kalb',
    categoryId: 'doener',
    name: 'Döner Tasche Kalb',
    description: 'mit Kalbfleisch, Salat und Soße',
    price: 8.5,
    allergens: ['A', 'F', 'G', 'J', 'K', '2', '3', '4'],
    popular: true,
    hasSauces: true,
    saladToggles: true,
  },
  {
    id: 'doener-tasche-haehnchen',
    categoryId: 'doener',
    name: 'Döner Tasche Hähnchen',
    description: 'mit Hähnchenfleisch, Salat und Soße',
    price: 8.5,
    allergens: ['A', 'F', 'G', 'J', 'K', '2', '3', '4'],
    hasSauces: true,
    saladToggles: true,
  },
  {
    id: 'baba-doener',
    categoryId: 'doener',
    name: 'Baba Döner',
    description: 'mit Chili-Cheese-Soße, Fleisch, Salat und Jalapeños',
    price: 9.5,
    allergens: ['A', 'C', 'F', 'G', 'J', 'K', '2', '3', '4', '5'],
    popular: true,
    badge: 'Haus-Spezialität',
    meatChoice: true,
    hasSauces: true,
    defaultSauces: ['chili-cheese'],
    saladToggles: true,
    extraExclusions: ['Ohne Jalapeños'],
  },
  {
    id: 'doener-tasche-vegetarisch',
    categoryId: 'doener',
    name: 'Döner Tasche vegetarisch',
    description: 'mit Käse, Salat und Soße',
    price: 7.0,
    allergens: ['A', 'G', 'J', 'K'],
    vegetarian: true,
    hasSauces: true,
    saladToggles: true,
  },
  {
    id: 'dueruem-kalb',
    categoryId: 'doener',
    name: 'Dürüm Kalb',
    description: 'mit Kalbfleisch, Salat und Soße',
    price: 9.5,
    allergens: ['A', 'F', 'G', 'J', '2', '3', '4'],
    popular: true,
    hasSauces: true,
    saladToggles: true,
  },
  {
    id: 'dueruem-haehnchen',
    categoryId: 'doener',
    name: 'Dürüm Hähnchen',
    description: 'mit Hähnchenfleisch, Salat und Soße',
    price: 9.5,
    allergens: ['A', 'F', 'G', 'J', '2', '3', '4'],
    hasSauces: true,
    saladToggles: true,
  },
  {
    id: 'rollo-kalb',
    categoryId: 'doener',
    name: 'Rollo Kalb',
    description: 'mit Kalbfleisch, Käse, Salat und Soße',
    price: 10.0,
    allergens: ['A', 'F', 'G', 'J', '2', '3', '4'],
    hasSauces: true,
    saladToggles: true,
  },
  {
    id: 'rollo-haehnchen',
    categoryId: 'doener',
    name: 'Rollo Hähnchen',
    description: 'mit Hähnchenfleisch, Käse, Salat und Soße',
    price: 10.0,
    allergens: ['A', 'F', 'G', 'J', '2', '3', '4'],
    hasSauces: true,
    saladToggles: true,
  },
  {
    id: 'doener-box-kalb',
    categoryId: 'doener',
    name: 'Döner Box Kalb',
    description: 'mit Kalbfleisch, Pommes, Salat und Soße',
    price: 7.5,
    allergens: ['F', 'G', 'J', '2', '3', '4'],
    hasSauces: true,
    saladToggles: true,
  },
  {
    id: 'doener-box-haehnchen',
    categoryId: 'doener',
    name: 'Döner Box Hähnchen',
    description: 'mit Hähnchenfleisch, Pommes, Salat und Soße',
    price: 7.5,
    allergens: ['F', 'G', 'J', '2', '3', '4'],
    hasSauces: true,
    saladToggles: true,
  },
  {
    id: 'doener-teller-kalb',
    categoryId: 'doener',
    name: 'Döner Teller Kalb',
    description: 'mit Kalbfleisch, Pommes oder Reis, Salat und Soße',
    price: 13.0,
    allergens: ['F', 'G', 'J', '2', '3', '4'],
    sideChoice: true,
    hasSauces: true,
    saladToggles: true,
  },
  {
    id: 'doener-teller-haehnchen',
    categoryId: 'doener',
    name: 'Döner Teller Hähnchen',
    description: 'mit Hähnchenfleisch, Pommes oder Reis, Salat und Soße',
    price: 13.0,
    allergens: ['F', 'G', 'J', '2', '3', '4'],
    sideChoice: true,
    hasSauces: true,
    saladToggles: true,
  },

  // ================= LAHMACUN (2) =================
  {
    id: 'lahmacun-fleisch',
    categoryId: 'lahmacun',
    name: 'Lahmacun mit Fleisch',
    description: 'mit Kalb- oder Hähnchenfleisch, Salat und Soße',
    price: 10.0,
    allergens: ['A', 'F', 'G', 'J', '2', '3', '4'],
    meatChoice: true,
    hasSauces: true,
    saladToggles: true,
  },
  {
    id: 'lahmacun-klassisch',
    categoryId: 'lahmacun',
    name: 'Lahmacun',
    description: 'mit Salat und Soße',
    price: 7.0,
    allergens: ['A', 'G', 'J'],
    vegetarian: true,
    hasSauces: true,
    saladToggles: true,
  },

  // ================= PIDE (4) =================
  {
    id: 'pide-sucuk',
    categoryId: 'pide',
    name: 'Pide mit Sucuk',
    description: 'mit Sucuk und Käse',
    price: 10.0,
    allergens: ['A', 'G', 'J', '2', '3', '4'],
    popular: true,
    hasSauces: true,
    saucesOptional: true,
  },
  {
    id: 'pide-hackfleisch',
    categoryId: 'pide',
    name: 'Pide mit Hackfleisch',
    description: 'mit Hackfleisch',
    price: 10.0,
    allergens: ['A', 'G'],
    hasSauces: true,
    saucesOptional: true,
  },
  {
    id: 'pide-kaese',
    categoryId: 'pide',
    name: 'Pide mit Käse',
    description: 'mit Edamer / Gouda',
    price: 9.0,
    allergens: ['A', 'G'],
    vegetarian: true,
    hasSauces: true,
    saucesOptional: true,
  },
  {
    id: 'pide-schafskaese',
    categoryId: 'pide',
    name: 'Pide mit Schafskäse',
    description: 'mit Weichkäse',
    price: 9.0,
    allergens: ['A', 'G'],
    vegetarian: true,
    hasSauces: true,
    saucesOptional: true,
  },

  // ================= PIZZA (13) =================
  {
    id: 'pizza-margherita',
    categoryId: 'pizza',
    name: 'Pizza Margherita',
    description: 'mit Tomatensoße und Käse',
    price: 7.0,
    variants: pizzaVariants(7.0, 10.0),
    allergens: ['A', 'G'],
    vegetarian: true,
    allowExtraToppings: true,
  },
  {
    id: 'pizza-mozzarella',
    categoryId: 'pizza',
    name: 'Pizza Mozzarella',
    description: 'mit Tomatensoße und Mozzarella',
    price: 8.0,
    variants: pizzaVariants(8.0, 11.0),
    allergens: ['A', 'G'],
    vegetarian: true,
    allowExtraToppings: true,
  },
  {
    id: 'pizza-salami',
    categoryId: 'pizza',
    name: 'Pizza Salami',
    description: 'mit Tomatensoße, Käse und Salami',
    price: 8.0,
    variants: pizzaVariants(8.0, 11.5),
    allergens: ['A', 'G', 'J', '2', '3', '4'],
    allowExtraToppings: true,
  },
  {
    id: 'pizza-sucuk',
    categoryId: 'pizza',
    name: 'Pizza Sucuk',
    description: 'mit Tomatensoße, Sucuk und Käse',
    price: 8.5,
    variants: pizzaVariants(8.5, 12.5),
    allergens: ['A', 'G', 'J', '2', '3', '4'],
    allowExtraToppings: true,
  },
  {
    id: 'pizza-schinken',
    categoryId: 'pizza',
    name: 'Pizza Schinken',
    description: 'mit Tomatensoße, Käse und Schinken',
    price: 8.5,
    variants: pizzaVariants(8.5, 11.5),
    allergens: ['A', 'G', '2', '3', '4'],
    allowExtraToppings: true,
  },
  {
    id: 'pizza-tonno',
    categoryId: 'pizza',
    name: 'Pizza Tonno',
    description: 'mit Tomatensoße, Käse, Thunfisch und Zwiebeln',
    price: 8.5,
    variants: pizzaVariants(8.5, 12.0),
    allergens: ['A', 'D', 'G'],
    extraExclusions: ['Ohne Zwiebeln'],
    allowExtraToppings: true,
  },
  {
    id: 'pizza-funghi',
    categoryId: 'pizza',
    name: 'Pizza Funghi',
    description: 'mit Tomatensoße, Käse und Champignons',
    price: 8.0,
    variants: pizzaVariants(8.0, 11.0),
    allergens: ['A', 'G'],
    vegetarian: true,
    allowExtraToppings: true,
  },
  {
    id: 'pizza-drei-kaese',
    categoryId: 'pizza',
    name: 'Pizza Drei Käse',
    description: 'mit Tomatensoße, Edamer, Gouda und Mozzarella',
    price: 8.0,
    variants: pizzaVariants(8.0, 12.0),
    allergens: ['A', 'G'],
    vegetarian: true,
    allowExtraToppings: true,
  },
  {
    id: 'pizza-rindersalami',
    categoryId: 'pizza',
    name: 'Pizza Rindersalami',
    description: 'mit Tomatensoße, Käse und Rindersalami',
    price: 8.5,
    variants: pizzaVariants(8.5, 12.5),
    allergens: ['A', 'G', 'J', '2', '3', '4'],
    allowExtraToppings: true,
  },
  {
    id: 'pizza-doener',
    categoryId: 'pizza',
    name: 'Pizza Döner',
    description: 'mit Tomatensoße, Käse, Dönerfleisch und Zwiebeln',
    price: 8.5,
    variants: pizzaVariants(8.5, 12.5),
    allergens: ['A', 'F', 'G', 'J', '2', '3', '4'],
    popular: true,
    meatChoice: true,
    hasSauces: true,
    saucesOptional: true,
    extraExclusions: ['Ohne Zwiebeln'],
    allowExtraToppings: true,
  },
  {
    id: 'pizza-hollandaise',
    categoryId: 'pizza',
    name: 'Pizza Hollandaise',
    description: 'mit Sauce Hollandaise, Käse und Hähnchenbruststreifen',
    price: 8.5,
    variants: pizzaVariants(8.5, 12.0),
    allergens: ['A', 'C', 'G', 'J'],
    allowExtraToppings: true,
  },
  {
    id: 'pizza-barbecue',
    categoryId: 'pizza',
    name: 'Pizza Barbecue',
    description: 'mit Speckstreifen, Käse, Barbecuesoße, Mais und Zwiebeln',
    price: 8.5,
    variants: pizzaVariants(8.5, 13.0),
    allergens: ['A', 'G', 'J', '1', '2', '3', '4'],
    extraExclusions: ['Ohne Zwiebeln', 'Ohne Mais'],
    allowExtraToppings: true,
  },
  {
    id: 'pizza-spezial',
    categoryId: 'pizza',
    name: 'Pizza Spezial',
    description: 'mit Tomatensoße, Käse, Salami, Schinken und Champignons',
    price: 8.5,
    variants: pizzaVariants(8.5, 13.0),
    allergens: ['A', 'G', 'J', '2', '3', '4'],
    allowExtraToppings: true,
  },

  // ================= SALATE (3) =================
  {
    id: 'krautsalat',
    categoryId: 'salate',
    name: 'Krautsalat',
    description: 'Rot- & Weißkraut, mit Joghurt- oder Kräuter-Dressing',
    price: 7.0,
    allergens: ['G', 'J', '1', '2', '3'],
    vegetarian: true,
    dressingChoice: true,
  },
  {
    id: 'gemischter-salat',
    categoryId: 'salate',
    name: 'Gemischter Salat',
    description: 'Eisbergsalat, Tomaten, Gurken, Zwiebeln, Krautsalat, mit Joghurt- oder Kräuter-Dressing',
    price: 8.0,
    allergens: ['G', 'J', '2', '3'],
    vegetarian: true,
    dressingChoice: true,
    extraExclusions: ['Ohne Zwiebeln', 'Ohne Tomaten', 'Ohne Gurken'],
  },
  {
    id: 'thunfischsalat',
    categoryId: 'salate',
    name: 'Thunfischsalat',
    description: 'Eisbergsalat, Thunfisch, mit Joghurt- oder Kräuter-Dressing',
    price: 8.0,
    allergens: ['D', 'G', 'J'],
    dressingChoice: true,
  },

  // ================= EXTRAS (4) =================
  {
    id: 'baba-pommes',
    categoryId: 'extras',
    name: 'Baba Pommes',
    description: 'mit Chili-Cheese-Soße und Jalapeños',
    price: 4.5,
    allergens: ['A', 'C', 'F', 'G', 'J', '5'],
    popular: true,
    hasSauces: true,
    saucesOptional: true,
    extraExclusions: ['Ohne Jalapeños'],
  },
  {
    id: 'pommes',
    categoryId: 'extras',
    name: 'Pommes',
    description: 'knusprig frittiert',
    price: 3.5,
    allergens: ['A'],
    vegetarian: true,
    directAdd: true,
  },
  {
    id: 'ketchup',
    categoryId: 'extras',
    name: 'Ketchup',
    description: 'Portion',
    price: 0.5,
    allergens: ['J', '2'],
    vegetarian: true,
    directAdd: true,
  },
  {
    id: 'mayonnaise',
    categoryId: 'extras',
    name: 'Mayonnaise',
    description: 'Portion',
    price: 0.5,
    allergens: ['C', 'J', '2', '3'],
    vegetarian: true,
    directAdd: true,
  },

  // ================= SOSSEN (4) =================
  {
    id: 'tzatziki',
    categoryId: 'sossen',
    name: 'Tzatziki',
    description: 'hausgemacht',
    price: 1.5,
    allergens: ['G', 'J'],
    vegetarian: true,
    directAdd: true,
  },
  {
    id: 'scharfe-sosse',
    categoryId: 'sossen',
    name: 'Scharfe Soße',
    description: 'hausgemacht',
    price: 1.5,
    allergens: ['J'],
    vegetarian: true,
    directAdd: true,
  },
  {
    id: 'chili-cheese',
    categoryId: 'sossen',
    name: 'Chili-Cheese',
    description: 'Portion',
    price: 2.5,
    allergens: ['C', 'F', 'G', 'J', '5'],
    vegetarian: true,
    directAdd: true,
  },
  {
    id: 'cocktailsosse',
    categoryId: 'sossen',
    name: 'Cocktailsoße',
    description: 'Portion',
    price: 1.5,
    allergens: ['C', 'G', 'J', '1', '2'],
    vegetarian: true,
    directAdd: true,
  },

  // ================= GETRÄNKE (7) =================
  {
    id: 'coca-cola',
    categoryId: 'getraenke',
    name: 'Coca-Cola',
    description: '0,33 l Dose, koffeinhaltig',
    price: 2.8,
    pfand: 0.25,
    unitPriceLabel: '8,48 €/l',
    allergens: ['1', '8', '11'],
    directAdd: true,
  },
  {
    id: 'sprite',
    categoryId: 'getraenke',
    name: 'Sprite',
    description: '0,33 l Dose',
    price: 2.8,
    pfand: 0.25,
    unitPriceLabel: '8,48 €/l',
    allergens: ['3'],
    directAdd: true,
  },
  {
    id: 'fanta',
    categoryId: 'getraenke',
    name: 'Fanta',
    description: '0,33 l Dose',
    price: 2.8,
    pfand: 0.25,
    unitPriceLabel: '8,48 €/l',
    allergens: ['1', '3'],
    directAdd: true,
  },
  {
    id: 'mezzo-mix',
    categoryId: 'getraenke',
    name: 'Mezzo Mix',
    description: '0,33 l Dose, koffeinhaltig',
    price: 2.8,
    pfand: 0.25,
    unitPriceLabel: '8,48 €/l',
    allergens: ['1', '3', '8', '11'],
    directAdd: true,
  },
  {
    id: 'ayran',
    categoryId: 'getraenke',
    name: 'Ayran',
    description: '0,25 l',
    price: 2.0,
    pfand: 0.25,
    unitPriceLabel: '8,00 €/l',
    allergens: ['G'],
    directAdd: true,
  },
  {
    id: 'uludag',
    categoryId: 'getraenke',
    name: 'Uludağ',
    description: '0,33 l Dose',
    price: 2.0,
    pfand: 0.25,
    unitPriceLabel: '6,06 €/l',
    allergens: ['1', '3'],
    directAdd: true,
  },
  {
    id: 'wasser',
    categoryId: 'getraenke',
    name: 'Wasser',
    description: '0,5 l Flasche',
    price: 2.0,
    pfand: 0.25,
    unitPriceLabel: '4,00 €/l',
    allergens: [],
    directAdd: true,
  },
];

export const QUICK_ADD_IDS = ['ayran', 'tzatziki', 'baba-pommes', 'coca-cola'];
