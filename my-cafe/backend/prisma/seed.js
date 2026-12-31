import { prisma } from '../src/config/database.js'

const cuisines = [
  { name: 'Desi', slug: 'desi' },
  { name: 'Multicuisine', slug: 'multicuisine' },
]

const subCuisines = [
  { name: 'North Indian', slug: 'north-indian', cuisineSlug: 'desi' },
  { name: 'South Indian', slug: 'south-indian', cuisineSlug: 'desi' },
  { name: 'Italian', slug: 'italian', cuisineSlug: 'multicuisine' },
  { name: 'Mexican', slug: 'mexican', cuisineSlug: 'multicuisine' },
  { name: 'American', slug: 'american', cuisineSlug: 'multicuisine' },
  { name: 'Chinese', slug: 'chinese', cuisineSlug: 'multicuisine' },
]

const categories = [
  { name: 'Pizza', slug: 'pizza', cuisineSlug: 'multicuisine' },
  { name: 'Italian Breads', slug: 'italian-breads', cuisineSlug: 'multicuisine' },
  { name: 'Pasta', slug: 'pasta', cuisineSlug: 'multicuisine' },
  { name: 'Baked Dishes', slug: 'baked-dishes', cuisineSlug: 'multicuisine' },
  { name: 'Risotto & Rice', slug: 'risotto-rice', cuisineSlug: 'multicuisine' },
  { name: 'Gnocchi', slug: 'gnocchi', cuisineSlug: 'multicuisine' },
  { name: 'Starters', slug: 'starters', cuisineSlug: 'multicuisine' },
  { name: 'Desserts', slug: 'desserts', cuisineSlug: 'multicuisine' },
  { name: 'Tacos', slug: 'tacos', cuisineSlug: 'multicuisine' },
  { name: 'Burritos & Wraps', slug: 'burritos-wraps', cuisineSlug: 'multicuisine' },
  { name: 'Nachos', slug: 'nachos', cuisineSlug: 'multicuisine' },
  { name: 'Quesadillas', slug: 'quesadillas', cuisineSlug: 'multicuisine' },
  { name: 'Rice Bowls', slug: 'rice-bowls', cuisineSlug: 'multicuisine' },
  { name: 'Enchiladas & Fajitas', slug: 'enchiladas-fajitas', cuisineSlug: 'multicuisine' },
  { name: 'Mexican Sandwiches', slug: 'sandwiches', cuisineSlug: 'multicuisine' },
  { name: 'Mexican Combos', slug: 'combos', cuisineSlug: 'multicuisine' },
]

const mealPeriods = [
  { name: 'Breakfast', slug: 'breakfast' },
  { name: 'Lunch', slug: 'lunch' },
  { name: 'Dinner', slug: 'dinner' },
]

const ALL_DAY = ['breakfast', 'lunch', 'dinner']
const northIndianItems = []

function addItems(section, mealPeriodSlugs, rows) {
  for (const row of rows) {
    const [name, price] = row.split('|')
    northIndianItems.push({
      name,
      price: `${price}.00`,
      section,
      mealPeriodSlugs,
    })
  }
}

addItems('Parathas', ['breakfast'], [
  'Aloo Paratha|80',
  'Paneer Paratha|110',
  'Gobi Paratha|90',
  'Onion Paratha|80',
  'Mix Veg Paratha|100',
  'Cheese Paratha|120',
  'Mooli Paratha|90',
  'Laccha Paratha|70',
  'Sattu Paratha|100',
  'Ajwain Paratha|75',
])

addItems('Chole & Poori', ['breakfast'], [
  'Chole Bhature|120',
  'Chole Poori|100',
  'Aloo Poori|90',
  'Bedmi Poori|110',
  'Masala Poori|90',
  'Chana Kulcha|110',
  'Amritsari Chole Kulche|130',
])

addItems('Breakfast Specials', ['breakfast'], [
  'Kanda Poha|60',
  'Indori Poha|70',
  'Vegetable Upma|70',
  'Bread Pakora|60',
  'Aloo Sandwich|80',
  'Bombay Masala Sandwich|100',
  'Cheese Sandwich|110',
  'Paneer Sandwich|120',
  'Besan Chilla|80',
  'Paneer Chilla|110',
  'Moong Dal Chilla|90',
  'Dahi Wale Aloo|100',
])

