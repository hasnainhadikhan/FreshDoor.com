// Shared product catalog used by the Products listing and Product Detail pages.
export const allProducts = [
    // ── VEGETABLES ──────────────────────────────────────────
    { id: 1, name: 'Potato', retailPrice: 32, retailOldPrice: 40, wholesalePrice: 22, wholesaleOldPrice: 32, icon: '🥔', category: 'Vegetables', moq: 10, inStock: true },
    { id: 2, name: 'Red Onion', retailPrice: 40, retailOldPrice: 50, wholesalePrice: 28, wholesaleOldPrice: 40, icon: '🧅', category: 'Vegetables', moq: 10, tagline: 'Daily mandi price', inStock: true },
    { id: 3, name: 'Tomato', retailPrice: 52, retailOldPrice: 65, wholesalePrice: 34, wholesaleOldPrice: 52, icon: '🍅', category: 'Vegetables', moq: 5, tagline: 'Grade A', inStock: true },
    { id: 4, name: 'Carrot', retailPrice: 45, retailOldPrice: 55, wholesalePrice: 30, wholesaleOldPrice: 45, icon: '🥕', category: 'Vegetables', moq: 5, inStock: true },
    { id: 5, name: 'Cauliflower', retailPrice: 60, retailOldPrice: 75, wholesalePrice: 40, wholesaleOldPrice: 60, icon: '🥦', category: 'Vegetables', moq: 3, inStock: true },
    { id: 6, name: 'White Onion', retailPrice: 35, retailOldPrice: 45, wholesalePrice: 24, wholesaleOldPrice: 35, icon: '🧅', category: 'Vegetables', moq: 10, inStock: true },
    { id: 7, name: 'Broccoli', retailPrice: 80, retailOldPrice: 100, wholesalePrice: 55, wholesaleOldPrice: 80, icon: '🥦', category: 'Vegetables', moq: 3, tagline: 'Grade A', inStock: true },
    { id: 8, name: 'Cucumber', retailPrice: 28, retailOldPrice: 35, wholesalePrice: 18, wholesaleOldPrice: 28, icon: '🥒', category: 'Vegetables', moq: 5, inStock: true },
    { id: 9, name: 'Capsicum (Green)', retailPrice: 55, retailOldPrice: 70, wholesalePrice: 38, wholesaleOldPrice: 55, icon: '🫑', category: 'Vegetables', moq: 5, inStock: true },
    { id: 10, name: 'Capsicum (Red)', retailPrice: 90, retailOldPrice: 110, wholesalePrice: 65, wholesaleOldPrice: 90, icon: '🫑', category: 'Vegetables', moq: 5, tagline: 'Imported', inStock: true },
    { id: 11, name: 'Capsicum (Yellow)', retailPrice: 90, retailOldPrice: 110, wholesalePrice: 65, wholesaleOldPrice: 90, icon: '🫑', category: 'Vegetables', moq: 5, inStock: true },
    { id: 12, name: 'Bitter Gourd', retailPrice: 48, retailOldPrice: 60, wholesalePrice: 32, wholesaleOldPrice: 48, icon: '🥬', category: 'Vegetables', moq: 5, inStock: true },
    { id: 13, name: 'Bottle Gourd', retailPrice: 30, retailOldPrice: 40, wholesalePrice: 20, wholesaleOldPrice: 30, icon: '🎃', category: 'Vegetables', moq: 5, inStock: true },
    { id: 14, name: 'Ridge Gourd', retailPrice: 35, retailOldPrice: 45, wholesalePrice: 22, wholesaleOldPrice: 35, icon: '🥒', category: 'Vegetables', moq: 5, inStock: true },
    { id: 15, name: 'Pumpkin', retailPrice: 25, retailOldPrice: 32, wholesalePrice: 16, wholesaleOldPrice: 25, icon: '🎃', category: 'Vegetables', moq: 10, inStock: true },
    { id: 16, name: 'Sweet Potato', retailPrice: 42, retailOldPrice: 52, wholesalePrice: 28, wholesaleOldPrice: 42, icon: '🍠', category: 'Vegetables', moq: 5, inStock: true },
    { id: 17, name: 'Beetroot', retailPrice: 38, retailOldPrice: 48, wholesalePrice: 25, wholesaleOldPrice: 38, icon: '🫀', category: 'Vegetables', moq: 5, inStock: true },
    { id: 18, name: 'Radish', retailPrice: 22, retailOldPrice: 30, wholesalePrice: 14, wholesaleOldPrice: 22, icon: '🌶️', category: 'Vegetables', moq: 5, inStock: true },
    { id: 19, name: 'Green Peas', retailPrice: 65, retailOldPrice: 80, wholesalePrice: 45, wholesaleOldPrice: 65, icon: '🫛', category: 'Vegetables', moq: 5, tagline: 'Seasonal', inStock: true },
    { id: 20, name: 'French Beans', retailPrice: 55, retailOldPrice: 68, wholesalePrice: 38, wholesaleOldPrice: 55, icon: '🫘', category: 'Vegetables', moq: 3, inStock: true },
    { id: 21, name: 'Brinjal', retailPrice: 35, retailOldPrice: 45, wholesalePrice: 22, wholesaleOldPrice: 35, icon: '🍆', category: 'Vegetables', moq: 5, inStock: true },
    { id: 22, name: 'Lady Finger (Okra)', retailPrice: 45, retailOldPrice: 55, wholesalePrice: 30, wholesaleOldPrice: 45, icon: '🌿', category: 'Vegetables', moq: 5, inStock: true },
    { id: 23, name: 'Drumstick', retailPrice: 60, retailOldPrice: 75, wholesalePrice: 42, wholesaleOldPrice: 60, icon: '🪵', category: 'Vegetables', moq: 3, inStock: true },
    { id: 24, name: 'Corn', retailPrice: 30, retailOldPrice: 38, wholesalePrice: 20, wholesaleOldPrice: 30, icon: '🌽', category: 'Vegetables', moq: 10, tagline: 'Farm fresh', inStock: true },
    { id: 25, name: 'Green Chilli', retailPrice: 55, retailOldPrice: 70, wholesalePrice: 38, wholesaleOldPrice: 55, icon: '🌶️', category: 'Vegetables', moq: 3, tagline: 'Daily mandi price', inStock: true },
    { id: 26, name: 'Garlic', retailPrice: 120, retailOldPrice: 150, wholesalePrice: 90, wholesaleOldPrice: 120, icon: '🧄', category: 'Vegetables', moq: 5, inStock: true },
    { id: 27, name: 'Ginger', retailPrice: 100, retailOldPrice: 130, wholesalePrice: 75, wholesaleOldPrice: 100, icon: '🫚', category: 'Vegetables', moq: 5, tagline: 'Grade A', inStock: true },
    { id: 28, name: 'Mushroom (Button)', retailPrice: 130, retailOldPrice: 160, wholesalePrice: 95, wholesaleOldPrice: 130, icon: '🍄', category: 'Vegetables', moq: 2, tagline: 'Fresh stock', inStock: true },
    { id: 29, name: 'Cabbage', retailPrice: 28, retailOldPrice: 38, wholesalePrice: 18, wholesaleOldPrice: 28, icon: '🥬', category: 'Vegetables', moq: 5, inStock: true },
    { id: 30, name: 'Turnip', retailPrice: 30, retailOldPrice: 40, wholesalePrice: 20, wholesaleOldPrice: 30, icon: '🥔', category: 'Vegetables', moq: 5, inStock: true },

    // ── LEAFY GREENS ─────────────────────────────────────────
    { id: 31, name: 'Spinach', retailPrice: 25, retailOldPrice: 30, wholesalePrice: 15, wholesaleOldPrice: 25, icon: '🥬', category: 'Leafy Greens', moq: 2, inStock: true },
    { id: 32, name: 'Methi (Fenugreek)', retailPrice: 20, retailOldPrice: 28, wholesalePrice: 12, wholesaleOldPrice: 20, icon: '🌿', category: 'Leafy Greens', moq: 2, inStock: true },
    { id: 33, name: 'Coriander', retailPrice: 18, retailOldPrice: 25, wholesalePrice: 10, wholesaleOldPrice: 18, icon: '🌿', category: 'Leafy Greens', moq: 2, tagline: 'Daily fresh', inStock: true },
    { id: 34, name: 'Mint Leaves', retailPrice: 15, retailOldPrice: 22, wholesalePrice: 8, wholesaleOldPrice: 15, icon: '🌿', category: 'Leafy Greens', moq: 1, inStock: true },
    { id: 35, name: 'Curry Leaves', retailPrice: 20, retailOldPrice: 28, wholesalePrice: 12, wholesaleOldPrice: 20, icon: '🍃', category: 'Leafy Greens', moq: 1, inStock: true },
    { id: 36, name: 'Amaranth (Chaulai)', retailPrice: 22, retailOldPrice: 30, wholesalePrice: 14, wholesaleOldPrice: 22, icon: '🥬', category: 'Leafy Greens', moq: 2, inStock: true },
    { id: 37, name: 'Bathua Leaves', retailPrice: 18, retailOldPrice: 25, wholesalePrice: 10, wholesaleOldPrice: 18, icon: '🌿', category: 'Leafy Greens', moq: 2, tagline: 'Seasonal', inStock: true },
    { id: 38, name: 'Lettuce', retailPrice: 50, retailOldPrice: 65, wholesalePrice: 35, wholesaleOldPrice: 50, icon: '🥗', category: 'Leafy Greens', moq: 2, inStock: true },

    // ── FRUITS ───────────────────────────────────────────────
    { id: 39, name: 'Banana', retailPrice: 35, retailOldPrice: 45, wholesalePrice: 24, wholesaleOldPrice: 35, icon: '🍌', category: 'Fruits', moq: 10, tagline: 'Grade A', inStock: true },
    { id: 40, name: 'Apple (Shimla)', retailPrice: 120, retailOldPrice: 150, wholesalePrice: 90, wholesaleOldPrice: 120, icon: '🍎', category: 'Fruits', moq: 5, tagline: 'Himachali', inStock: true },
    { id: 41, name: 'Mango (Alphonso)', retailPrice: 180, retailOldPrice: 220, wholesalePrice: 140, wholesaleOldPrice: 180, icon: '🥭', category: 'Fruits', moq: 5, tagline: 'In season', inStock: true },
    { id: 42, name: 'Mango (Kesar)', retailPrice: 150, retailOldPrice: 190, wholesalePrice: 115, wholesaleOldPrice: 150, icon: '🥭', category: 'Fruits', moq: 5, tagline: 'In season', inStock: true },
    { id: 43, name: 'Watermelon', retailPrice: 20, retailOldPrice: 28, wholesalePrice: 12, wholesaleOldPrice: 20, icon: '🍉', category: 'Fruits', moq: 10, inStock: true },
    { id: 44, name: 'Papaya', retailPrice: 40, retailOldPrice: 52, wholesalePrice: 26, wholesaleOldPrice: 40, icon: '🧡', category: 'Fruits', moq: 5, inStock: true },
    { id: 45, name: 'Guava', retailPrice: 50, retailOldPrice: 65, wholesalePrice: 34, wholesaleOldPrice: 50, icon: '🍈', category: 'Fruits', moq: 5, inStock: true },
    { id: 46, name: 'Pomegranate', retailPrice: 110, retailOldPrice: 140, wholesalePrice: 80, wholesaleOldPrice: 110, icon: '🍎', category: 'Fruits', moq: 5, tagline: 'Grade A', inStock: true },
    { id: 47, name: 'Grapes (Green)', retailPrice: 90, retailOldPrice: 115, wholesalePrice: 65, wholesaleOldPrice: 90, icon: '🍇', category: 'Fruits', moq: 5, inStock: true },
    { id: 48, name: 'Grapes (Black)', retailPrice: 95, retailOldPrice: 120, wholesalePrice: 70, wholesaleOldPrice: 95, icon: '🍇', category: 'Fruits', moq: 5, inStock: true },
    { id: 49, name: 'Pineapple', retailPrice: 60, retailOldPrice: 78, wholesalePrice: 42, wholesaleOldPrice: 60, icon: '🍍', category: 'Fruits', moq: 5, inStock: true },
    { id: 50, name: 'Coconut', retailPrice: 35, retailOldPrice: 45, wholesalePrice: 24, wholesaleOldPrice: 35, icon: '🥥', category: 'Fruits', moq: 10, inStock: true },
    { id: 51, name: 'Orange', retailPrice: 70, retailOldPrice: 88, wholesalePrice: 50, wholesaleOldPrice: 70, icon: '🍊', category: 'Fruits', moq: 5, inStock: true },
    { id: 52, name: 'Lemon', retailPrice: 60, retailOldPrice: 78, wholesalePrice: 42, wholesaleOldPrice: 60, icon: '🍋', category: 'Fruits', moq: 5, inStock: true },
    { id: 53, name: 'Pear', retailPrice: 80, retailOldPrice: 100, wholesalePrice: 58, wholesaleOldPrice: 80, icon: '🍐', category: 'Fruits', moq: 5, inStock: true },
    { id: 54, name: 'Plum', retailPrice: 100, retailOldPrice: 125, wholesalePrice: 72, wholesaleOldPrice: 100, icon: '🍑', category: 'Fruits', moq: 3, tagline: 'Seasonal', inStock: true },
    { id: 55, name: 'Strawberry', retailPrice: 160, retailOldPrice: 200, wholesalePrice: 120, wholesaleOldPrice: 160, icon: '🍓', category: 'Fruits', moq: 2, tagline: 'Grade A', inStock: true },

    // ── GRAINS & PULSES ──────────────────────────────────────
    { id: 56, name: 'Basmati Rice', retailPrice: 80, retailOldPrice: 95, wholesalePrice: 60, wholesaleOldPrice: 80, icon: '🌾', category: 'Grains & Pulses', moq: 25, inStock: true },
    { id: 57, name: 'Toor Dal', retailPrice: 110, retailOldPrice: 130, wholesalePrice: 88, wholesaleOldPrice: 110, icon: '🫘', category: 'Grains & Pulses', moq: 25, inStock: true },
    { id: 58, name: 'Moong Dal', retailPrice: 95, retailOldPrice: 115, wholesalePrice: 72, wholesaleOldPrice: 95, icon: '🫘', category: 'Grains & Pulses', moq: 25, inStock: true },
    { id: 59, name: 'Chana Dal', retailPrice: 75, retailOldPrice: 92, wholesalePrice: 55, wholesaleOldPrice: 75, icon: '🫘', category: 'Grains & Pulses', moq: 25, inStock: true },
    { id: 60, name: 'Wheat (Atta)', retailPrice: 32, retailOldPrice: 40, wholesalePrice: 22, wholesaleOldPrice: 32, icon: '🌾', category: 'Grains & Pulses', moq: 50, inStock: true },

    // ── SPICES ───────────────────────────────────────────────
    { id: 61, name: 'Turmeric (Haldi)', retailPrice: 140, retailOldPrice: 170, wholesalePrice: 105, wholesaleOldPrice: 140, icon: '🟡', category: 'Spices', moq: 5, inStock: true },
    { id: 62, name: 'Red Chilli (Dry)', retailPrice: 160, retailOldPrice: 200, wholesalePrice: 120, wholesaleOldPrice: 160, icon: '🌶️', category: 'Spices', moq: 5, inStock: true },
    { id: 63, name: 'Cumin (Jeera)', retailPrice: 180, retailOldPrice: 220, wholesalePrice: 140, wholesaleOldPrice: 180, icon: '🌿', category: 'Spices', moq: 5, inStock: true },
    { id: 64, name: 'Coriander Seeds', retailPrice: 90, retailOldPrice: 115, wholesalePrice: 68, wholesaleOldPrice: 90, icon: '🌿', category: 'Spices', moq: 5, inStock: true },

    // ── DAIRY & EGGS ─────────────────────────────────────────
    { id: 65, name: 'Eggs (Farm)', retailPrice: 7, retailOldPrice: 9, wholesalePrice: 5, wholesaleOldPrice: 7, icon: '🥚', category: 'Dairy & Eggs', moq: 30, tagline: 'Per piece', inStock: true },
    { id: 66, name: 'Paneer', retailPrice: 320, retailOldPrice: 380, wholesalePrice: 260, wholesaleOldPrice: 320, icon: '🧀', category: 'Dairy & Eggs', moq: 5, tagline: 'Fresh daily', inStock: true },
    { id: 67, name: 'Curd (Dahi)', retailPrice: 55, retailOldPrice: 65, wholesalePrice: 40, wholesaleOldPrice: 55, icon: '🥛', category: 'Dairy & Eggs', moq: 5, inStock: true },
    { id: 68, name: 'Butter (Unsalted)', retailPrice: 480, retailOldPrice: 550, wholesalePrice: 400, wholesaleOldPrice: 480, icon: '🧈', category: 'Dairy & Eggs', moq: 2, inStock: true },
  ];

export const getProductById = (id) => allProducts.find((p) => p.id === Number(id));
