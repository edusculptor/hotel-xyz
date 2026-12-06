export interface OrderableItem {
  id: string;
  name: string;
  category:
    | 'Basic Amenities'
    | 'Breakfast'
    | 'Starters & Light Bites'
    | 'Main Course'
    | 'Desserts & Beverages';
}

export const HOTEL_INFO = {
  brandName: 'XYZ HOTEL',
  displayName: 'XYZ Hotel',
  welcomeTitle: 'Welcome to your stay.',
  welcomeSubtitle: 'Everything you need, just one tap away.',
  phoneDisplay: '+91 89754 34272',
  phoneHref: 'tel:+918975434272',
  whatsappNumber: '918975434272',
  whatsappBaseUrl:
    'https://wa.me/918975434272?text=Hello%20XYZ%20Hotel%20Reception%2C%20I%20would%20like%20assistance%20with%20my%20stay.',
  wifi: {
    ssid: 'XYZ_Hotel_Guest',
    password: 'WelcomeXYZ2026',
    connectUri: 'WIFI:T:WPA;S:XYZ_Hotel_Guest;P:WelcomeXYZ2026;;',
  },
  social: {
    instagramUrl: 'https://instagram.com/xyzhotel',
    instagramHandle: '@xyzhotel',
    googleReviewsUrl: 'https://g.page/r/xyzhotel/review',
    facebookUrl: 'https://facebook.com/xyzhotel',
  },
} as const;

export const RECEPTION_QUICK_REQUESTS = [
  'Fresh bath towel and amenities',
  'Extra pillow for the suit',
  'Late checkout availability',
  'Airport car transfer',
] as const;

export const BASIC_AMENITIES: OrderableItem[] = [
  { id: 'amenity-water', name: 'Bottled Drinking Water', category: 'Basic Amenities' },
  { id: 'amenity-towels', name: 'Fresh Bath Towels', category: 'Basic Amenities' },
  { id: 'amenity-pillow', name: 'Extra Bed Pillow', category: 'Basic Amenities' },
  { id: 'amenity-toiletries', name: 'Dental & Bath Amenities Kit', category: 'Basic Amenities' },
  { id: 'amenity-kettle', name: 'Tea & Coffee Sachets Refill', category: 'Basic Amenities' },
  { id: 'amenity-slippers', name: 'Bedroom Slippers', category: 'Basic Amenities' },
];

export const MENU_CARD_ITEMS: OrderableItem[] = [
  // Breakfast
  { id: 'bf-avocado-toast', name: 'Poached Eggs & Avocado Brioche', category: 'Breakfast' },
  { id: 'bf-masala-omelette', name: 'Classic Masala Omelette & Toast', category: 'Breakfast' },
  { id: 'bf-pancakes', name: 'Warm Buttermilk Pancakes', category: 'Breakfast' },
  { id: 'bf-fruit-bowl', name: 'Seasonal Fresh Fruit Platter', category: 'Breakfast' },
  { id: 'bf-poha-upma', name: 'Homestyle Poha with Peanuts', category: 'Breakfast' },

  // Starters & Light Bites
  { id: 'st-tomato-soup', name: 'Roasted Tomato & Basil Soup', category: 'Starters & Light Bites' },
  { id: 'st-caesar-salad', name: 'Classic Grilled Chicken Caesar Salad', category: 'Starters & Light Bites' },
  { id: 'st-paneer-tikka', name: 'Chargrilled Paneer Tikka', category: 'Starters & Light Bites' },
  { id: 'st-club-sandwich', name: 'XYZ Signature Club Sandwich', category: 'Starters & Light Bites' },
  { id: 'st-truffle-fries', name: 'Crisp Sea-Salt & Herb Fries', category: 'Starters & Light Bites' },

  // Main Course
  { id: 'mc-herb-salmon', name: 'Herb-Crusted Atlantic Salmon', category: 'Main Course' },
  { id: 'mc-butter-chicken', name: 'Butter Chicken with Garlic Naan', category: 'Main Course' },
  { id: 'mc-dal-makhani', name: 'Slow-Simmered Dal Makhani & Jeera Rice', category: 'Main Course' },
  { id: 'mc-mushroom-risotto', name: 'Wild Mushroom & Parmesan Risotto', category: 'Main Course' },
  { id: 'mc-pasta-arrabbiata', name: 'Penne Arrabbiata with Garlic Bread', category: 'Main Course' },

  // Desserts & Beverages
  { id: 'db-tiramisu', name: 'Classic Mascarpone Tiramisu', category: 'Desserts & Beverages' },
  { id: 'db-gulab-jamun', name: 'Warm Gulab Jamun', category: 'Desserts & Beverages' },
  { id: 'db-chocolate-cake', name: 'Warm Dark Chocolate Fondant', category: 'Desserts & Beverages' },
  { id: 'db-masala-chai', name: 'Freshly Brewed Masala Chai', category: 'Desserts & Beverages' },
  { id: 'db-cappuccino', name: 'Artisanal Cappuccino / Espresso', category: 'Desserts & Beverages' },
  { id: 'db-fresh-lime', name: 'Fresh Lime Soda', category: 'Desserts & Beverages' },
];