addItems('Paneer Specials', ['lunch', 'dinner'], [
  'Paneer Butter Masala|190',
  'Shahi Paneer|180',
  'Kadai Paneer|190',
  'Paneer Lababdar|200',
  'Palak Paneer|170',
  'Matar Paneer|170',
  'Paneer Tikka Masala|210',
  'Paneer Bhurji|180',
  'Handi Paneer|200',
  'Achari Paneer|190',
  'Malai Kofta|190',
  'Paneer Do Pyaza|190',
  'Chilli Paneer Gravy|180',
])

addItems('Dal Specials', ['lunch', 'dinner'], [
  'Dal Makhani|160',
  'Dal Tadka|120',
  'Dal Fry|120',
  'Yellow Dal|110',
  'Punjabi Chole|130',
  'Rajma Masala|140',
  'Amritsari Dal|150',
  'Dal Panchmel|150',
  'Dal Palak|140',
])

addItems('Vegetable Curries', ['lunch', 'dinner'], [
  'Mix Veg|140',
  'Aloo Gobi|130',
  'Bhindi Masala|140',
  'Dum Aloo|150',
  'Veg Kolhapuri|160',
  'Veg Handi|170',
  'Mushroom Masala|180',
  'Mushroom Matar|170',
  'Baingan Bharta|140',
  'Aloo Matar|130',
  'Navratan Korma|180',
  'Sev Tameta|130',
  'Undhiyu (seasonal)|160',
])

addItems('Rice & Biryani', ['lunch', 'dinner'], [
  'Steamed Rice|70',
  'Jeera Rice|90',
  'Veg Pulao|120',
  'Peas Pulao|110',
  'Kashmiri Pulao|150',
  'Veg Biryani|150',
  'Paneer Biryani|180',
  'Dum Biryani|170',
  'Masala Khichdi|110',
  'Dal Khichdi|120',
  'Rajma Rice|130',
  'Chole Rice|130',
])

addItems('Indian Breads', ['lunch', 'dinner', 'breakfast'], [
  'Tawa Roti|15',
  'Butter Roti|20',
  'Plain Naan|35',
  'Butter Naan|45',
  'Garlic Naan|55',
  'Cheese Naan|70',
  'Laccha Paratha|45',
  'Pudina Paratha|45',
  'Missi Roti|35',
  'Kulcha|40',
  'Stuffed Kulcha|70',
  'Makki Ki Roti|40',
])

addItems('Dinner Specials', ['dinner'], [
  'Veg Diwani Handi|180',
  'Veg Jaipuri|170',
  'Dum Aloo Kashmiri|170',
  'Chana Masala|140',
])

addItems('Chaat', ALL_DAY, [
  'Pani Puri|50',
  'Dahi Puri|70',
  'Sev Puri|60',
  'Bhel Puri|60',
  'Sukha Bhel|50',
  'Papdi Chaat|70',
  'Aloo Tikki Chaat|70',
  'Raj Kachori|90',
  'Dahi Bhalla|80',
  'Samosa Chaat|80',
  'Palak Patta Chaat|90',
  'Basket Chaat|100',
])

addItems('Fried Snacks', ALL_DAY, [
  'Samosa (2 pcs)|40',
  'Kachori (2 pcs)|50',
  'Onion Pakora|60',
  'Paneer Pakora|90',
  'Bread Pakora|50',
  'Aloo Bonda|50',
  'Veg Cutlet|60',
  'Hara Bhara Kebab|90',
  'Cheese Corn Balls|100',
  'Crispy Potato|90',
  'Veg Spring Roll|100',
])

addItems('Pav & Kulcha Specials', ALL_DAY, [
  'Pav Bhaji|100',
  'Cheese Pav Bhaji|130',
  'Masala Pav|80',
  'Vada Pav|40',
  'Dabeli|40',
  'Butter Dabeli|50',
  'Chole Kulche|100',
  'Amritsari Kulcha|120',
])

