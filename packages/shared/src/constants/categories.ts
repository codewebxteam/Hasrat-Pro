/**
 * Initial reference category templates for Meat and Clothing segments.
 * Actual categories and attributes are stored dynamically in Cloud Firestore
 * and managed through the Admin Web Dashboard.
 */
export const INITIAL_MEAT_SUBCATEGORIES = [
  'Chicken',
  'Mutton',
  'Boneless Chicken',
  'Chicken Curry Cut',
  'Chicken Leg',
  'Chicken Breast',
  'Mutton Curry Cut',
  'Mutton Boneless',
  'Mince / Keema',
  'Whole Chicken',
] as const;

export const INITIAL_CLOTHING_SUBCATEGORIES = [
  'Kurti',
  'Suit',
  'Shirt',
  'Pants',
  'T-Shirts',
  'Ready-made Clothes',
] as const;
