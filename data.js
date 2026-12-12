/*
 * Menu data transcribed from the Bade Miyan Chote Miyan catalog PDFs.
 *
 * Each group: { cat, sub, unit, cols, veg, items }
 *  - cat   : category id (see CATEGORIES)
 *  - sub   : sub-section heading shown inside the category
 *  - unit  : serving note shown on each card (e.g. "Half plate · 1 person")
 *  - cols  : price column labels when an item has more than one price (Half / Full)
 *  - veg   : true | false force every item; omit to auto-detect from the name
 *  - items : one item per line, "Name|price" or "Name|half|full".
 *            Prefix "!" = non-veg, "^" = veg, "?" = not specified in the catalog.
 */
window.CATEGORIES = [
  { id: 'starters', name: 'Starters', icon: '🍢', img: 'assets/img/starters.jpg' },
  { id: 'rolls', name: 'Rolls', icon: '🌯' },
  { id: 'noodles', name: 'Noodles & Chowmin', icon: '🍜', img: 'assets/img/noodles.jpg' },
  { id: 'tandoori', name: 'Tandoori', icon: '🔥', img: 'assets/img/tandoori.jpg' },
  { id: 'breads', name: 'Naan & Roti', icon: '🫓' },
  { id: 'vegmain', name: 'Veg Main Course', icon: '🥘' },
  { id: 'thali', name: 'Meals & Thali', icon: '🍛' },
  { id: 'biryani', name: 'Biryani', icon: '🍚', img: 'assets/img/biryani.jpg' },
  { id: 'rice', name: 'Rice', icon: '🍚', img: 'assets/img/rice.jpg' },
  { id: 'dal', name: 'Dal & Tadka', icon: '🍲' },
  { id: 'paneer', name: 'Paneer', icon: '🧀', img: 'assets/img/paneer.jpg' },
  { id: 'mushroom', name: 'Mushroom', icon: '🍄', img: 'assets/img/mushroom.jpg' },
  { id: 'chicken', name: 'Chicken', icon: '🍗', img: 'assets/img/chicken.jpg' },
  { id: 'mutton', name: 'Mutton', icon: '🍖' },
  { id: 'egg', name: 'Egg', icon: '🥚', img: 'assets/img/egg.jpg' },
  { id: 'fish', name: 'Fish', icon: '🐟', img: 'assets/img/fish.jpg' },
  { id: 'prawn', name: 'Prawn', icon: '🦐', img: 'assets/img/prawn.jpg' },
  { id: 'pasta', name: 'Pasta', icon: '🍝', img: 'assets/img/pasta.jpg' },
  { id: 'sizzlers', name: 'Sizzlers', icon: '♨️', img: 'assets/img/sizzlers.jpg' }
];

const HP = 'Half plate · 1 person';
const ONE = '1 person';