addItems('Thalis', ALL_DAY, [
  'Mini North Indian Thali|149',
  'Regular Punjabi Thali|179',
  'Special Paneer Thali|219',
  'Deluxe North Indian Thali|249',
  'Gujarati-North Indian Fusion Thali|199',
])

addItems('Combos', ALL_DAY, [
  'Dal Rice Combo|110',
  'Rajma Rice Combo|130',
  'Chole Rice Combo|130',
  'Kadhi Rice Combo|120',
  'Chole Bhature Combo|140',
  'Aloo Paratha Curd Combo|110',
  'Paneer Paratha Combo|140',
  'Paneer Naan Combo|170',
  'Dal Makhani Rice Combo|160',
  'Veg Pulao Raita Combo|140',
])

addItems('Indian Sweets', ALL_DAY, [
  'Gulab Jamun (2 pcs)|40',
  'Kala Jamun (2 pcs)|50',
  'Rasmalai (2 pcs)|70',
  'Jalebi|50',
  'Rabri|80',
  'Gajar Halwa|70',
  'Moong Dal Halwa|80',
  'Kesar Kheer|60',
  'Phirni|70',
  'Shahi Tukda|90',
  'Kulfi|50',
  'Matka Kulfi|70',
])

const southIndianItems = []

function addSouthItems(section, mealPeriodSlugs, names) {
  for (const name of names) {
    southIndianItems.push({
      name,
      price: '0.00',
      section,
      mealPeriodSlugs,
    })
  }
}

addSouthItems('Breakfast', ['breakfast'], [
  'Plain Idli',
  'Mini Idli',
  'Thatte Idli',
  'Medu Vada',
  'Plain Dosa',
  'Masala Dosa',
  'Mysore Masala Dosa',
  'Rava Dosa',
  'Onion Rava Dosa',
  'Set Dosa',
  'Paper Dosa',
  'Podi Idli',
  'Pesarattu',
  'Upma',
  'Vegetable Upma',
  'Ven Pongal',
  'Appam',
  'Vegetable Uttapam',
  'Onion Uttapam',
  'Tomato Uttapam',
])

addSouthItems('Breakfast Combos', ['breakfast'], [
  'Idli + Medu Vada + Sambar',
  'Masala Dosa Combo',
  'Mini Idli + Sambar',
  'Set Dosa Combo',
  'Pongal + Vada Combo',
  'Uttapam Combo',
])

addSouthItems('Lunch', ['lunch'], [
  'South Indian Veg Meals',
  'Sambar Rice',
  'Rasam Rice',
  'Curd Rice',
  'Lemon Rice',
  'Tamarind Rice',
  'Coconut Rice',
  'Tomato Rice',
  'Bisibele Bath',
  'Vegetable Sambar',
  'Drumstick Sambar',
  'Mor Kuzhambu',
  'Avial',
  'Vegetable Kootu',
  'Poriyal',
  'Beans Thoran',
  'Potato Fry',
  'Cabbage Poriyal',
  'Kerala Veg Stew',
  'Andhra Pappu',
])

addSouthItems('Lunch Accompaniments', ['lunch'], [
  'Steamed Rice',
  'Ghee Rice',
  'Sambar',
  'Rasam',
  'Curd',
  'Papad',
  'Pickle',
  'Coconut Chutney',
])

addSouthItems('Lunch Combos', ['lunch'], [
  'Mini South Indian Meals',
  'Full South Indian Meals',
  'Sambar Rice + Papad',
  'Rasam Rice + Potato Fry',
  'Curd Rice + Pickle',
  'Bisibele Bath Combo',
  'Lemon Rice + Medu Vada',
])

addSouthItems('Dinner', ['dinner'], [
  'Ghee Roast Dosa',
  'Onion Dosa',
  'Mysore Masala Dosa',
  'Cheese Dosa',
  'Paneer Dosa',
  'Podi Dosa',
  'Rava Masala Dosa',
  'Set Dosa',
  'Vegetable Uttapam',
  'Onion Uttapam',
  'Tomato Uttapam',
  'Appam',
  'Vegetable Stew',
  'Kerala Parotta',
  'Veg Kurma',
  'Idiyappam',
  'Puttu',
  'Vegetable Pulao',
  'Coconut Rice',
  'Tomato Rice',
])

addSouthItems('Dinner Combos', ['dinner'], [
  'Ghee Roast Dosa Combo',
  'Mysore Masala Dosa Combo',
  'Appam + Vegetable Stew',
  'Kerala Parotta + Veg Kurma',
  'Idiyappam + Vegetable Stew',
  'Podi Dosa Combo',
  'Uttapam Combo',
])

const multicuisineItems = new Map()

function addMulticuisineItems(subCuisineSlug, section, mealPeriodSlugs, names) {
  for (const name of names) {
    const key = `${subCuisineSlug}:${name.toLowerCase()}`
    if (multicuisineItems.has(key)) {
      const existing = multicuisineItems.get(key)
      existing.mealPeriodSlugs = [...new Set([...existing.mealPeriodSlugs, ...mealPeriodSlugs])]
      existing.sections = [...new Set([...existing.sections, section])]
      continue
    }
    multicuisineItems.set(key, {
      name,
      subCuisineSlug,
      section,
      sections: [section],
      mealPeriodSlugs,
      price: '0.00',
    })
  }
}

addMulticuisineItems('italian', 'Breakfast', ['breakfast'], [
  'Cheese Garlic Toast',
  'Tomato Basil Toast',
  'Veg Cheese Sandwich',
  'Mushroom Cheese Toast',
])
addMulticuisineItems('italian', 'Lunch', ['lunch'], [
  'Margherita Pizza', 'Farmhouse Pizza', 'Four Cheese Pizza',
  'White Sauce Pasta', 'Red Sauce Pasta', 'Pink Sauce Pasta', 'Arrabbiata Pasta',
  'Alfredo Pasta', 'Vegetable Lasagna', 'Pesto Pasta', 'Garlic Bread', 'Bruschetta',
])
addMulticuisineItems('italian', 'Dinner', ['dinner'], [
  'Margherita Pizza', 'Farmhouse Pizza', 'Paneer Tikka Pizza', 'Veggie Supreme Pizza',
  'Baked Mac and Cheese', 'Vegetable Lasagna', 'Penne Arrabbiata', 'Alfredo Pasta',
  'Pesto Pasta', 'Garlic Bread with Cheese', 'Stuffed Mushroom', 'Italian Herb Rice',
])
addMulticuisineItems('italian', 'Combos', ['breakfast', 'lunch', 'dinner'], [
  'Pizza + Garlic Bread', 'Pasta + Garlic Bread', 'Pizza + Cold Beverage', 'Pasta + Dessert',
])

function addItalianCategoryItems(rows) {
  for (const row of rows) {
    const [categorySlug, name, price] = row.split('|')
    const key = `italian:${name.toLowerCase()}`
    const existing = multicuisineItems.get(key)
    if (existing) {
      existing.categorySlug = categorySlug
      existing.price = `${price}.00`
      existing.section = categorySlug
      existing.sections = [categorySlug]
      existing.mealPeriodSlugs = ALL_DAY
      continue
    }
    multicuisineItems.set(key, {
      name,
      subCuisineSlug: 'italian',
      categorySlug,
      section: categorySlug,
      sections: [categorySlug],
      mealPeriodSlugs: ALL_DAY,
      price: `${price}.00`,
    })
  }
}