window.MENU_GROUPS = [
  /* ---------- Starters ---------- */
  { cat: 'starters', sub: 'Starters', items: `
Crispy Chicken Finger Stick (2 pc)|80
Chicken Cutlet or Chop (5 pc)|100
Prawn Cutlet or Chop (5 pc)|120
Bali Prawn (5 pc)|140
Devil Egg Scotch|120
Crispy Bali Paneer Stick (2 pc)|60
Crispy Bali Mushroom Stick (2 pc)|60
Crunchy Paneer Singapoori Spring Roll (1 roll)|80
Crunchy Chicken Hakka Spring Roll (1 roll)|80
Poda Chicken (5 pc)|140
Poda Mutton (5 pc)|200
Tawa Roast Chicken (5 pc)|140
Tawa Roast Bhuna Mutton (5 pc)|220
Chicken Lollypop (5 pc)|180
Dragon Chicken (5 pc)|180
Special Egg Podimass (Half)|160` },

  /* ---------- Rolls ---------- */
  { cat: 'rolls', sub: 'Our Special Veg Roll', veg: true, items: `
Paneer Roll|70
Mushroom Roll|70
Special Mix Veg Roll|80
Chilli Paneer Roll|120
Chilli Mushroom Roll|120
Garlic Paneer Roll|120
Garlic Mushroom Roll|120
Our Special Veg Sultan Roll|100` },
  { cat: 'rolls', sub: 'Our Special Non-Veg Roll', veg: false, items: `
Egg Roll|60
Single Egg Chicken Roll|70
Double Egg Chicken Roll|80
Chilli Chicken Roll|120
Garlic Chicken Roll|120
Double Egg Double Chicken Roll|120
Pan Fried Egg Chicken Prawn Roll|140
Our Special Sultan Roll|120
Reshmi Kebab Roll|120` },
  { cat: 'rolls', sub: 'Special Diet Roll in Atta', items: `
Paneer Roll|80
Mushroom Roll|80
Special Mix Veg Roll|90
Our Special Veg Sultan Roll|100
Egg Roll|80
Single Egg Chicken Roll|90
Double Egg Chicken Roll|100
Pan Fried Egg Chicken Prawn Roll|160
Our Special Sultan Roll (Non-Veg)|!120
Reshmi Kebab Roll|120` },
  { cat: 'rolls', sub: 'Kabab Roll', items: `
Chicken Kabab Roll|130
Chicken Malai Tikka Roll|130
Paneer Tikka Roll|130
Mushroom Tikka Roll|130
Mutton Seekh Kabab Roll|160
Reshmi Kabab Roll|130
Veg Chaap Roll|120` },

  /* ---------- Noodles ---------- */
  { cat: 'noodles', sub: 'Noodles / Chowmin', items: `
Veg Hakka Noodles|60
Mix Veg Hakka Noodles|80
Paneer Chowmin|70
Mushroom Chowmin|70
Egg Noodles|60
Single Egg Chicken Noodles|70
Double Egg Chicken Noodles|80
Mix Non-Veg Noodles|100
Non-Veg Mix Hakka Noodles|100
Egg Chicken Schezwan Noodles|100
Mix Non-Veg Schezwan Noodles|100
Pan Fried Special Singapoori Noodles|?100` },

  /* ---------- Tandoori ---------- */
  { cat: 'tandoori', sub: 'Special Tandoori Chicken', veg: false, cols: ['Half', 'Full'], items: `
Whole Tandoori Chicken (1.5 kg)|260|500
Tandoori Chicken (1 pc)|130|260
Afghani Malai Chicken (1 pc)|130|260
Chicken Tikka (4 pc)|130|260
Chicken Malai Tikka (4 pc)|140|280
Kali Mirchi Tikka (4 pc)|130|260
Garlic Chicken Tikka (4 pc)|130|260
Hariyali Chicken Tikka (4 pc)|130|260
Reshmi Kabab (4 pc)|130|260
Chicken Tangri (1 pc)|80|150
Chicken Malai Tangri (1 pc)|90|180
Chicken Kalmi Kabab (1 pc)|130|260
Chicken Leg (1 pc)|130|260` },
  { cat: 'tandoori', sub: 'Sea Food Specialty', veg: false, cols: ['Half', 'Full'], items: `
Prawn Tikka (5 pc)|120|240
Tandoori Pomfret (1 pc)|200|400
Tandoori Fish Tikka (5 pc)|100|200
Tandoori Whole Fish (1 pc) (Marua)|150|300
Tandoori Barbeque Whole Fish (Khainga)|200|400` },
  { cat: 'tandoori', sub: 'Veg Tandoori', veg: true, cols: ['Half', 'Full'], items: `
Paneer Tikka (4 pc)|130|260
Malai Paneer Tikka (4 pc)|140|280
Mushroom Tikka (12 pc)|150|300
Paneer Reshmi Tikka (4 pc)|140|280
Paneer Pahadi Tikka (4 pc)|140|280
Paneer Hariyali Tikka (4 pc)|140|280
Paneer Banjara Tikka (4 pc)|140|280` },
  { cat: 'tandoori', sub: 'Soya Chaap', veg: true, items: `
Tandoori Soya Chaap (4 pc)|99
Malai Soya Chaap (4 pc)|99
Hariyali Soya Chaap (4 pc)|99
Soya Chaap Masala (4 pc)|149
Afghani Soya Chaap (4 pc)|99` },

  /* ---------- Breads ---------- */
  { cat: 'breads', sub: 'Naan / Roti', veg: true, items: `
Tandoori Roti (Atta)|20
Naan|25
Butter Naan|30
Butter Garlic Naan|50
Tandoori Lachha Paratha (Atta)|50
Tandoori Aloo Paratha|80
Masala Kulcha|70
Plain Kulcha|50
Rumali Roti|30` },

  /* ---------- Veg Main Course ---------- */
  { cat: 'vegmain', sub: 'Veg Main Course', veg: true, unit: HP, items: `
Kadai Veg|130
Veg Kolhapuri|130
Veg Jhal Fry|130
Navaratna Kurma|130
Chole Masala|90
Chana Masala Dhaba Style|90
Chole Paneer Masala|130
Soyabin Masala|130
Chilli Soyabin|130
Gobi Chemon|100
Gobi Alu Matar|130
Chilli Gobi|130` },

  /* ---------- Meals & Thali ---------- */
  { cat: 'thali', sub: 'Meals & Thali', unit: ONE, items: `
Special Veg Meal|100
Special Paneer Thali|100
Special Mushroom Thali|100
Egg Thali|100
Home Style Chicken Thali|130
Mati Handi Chicken Thali|160
Special Fish Thali|100
Home Style Mutton Thali|200
Mati Handi Mutton Thali|220
Special Chunka Dahi Pakhala (Veg)|^100
Special Dahi Pakhala + Chicken Kasa|250
Special Dahi Pakhala + Egg Omelet|200
Special Dahi Pakhala + Fish Fry|180
Special Dahi Pakhala + Chicken Pakoda|200` },

  /* ---------- Biryani ---------- */
  { cat: 'biryani', sub: 'Biryani (Veg and Non-Veg)', unit: HP, items: `
Hyderabadi Dum Biryani (3 leg pieces and 1 egg)|!130
Mutton Biryani (3 pc mutton)|!200
Egg Biryani (2 pc egg)|!90
Fish 65 Biryani (5 pieces)|!220
Veg Diwana Biryani|^100` },

  /* ---------- Rice ---------- */
  { cat: 'rice', sub: 'Rice Indian / Chinese', unit: ONE, items: `
Plain Brown Rice|40
Zeera Rice|90
Lemon Rice|90
Ghee Anna|90
Veg Fried Pulao|120
Paneer Fried Rice|120
Mushroom Fried Rice|120
Mix Veg Fried Rice|130
Egg Fried Rice|100
Chicken Fried Rice|130
Egg Chicken Fried Rice|140
Mix Non-Veg Fried Rice|170
Prawn Fried Rice|150
Egg Prawn Fried Rice|160` },

  /* ---------- Dal & Tadka ---------- */
  { cat: 'dal', sub: 'Dal and Tadka', unit: ONE, items: `
Plain Dal|50
Yellow Dal Fry|80
Special Veg Tadka|60
Mushroom Tadka|100
Paneer Tadka|100
Our Special Mix Veg Tadka|120
Single Egg Tadka|80
Double Egg Tadka|90
Our Special Egg Chicken Tadka|100
Mutton Keema Tadka|150
Chicken Keema Tadka|120` },

  /* ---------- Paneer ---------- */
  { cat: 'paneer', sub: 'Starter', veg: true, unit: HP, items: `
Paneer Pakoda|130
Paneer Crispy Cutlet|130
Paneer Salt and Pepper|130
Chilli Paneer Dry|130
Garlic Paneer Dry|130
Paneer Singapoori|130
Hongkong Paneer|130
Paneer Takatok|130
Paneer 65|130
Paneer Lollypop|130` },
  { cat: 'paneer', sub: 'Main Course A La Carte – Indian', veg: true, unit: HP, items: `
Kadai Paneer|130
Hyderabadi Paneer|130
Paneer Dopiayaza|130
Paneer Masala Fry|130
Paneer Butter Masala|130
Paneer Bharta|130
Paneer Bhurji|130
Paneer Methi|130
Malai Paneer|130
Matar Paneer|130
Sahi Paneer|130
Paneer Pasinda|130` },
  { cat: 'paneer', sub: 'Main Course A La Carte – Chinese', veg: true, unit: HP, items: `
Chilli Paneer|130
Butter Garlic Paneer|140
Schezwan Paneer|130
Garlic Paneer|130
Paneer Hot Garlic|130
Paneer Manchurian|130` },

  /* ---------- Mushroom ---------- */
  { cat: 'mushroom', sub: 'Starter', veg: true, unit: HP, items: `
Mushroom Pakoda|130
Mushroom Crispy Cutlet|130
Mushroom Salt and Pepper|130
Chilli Mushroom Dry|130
Garlic Mushroom Dry|130
Mushroom Keema Jhurjhura|130
Hongkong Mushroom|130
Pan Fried Mustard Mushroom|130
Mushroom 65|130` },
  { cat: 'mushroom', sub: 'Main Course A La Carte – Indian', veg: true, unit: HP, items: `
Kadai Mushroom|130
Hyderabadi Mushroom|130
Mushroom Dopiayaza|130
Mushroom Masala Fry|130
Mushroom Chetinaad|130` },
  { cat: 'mushroom', sub: 'Main Course A La Carte – Chinese', veg: true, unit: HP, items: `
Chilli Mushroom|130
Butter Garlic Mushroom|130
Schezwan Mushroom|130
Garlic Mushroom|130
Mushroom Hot Garlic|130
Mushroom Manchurian|130` },

  /* ---------- Chicken ---------- */
  { cat: 'chicken', sub: 'Starter', veg: false, unit: HP, items: `
Chicken Crispy Pakoda|80
Chicken Salt and Pepper|140
Chilli Chicken Dry|130
Garlic Chicken Dry|130
Chicken Singapoori|150
Hongkong Chicken|150
Chicken Takatok|130
Chicken 65|130
Chicken Lollypop (5 big size)|180
Chicken Rumba (2 big size tangdi piece)|180
Chicken Drumstick Heaven (5 big size)|180` },
  { cat: 'chicken', sub: 'Main Course A La Carte – Indian', veg: false, unit: HP, items: `
Kadai Chicken|130
Hyderabadi Chicken|130
Chicken Dopiayaza|130
Chicken Masala Fry|130
Chicken Butter Masala|130
Chicken Kasa|130
Chicken Keema Bhurji|130
Chicken Methi|130
Malai Chicken|130
Chicken Rada Masala|130
Chicken Punjabi|130
Chicken Mughlai|130` },
  { cat: 'chicken', sub: 'Main Course A La Carte – Chinese', veg: false, unit: HP, items: `
Chilli Chicken|130
Butter Garlic Chicken|140
Schezwan Chicken|130
Garlic Chicken|130
Chicken Hot Garlic|130
Chicken Manchurian|130
Zinger Chicken|130` },

  /* ---------- Mutton ---------- */
  { cat: 'mutton', sub: 'Mutton', veg: false, unit: HP, items: `
Mutton Keema Kaleji|240
Mutton Poda|200
Mutton Ghee Roast|220
Matihandi Mutton|220
Mutton Kasha|200
Mutton Hyderabadi|220
Mutton Home Style|200
Mutton Rogan Josh|220` },

  /* ---------- Egg ---------- */
  { cat: 'egg', sub: 'Starter', veg: false, unit: HP, items: `
Egg Crispy Pakoda|140
Chilli Egg Dry|140
Egg Omelet|60
Boiled Egg|40
Egg 65|140` },
  { cat: 'egg', sub: 'Main Course A La Carte – Indian', veg: false, unit: HP, items: `
Egg Masala|140
Egg Lababdar|150
Egg Bhurji Curry|110
Special Egg Keema Bhurji|100
Egg Hyderabadi|140
Egg Dopiyaza|140
Egg Chicken Keema Bhurji|160` },
  { cat: 'egg', sub: 'Main Course A La Carte – Chinese', veg: false, unit: HP, items: `
Chilli Egg|100
Egg Manchurian|100
Egg Takatok|100` },

  /* ---------- Fish ---------- */
  { cat: 'fish', sub: 'Starter (Bone & Boneless)', veg: false, unit: HP, items: `
Tawa Fish – Desi Rohi Fish (2 pc)|80
Fish Salt and Pepper (boneless basa)|180
Fish Pakoda (boneless basa)|150
Fish Checha (2 pc)|80
Chilli Fish Dry (boneless basa)|180
Garlic Fish Dry (boneless basa)|180` },
  { cat: 'fish', sub: 'Main Course A La Carte – Indian', veg: false, unit: HP, items: `
Mustard Fish (2 pc)|100
Fish Fry (2 pc)|60
Fish Masala Dhaba Style (2 pc)|100` },
  { cat: 'fish', sub: 'Main Course A La Carte – Chinese', veg: false, unit: HP, items: `
Chilli Fish (boneless basa)|180
Fish Manchurian (boneless basa)|180
Butter Garlic Fish (boneless basa)|190
Hot Garlic Fish (boneless basa)|180
Hongkong Fish (boneless basa)|180
Pan Fried Taipai Fish (boneless basa)|180
Apollo Fish (boneless basa)|180
Black Pearl Fish (boneless basa)|180` },

  /* ---------- Prawn ---------- */
  { cat: 'prawn', sub: 'Starter', veg: false, unit: HP, items: `
Prawn Crispy Pakoda|150
Prawn Salt and Pepper|180
Chilli Prawn Dry|180
Garlic Prawn Dry|180
Prawn Singapoori|180
Prawn Takatok|180
Prawn 65|180
Bali Prawn|180
Golden Honey Prawn|180
Prawn Pan Fried|180
Taipai Prawn|180` },
  { cat: 'prawn', sub: 'Main Course A La Carte – Indian', veg: false, unit: HP, items: `
Kadai Prawn|190
Hyderabadi Prawn|190
Prawn Dopiayaza|190
Prawn Masala Fry|190
Prawn Butter Masala|190
Prawn Kasa|190
Prawn Keema Bhurji|190
Prawn Methi|190
Malai Prawn|190
Prawn Rada Masala|190
Prawn Punjabi|190` },
  { cat: 'prawn', sub: 'Main Course A La Carte – Chinese', veg: false, unit: HP, items: `
Chilli Prawn|190
Butter Garlic Prawn|190
Schezwan Prawn|190
Garlic Prawn|190
Prawn Hot Garlic|190
Prawn Manchurian|190
Zinger Prawn|190` },

  /* ---------- Pasta ---------- */
  { cat: 'pasta', sub: 'Gen Z Special Pasta – Veg', veg: true, items: `
White Sauce Pasta|80
Red Sauce Pasta|80
Tandoori Sauce Pasta|90
Cheese Sauce Pasta|90
Makhani Pasta|90
Creamy Pesto Pasta|100` },
  { cat: 'pasta', sub: 'Gen Z Special Pasta – Non-Veg', veg: false, items: `
Chicken White Sauce Pasta|110
Chicken Red Sauce Pasta|110
Chicken Tandoori Sauce Pasta|120
Chicken Makhani Pasta|140
Chicken Parmesan Pasta|140
Spicy Chicken Pasta|110
Chicken Arrabbiata|110
Chicken Alfredo Pasta|120
Chicken Bolognese|120` },

  /* ---------- Sizzlers ---------- */
  { cat: 'sizzlers', sub: 'Veg Sizzler', veg: true, items: `
Paneer Tikka (4 pcs)|160
Paneer Chilly|160
Mushroom Tikka (12 pcs)|160
Mushroom Chilly|160
Mushroom Manchurian|160
Soya Chapp (6 pcs)|160` },
  { cat: 'sizzlers', sub: 'Chicken Sizzler', veg: false, items: `
Chicken Chilly|160
Chicken Tikka|160
Pepper Chicken|160
Chicken Tangdi (2 pcs)|180
Tandoori Chicken (Leg/Chest)|160
Peri Peri Chicken|180
Chicken Manchurian|160` },
  { cat: 'sizzlers', sub: 'Seafood Sizzler', veg: false, items: `
Malai Prawn Tikka (6 pcs)|180
Prawn Chilly|200
Fish Tikka (6 pcs)|150
Crab Chilly|200` }
];