addItalianCategoryItems([
  'pizza|Margherita Pizza|249', 'pizza|Farmhouse Pizza|289', 'pizza|Four Cheese Pizza|329',
  'pizza|Veggie Supreme Pizza|319', 'pizza|Paneer Tikka Pizza|339', 'pizza|Mushroom Pizza|299', 'pizza|Pesto Pizza|319',
  'italian-breads|Garlic Bread|149', 'italian-breads|Cheesy Garlic Bread|179', 'italian-breads|Bruschetta|189',
  'italian-breads|Focaccia|199', 'italian-breads|Ciabatta|169', 'italian-breads|Herb Bread|159', 'italian-breads|Tomato Basil Toast|179',
  'pasta|Alfredo Pasta|259', 'pasta|Arrabbiata Pasta|239', 'pasta|Pesto Pasta|269', 'pasta|Pink Sauce Pasta|259',
  'pasta|White Sauce Pasta|249', 'pasta|Red Sauce Pasta|239', 'pasta|Mac and Cheese|229',
  'baked-dishes|Vegetable Lasagna|289', 'baked-dishes|Baked Mac and Cheese|249', 'baked-dishes|Baked Ziti|269',
  'baked-dishes|Vegetable Cannelloni|279', 'baked-dishes|Stuffed Shells|259',
  'risotto-rice|Mushroom Risotto|289', 'risotto-rice|Vegetable Risotto|269', 'risotto-rice|Parmesan Risotto|299', 'risotto-rice|Italian Herb Rice|219',
  'gnocchi|Potato Gnocchi|279', 'gnocchi|Tomato Gnocchi|269', 'gnocchi|Creamy Gnocchi|289', 'gnocchi|Pesto Gnocchi|299',
  'starters|Caprese Salad|219', 'starters|Stuffed Mushrooms|239', 'starters|Fried Mozzarella|229',
  'starters|Italian Croquettes|209', 'starters|Vegetable Antipasti|249', 'starters|Garlic Mushrooms|219',
  'desserts|Eggless Tiramisu|199', 'desserts|Panna Cotta|189', 'desserts|Italian Cheesecake|219',
  'desserts|Chocolate Cannoli|179', 'desserts|Gelato|159', 'desserts|Affogato|169',
])

function addMexicanCategoryItems(rows) {
  for (const row of rows) {
    const [categorySlug, name, price] = row.split('|')
    const key = `mexican:${name.toLowerCase()}`
    const existing = multicuisineItems.get(key)
    if (existing) {
      existing.categorySlug = categorySlug
      existing.price = `${price}.00`
      existing.section = categorySlug
      existing.sections = [categorySlug]
      existing.mealPeriodSlugs = ALL_DAY
      continue
    }
    multicuisineItems.set(key, {
      name,
      subCuisineSlug: 'mexican',
      categorySlug,
      section: categorySlug,
      sections: [categorySlug],
      mealPeriodSlugs: ALL_DAY,
      price: `${price}.00`,
    })
  }
}

addMexicanCategoryItems([
  'tacos|Classic Veg Tacos|199', 'tacos|Crunchy Veg Tacos|219', 'tacos|Mexican Bean Tacos|209',
  'tacos|Cheese Tacos|229', 'tacos|Paneer Tacos|249', 'tacos|Loaded Veg Tacos|239', 'tacos|Spicy Schezwan-Style Mexican Tacos|259',
  'burritos-wraps|Classic Veg Burrito|249', 'burritos-wraps|Mexican Bean Burrito|239', 'burritos-wraps|Cheese Burrito|259',
  'burritos-wraps|Paneer Burrito|279', 'burritos-wraps|Mexican Rice Burrito|269', 'burritos-wraps|Veg Breakfast Burrito|229',
  'burritos-wraps|Mexican Potato Wrap|219', 'burritos-wraps|Paneer Fajita Wrap|279',
  'nachos|Classic Nachos|199', 'nachos|Loaded Cheese Nachos|249', 'nachos|Mexican Salsa Nachos|229',
  'nachos|Bean and Cheese Nachos|239', 'nachos|Jalapeño Cheese Nachos|249', 'nachos|Supreme Veg Nachos|269',
  'quesadillas|Classic Veg Quesadilla|229', 'quesadillas|Cheese Quesadilla|239', 'quesadillas|Mexican Bean Quesadilla|249',
  'quesadillas|Paneer Quesadilla|269', 'quesadillas|Mushroom Quesadilla|259', 'quesadillas|Loaded Cheese Quesadilla|279',
  'rice-bowls|Mexican Rice Bowl|249', 'rice-bowls|Bean Burrito Bowl|259', 'rice-bowls|Mexican Veg Rice Bowl|269',
  'rice-bowls|Spicy Mexican Rice Bowl|279', 'rice-bowls|Mexican Paneer Rice Bowl|289', 'rice-bowls|Mexican Corn and Bean Bowl|249',
  'enchiladas-fajitas|Veg Enchiladas|279', 'enchiladas-fajitas|Cheese Enchiladas|289', 'enchiladas-fajitas|Bean Enchiladas|269',
  'enchiladas-fajitas|Veg Fajitas|269', 'enchiladas-fajitas|Paneer Fajitas|299', 'enchiladas-fajitas|Mexican Sizzler|329',
  'sandwiches|Mexican Veg Sandwich|199', 'sandwiches|Mexican Cheese Sandwich|219', 'sandwiches|Spicy Bean Sandwich|229',
  'sandwiches|Grilled Mexican Paneer Sandwich|249', 'sandwiches|Mexican Corn and Cheese Sandwich|239',
  'combos|Burrito + Beverage|349', 'combos|Nachos + Salsa|329', 'combos|Quesadilla + Mexican Rice|369',
  'combos|Taco Trio Combo|399', 'combos|Mexican Rice Bowl + Beverage|379', 'combos|Loaded Nachos + Beverage|389', 'combos|Mexican Sandwich + Fries|349',
])

addMulticuisineItems('mexican', 'Breakfast', ['breakfast'], [
  'Mexican Veg Sandwich', 'Cheese Bean Toast', 'Breakfast Burrito', 'Mexican Potato Wrap',
])
addMulticuisineItems('mexican', 'Lunch', ['lunch'], [
  'Veg Burrito', 'Mexican Rice Bowl', 'Bean Burrito Bowl', 'Veg Quesadilla',
  'Cheese Quesadilla', 'Veg Tacos', 'Bean Tacos', 'Loaded Nachos', 'Mexican Rice',
  'Refried Bean Bowl', 'Salsa and Tortilla Chips',
])
addMulticuisineItems('mexican', 'Dinner', ['dinner'], [
  'Loaded Cheese Nachos', 'Veg Enchiladas', 'Veg Fajitas', 'Paneer Fajita Wrap',
  'Mexican Burrito', 'Bean and Cheese Quesadilla', 'Mexican Rice with Beans',
  'Crunchy Veg Tacos', 'Mexican Sizzler',
])
addMulticuisineItems('mexican', 'Combos', ['breakfast', 'lunch', 'dinner'], [
  'Burrito + Beverage', 'Nachos + Salsa', 'Quesadilla + Mexican Rice', 'Taco Trio Combo',
])

addMulticuisineItems('american', 'Breakfast', ['breakfast'], [
  'Classic Pancakes', 'Chocolate Pancakes', 'Waffles',
  'French Toast (eggless vegetarian preparation)', 'Cheese Toast', 'Hash Browns',
  'Veg Breakfast Sandwich',
])
addMulticuisineItems('american', 'Lunch', ['lunch'], [
  'Classic Veg Burger', 'Cheese Burger', 'Paneer Burger', 'Crispy Veg Burger',
  'Club Sandwich', 'Grilled Cheese Sandwich', 'Veg Sub Sandwich', 'French Fries',
  'Peri Peri Fries', 'Loaded Cheese Fries', 'Onion Rings',
])
addMulticuisineItems('american', 'Dinner', ['dinner'], [
  'Double Cheese Veg Burger', 'Paneer Tikka Burger', 'Mushroom Cheese Burger',
  'Loaded Nacho Fries', 'Mac and Cheese', 'Baked Potato', 'Veg Hot Dog',
  'American Veg Sizzler', 'BBQ Veg Sandwich', 'Cheesy Garlic Bread',
])
addMulticuisineItems('american', 'Combos', ['breakfast', 'lunch', 'dinner'], [
  'Burger + Fries + Beverage', 'Sandwich + Fries', 'Pancakes + Beverage', 'Loaded Fries + Beverage',
])

addMulticuisineItems('chinese', 'Breakfast', ['breakfast'], [
  'Veg Spring Rolls', 'Chinese Veg Sandwich', 'Schezwan Toast', 'Crispy Potato Bites',
])
addMulticuisineItems('chinese', 'Lunch', ['lunch'], [
  'Veg Hakka Noodles', 'Schezwan Noodles', 'Chilli Garlic Noodles', 'Veg Fried Rice',
  'Schezwan Fried Rice', 'Manchurian Fried Rice', 'Veg Manchurian Gravy',
  'Veg Manchurian Dry', 'Chilli Paneer Gravy', 'Chilli Paneer Dry',
  'Veg Spring Rolls', 'Honey Chilli Potato', 'Chinese Bhel',
])
addMulticuisineItems('chinese', 'Dinner', ['dinner'], [
  'Paneer Chilli', 'Veg Manchurian', 'Crispy Corn', 'Chilli Mushroom',
  'Veg Triple Schezwan Rice', 'Burnt Garlic Fried Rice', 'Singapore Noodles',
  'Chilli Garlic Noodles', 'Veg Chowmein', 'Hot Garlic Paneer', 'American Chopsuey',
  'Chinese Sizzler',
])
addMulticuisineItems('chinese', 'Combos', ['breakfast', 'lunch', 'dinner'], [
  'Hakka Noodles + Manchurian', 'Fried Rice + Manchurian', 'Schezwan Rice + Chilli Paneer',
  'Noodles + Spring Rolls', 'Chinese Mini Meal',
])

const multicuisineSeedItems = [...multicuisineItems.values()].map((item) => ({
  id: `seed-multicuisine-${item.subCuisineSlug}-${slugify(item.name)}`,
  name: item.name,
  description: `${item.sections.join(' / ')} — vegetarian ${item.subCuisineSlug} café dish${item.name.startsWith('French Toast') ? ', prepared eggless' : ''}. Price to be confirmed.`,
  price: item.price,
  subCuisineSlug: item.subCuisineSlug,
  categorySlug: item.categorySlug,
  mealPeriodSlugs: [...new Set(item.mealPeriodSlugs)],
}))

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function normalizeName(name) {
  if (/^Lachha Paratha$/i.test(name)) return 'Laccha Paratha'
  return name
}

const mergedNorthIndianItems = new Map()
for (const item of northIndianItems) {
  const name = normalizeName(item.name)
  const key = name.toLowerCase()
  if (mergedNorthIndianItems.has(key)) {
    const existing = mergedNorthIndianItems.get(key)
    existing.mealPeriodSlugs = [...new Set([
      ...existing.mealPeriodSlugs,
      ...item.mealPeriodSlugs,
    ])]
    existing.sections = [...new Set([...existing.sections, item.section])]
    continue
  }

  mergedNorthIndianItems.set(key, {
    ...item,
    name,
    sections: [item.section],
  })
}

const northItems = [...mergedNorthIndianItems.values()].map((item) => ({
  id: `seed-north-${slugify(item.name)}`,
  name: item.name,
  description: `${item.sections.join(' / ')} — vegetarian North Indian café dish.`,
  price: item.price,
  subCuisineSlug: 'north-indian',
  mealPeriodSlugs: item.mealPeriodSlugs,
}))

const mergedSouthIndianItems = new Map()
for (const item of southIndianItems) {
  const key = item.name.toLowerCase()
  if (mergedSouthIndianItems.has(key)) {
    const existing = mergedSouthIndianItems.get(key)
    existing.mealPeriodSlugs = [...new Set([
      ...existing.mealPeriodSlugs,
      ...item.mealPeriodSlugs,
    ])]
    existing.sections = [...new Set([...existing.sections, item.section])]
    continue
  }

  mergedSouthIndianItems.set(key, {
    ...item,
    sections: [item.section],
  })
}

const southItems = [...mergedSouthIndianItems.values()].map((item) => ({
  id: `seed-south-${slugify(item.name)}`,
  name: item.name,
  description: `${item.sections.join(' / ')} — vegetarian South Indian café dish. Price to be confirmed.`,
  price: item.price,
  subCuisineSlug: 'south-indian',
  mealPeriodSlugs: item.mealPeriodSlugs,
}))

const menuItems = [...northItems, ...southItems, ...multicuisineSeedItems]

async function seed() {
  const cuisineIds = new Map()
  for (const cuisine of cuisines) {
    const savedCuisine = await prisma.cuisine.upsert({
      where: { slug: cuisine.slug },
      update: { name: cuisine.name },
      create: cuisine,
    })
    cuisineIds.set(cuisine.slug, savedCuisine.id)
  }

  const subCuisineIds = new Map()
  for (const subCuisine of subCuisines) {
    const savedSubCuisine = await prisma.subCuisine.upsert({
      where: { slug: subCuisine.slug },
      update: {
        name: subCuisine.name,
        cuisineId: cuisineIds.get(subCuisine.cuisineSlug),
      },
      create: {
        name: subCuisine.name,
        slug: subCuisine.slug,
        cuisineId: cuisineIds.get(subCuisine.cuisineSlug),
      },
    })
    subCuisineIds.set(subCuisine.slug, savedSubCuisine.id)
  }

  const categoryIds = new Map()
  for (const category of categories) {
    const savedCategory = await prisma.category.upsert({
      where: {
        cuisineId_slug: {
          cuisineId: cuisineIds.get(category.cuisineSlug),
          slug: category.slug,
        },
      },
      update: { name: category.name },
      create: {
        name: category.name,
        slug: category.slug,
        cuisineId: cuisineIds.get(category.cuisineSlug),
      },
    })
    categoryIds.set(category.slug, savedCategory.id)
  }

  const mealPeriodIds = new Map()
  for (const mealPeriod of mealPeriods) {
    const savedMealPeriod = await prisma.mealPeriod.upsert({
      where: { slug: mealPeriod.slug },
      update: { name: mealPeriod.name },
      create: mealPeriod,
    })
    mealPeriodIds.set(mealPeriod.slug, savedMealPeriod.id)
  }

  const northSubCuisineId = subCuisineIds.get('north-indian')
  const targetNorthIds = new Set(northItems.map((item) => item.id))
  const existingSeedNorthItems = await prisma.menuItem.findMany({
    where: {
      subCuisineId: northSubCuisineId,
      id: { startsWith: 'seed-north-' },
    },
    select: { id: true },
  })

  await prisma.menuItem.deleteMany({
    where: {
      id: {
        in: existingSeedNorthItems
          .map((item) => item.id)
          .filter((id) => !targetNorthIds.has(id)),
      },
    },
  })

  const southSubCuisineId = subCuisineIds.get('south-indian')
  const targetSouthIds = new Set(southItems.map((item) => item.id))
  const existingSeedSouthItems = await prisma.menuItem.findMany({
    where: {
      subCuisineId: southSubCuisineId,
      id: { startsWith: 'seed-south-' },
    },
    select: { id: true },
  })

  await prisma.menuItem.deleteMany({
    where: {
      id: {
        in: existingSeedSouthItems
          .map((item) => item.id)
          .filter((id) => !targetSouthIds.has(id)),
      },
    },
  })

  const targetMulticuisineIds = new Set(multicuisineSeedItems.map((item) => item.id))
  const existingSeedMulticuisineItems = await prisma.menuItem.findMany({
    where: {
      subCuisine: { cuisine: { slug: 'multicuisine' } },
      id: { startsWith: 'seed-multicuisine-' },
    },
    select: { id: true },
  })

  await prisma.menuItem.deleteMany({
    where: {
      id: {
        in: existingSeedMulticuisineItems
          .map((item) => item.id)
          .filter((id) => !targetMulticuisineIds.has(id)),
      },
    },
  })

  for (const item of menuItems) {
    await prisma.menuItem.upsert({
      where: { id: item.id },
      update: {
        name: item.name,
        description: item.description,
        price: item.price,
        subCuisineId: subCuisineIds.get(item.subCuisineSlug),
        categoryId: categoryIds.get(item.categorySlug) ?? null,
        isAvailable: true,
      },
      create: {
        id: item.id,
        name: item.name,
        description: item.description,
        price: item.price,
        subCuisineId: subCuisineIds.get(item.subCuisineSlug),
        categoryId: categoryIds.get(item.categorySlug) ?? null,
      },
    })

    await prisma.menuItemMealPeriod.deleteMany({ where: { menuItemId: item.id } })
    await prisma.menuItemMealPeriod.createMany({
      data: item.mealPeriodSlugs.map((slug) => ({
        menuItemId: item.id,
        mealPeriodId: mealPeriodIds.get(slug),
      })),
    })
  }

  console.log(`Seeded ${northItems.length} North Indian, ${southItems.length} South Indian and ${multicuisineSeedItems.length} Multicuisine menu items.`)
}

try {
  await seed()
} finally {
  await prisma.$disconnect()
}
