/*
  CAFE 3D menu data
  Items and prices were transcribed from the menu photographs supplied for this project.
  Please verify the unclear spellings and current prices with the café before publishing.
*/

const menuSections = [
  {
    category: "Beverages",
    items: [
      { name: "Kit-Kat Shake", price: "50" },
      { name: "Kit-Kat Shake with Crush", price: "60" },
      { name: "Café 3D Kukkayee", price: "70", verify: true },
      { name: "Cold Coffee", price: "40" },
      { name: "Cold Coffee with Ice Cream", price: "60" },
      { name: "Mocha Cold Coffee", price: "50" },
      { name: "Mocha Cold Coffee with Ice Cream", price: "70" }
    ]
  },
  {
    category: "Mocktails",
    items: [
      { name: "Fresh Lime Soda / Water", price: "40" },
      { name: "Ginger Lime Soda", price: "50" },
      { name: "Virgin Mojito", price: "60" },
      { name: "Green Apple Mojito", price: "60" },
      { name: "Mango Mojito", price: "60" },
      { name: "Mango Mint Margherita", price: "60", verify: true },
      { name: "Orange Mint", price: "60" },
      { name: "Blue Ocean", price: "60" },
      { name: "Orange Strawberry Spritzer", price: "60" }
    ]
  },
  {
    category: "Shakes",
    note: "Ice cream can be added for ₹20 extra, as noted on the supplied menu.",
    items: [
      { name: "Chocolate Shake", price: "60" },
      { name: "Dark Chocolate", price: "70" },
      { name: "Oreo Crush", price: "60" },
      { name: "Alphonso Mango Shake", price: "60" },
      { name: "Strawberry Shake", price: "60" },
      { name: "Cookie Cream", price: "60" },
      { name: "Ice Cream Shake", price: "60" },
      { name: "Dark Fantasy", price: "70" }
    ]
  },
  {
    category: "Appetizers",
    items: [
      { name: "Cheese Chilly Toast", price: "70" },
      { name: "Garlic Bread with Cheese (4 pcs.)", price: "90" },
      { name: "Garlic Bread Spicy Supreme (4 pcs.)", price: "90" },
      { name: "Veg. Cheese Ball (8 pcs.)", price: "90" },
      { name: "Paneer Crispy Italian", price: "160" },
      { name: "Continental Veg. Platter", price: "210" },
      { name: "Cheese Samosa (6 pcs.)", price: "80" },
      { name: "Veg. Italian Cheese Tortilla", price: "90" },
      { name: "Veg. Cheese Chilly Toast", price: "120", verify: true },
      { name: "Veg. Schezwan (4 pcs.)", price: "120", verify: true },
      { name: "Veg. Italian Cheese Tortilla", price: "90", verify: true },
      { name: "Garlic Bread Chicken Supreme (4 pcs.)", price: "120" },
      { name: "Supreme (4 pcs.)", price: "100", verify: true },
      { name: "Chicken Cheese Tortilla", price: "120" },
      { name: "Italian Chicken Cheese Tortilla", price: "90" },
      { name: "Chicken Popcorn (12 pcs.)", price: "90" },
      { name: "Crispy Nuggets (6 pcs.)", price: "150" },
      { name: "Crispy Italian Fried Chicken (10 pcs.)", price: "160" },
      { name: "Crispy Chicken Leg (6 pcs.)", price: "160" },
      { name: "Chicken Seekh Kabab Cheesy Stick", price: "230" },
      { name: "Continental Chicken Platter", price: "160" },
      { name: "Chicken Hot & Spicy Strips", price: "200" },
      { name: "Crispy Fried Chicken Tender", price: "200" }
    ]
  },
  {
    category: "Pizza",
    note: "Extra cheese is listed at ₹30. Cheese burst is listed at ₹30 extra.",
    items: [
      { name: "Veg. Classic Cheese Pizza", price: "80" },
      { name: "Margherita", price: "100" },
      { name: "Sweet Corn Pizza", price: "110" },
      { name: "Double Cheese", price: "120" },
      { name: "Spicy Veggy", price: "110" },
      { name: "Veggy Lover", price: "120" },
      { name: "Paneer Feast", price: "120" },
      { name: "Cheese Ball Pizza", price: "160" },
      { name: "Paneer Tikka Makhani", price: "150" },
      { name: "Veg. Kabab Cheese Pizza", price: "150" },
      { name: "Kadhai Paneer", price: "160" },
      { name: "Peri Peri Paneer", price: "160" },
      { name: "Veg. Exotica", price: "160" },
      { name: "Veg. Supreme", price: "170" },
      { name: "Mushroom Pizza", price: "150" },
      { name: "Mushroom & Corn Pizza", price: "160" },
      { name: "Zesti Chicken", price: "120" },
      { name: "Peri Peri Chicken Pizza", price: "150" },
      { name: "Double Cheese Chicken", price: "140" },
      { name: "Hot & Spicy Chicken", price: "150" },
      { name: "Kadhai Chicken", price: "160" },
      { name: "Chicken Kabab Pizza", price: "160" },
      { name: "Chicken Tikka Masala", price: "160" },
      { name: "Italian Chicken Pizza", price: "160" },
      { name: "Royal Chicken Supreme", price: "200" },
      { name: "Café 3D Special Pizza", price: "200" }
    ]
  },
  {
    category: "Sandwiches",
    items: [
      { name: "Veg. Chocolate Sandwich", price: "50" },
      { name: "Veg. Sandwich", price: "30" },
      { name: "Toast Sandwich", price: "40" },
      { name: "Masala Grilled Sandwich", price: "70" },
      { name: "Masala Cheese Grilled Sandwich", price: "90" },
      { name: "Veg. Cheese Grilled Sandwich", price: "70" },
      { name: "Paneer Grilled Sandwich", price: "90" },
      { name: "3D Special Veg. Sandwich", price: "110" },
      { name: "3D Special Veg. Cheese Sandwich", price: "130" },
      { name: "Omelette Sandwich", price: "60" },
      { name: "Chicken Grilled Sandwich", price: "80" },
      { name: "Chicken Cheese Grilled Sandwich", price: "100" },
      { name: "Chicken Italian Sandwich", price: "90" },
      { name: "Chicken Italian Cheese Sandwich", price: "110" },
      { name: "3D Special Chicken Cheese Sandwich", price: "140" },
      { name: "Ham Chicken Grilled Sandwich", price: "150" },
      { name: "Salami Chicken Grilled Sandwich", price: "150" },
      { name: "Chicken Ham Omelette Sandwich", price: "150" },
      { name: "Salami Chicken Omelette Sandwich", price: "170" }
    ]
  },
  {
    category: "Burgers",
    note: "Add cheese for ₹20 extra, as noted on the supplied menu.",
    items: [
      { name: "Aloo Tikki Burger", price: "40" },
      { name: "Schezwan Aloo Tikki Burger", price: "50" },
      { name: "Veg. Hub Chilly Burger", price: "60" },
      { name: "Classic Veg. Burger", price: "70" },
      { name: "Schezwan Veg. Burger", price: "80" },
      { name: "Veg. Caprese Cheese Burger", price: "90" },
      { name: "Veg. French Fries Burger", price: "90" },
      { name: "Crispy Spicy Veg. Burger", price: "90" },
      { name: "Paneer Grilled Burger", price: "100" },
      { name: "Bahubali Veggie Burger", price: "120" },
      { name: "Bahubali Cheese Veggie Burger", price: "140" },
      { name: "Classic Chicken Burger", price: "80" },
      { name: "Schezwan Chicken Burger", price: "90" },
      { name: "Chicken & Omelette Burger", price: "100" },
      { name: "Chicken Caprese Cheese Burger", price: "110" },
      { name: "Crispy Spicy Chicken Burger", price: "110" },
      { name: "Chicken Zinger Burger", price: "100" },
      { name: "Chicken French Fries Burger", price: "140" }
    ]
  },
  {
    category: "Shawarma",
    items: [
      { name: "Veg. Manchurian Shawarma", price: "60" },
      { name: "Paneer Pahadi Shawarma", price: "80" },
      { name: "Paneer Tikka Shawarma", price: "70" },
      { name: "Peri Peri Paneer Shawarma", price: "80" },
      { name: "Pahadi Chicken Shawarma", price: "80" },
      { name: "Chicken Kabab Shawarma", price: "100" },
      { name: "Chicken Malai Tikka Shawarma", price: "100" }
    ]
  },
  {
    category: "Maggie & Pasta",
    items: [
      { name: "Veg. Cheesy Masala Maggie", price: "100" },
      { name: "Veg. Manchurian Maggie", price: "100" },
      { name: "Exotic Vegetable Maggie", price: "100" },
      { name: "Creme Pasta with Garlic Bread", price: "170" },
      { name: "Creme Mushroom Pasta with Garlic Bread", price: "170" },
      { name: "Garlic Bread", price: "70", verify: true },
      { name: "Red Sauce Pasta with Garlic Bread", price: "150" },
      { name: "Chicken Tandoori Masala Maggie", price: "150" },
      { name: "Chicken Cheesy Masala Maggie", price: "150" },
      { name: "Creme Chicken Pasta with Garlic Bread", price: "170" },
      { name: "Chicken Red Sauce Pasta with Garlic Bread", price: "170" }
    ]
  },
  {
    category: "Wraps",
    items: [
      { name: "Veg. Classic Veggie Wrap", price: "50" },
      { name: "Special Veg. Wrap", price: "60" },
      { name: "Veggie Cheesy Wrap", price: "70" },
      { name: "Special Veg. Cheesy Wrap", price: "80" },
      { name: "Spicy Paneer Wrap", price: "90" },
      { name: "Spicy Paneer Cheese Wrap", price: "100" },
      { name: "Omelette Mayo Wrap", price: "60" },
      { name: "Chicken Kabab Wrap", price: "90" },
      { name: "Crispy Chicken Wrap", price: "90" },
      { name: "Chicken Nugget Wrap", price: "100" },
      { name: "Crispy Chicken Cheese Wrap", price: "110" }
    ]
  },
  {
    category: "Hot Dogs",
    items: [
      { name: "Veg. American Hot Dog", price: "60" },
      { name: "Veg. Cheese Hot Dog", price: "70" },
      { name: "Veg. Cheese American Hot Dog", price: "80" },
      { name: "Veg. Café 3D Special Hot Dog", price: "110" },
      { name: "Classic Veg. Cheese Ball Hot Dog", price: "100" },
      { name: "Grilled Paneer Hot Dog", price: "100" },
      { name: "Spicy Paneer Hot Dog", price: "100" },
      { name: "Chicken Chinese Hot Dog", price: "50" },
      { name: "Classic Chicken Hot Dog", price: "90" },
      { name: "Chicken Cheese Hot Dog", price: "100" }
    ]
  },
  {
    category: "French Fries",
    items: [
      { name: "Veg. Classic French Fries", price: "70" },
      { name: "Masala French Fries", price: "80" },
      { name: "Peri Peri French Fries", price: "90" },
      { name: "Mayo French Fries", price: "100" },
      { name: "Cheesy French Fries", price: "120" },
      { name: "Peri Peri Cheesy French Fries", price: "120" },
      { name: "Double Cheese French Fries", price: "130" },
      { name: "Jalapeno Cheesy Cheese Ball Fries", price: "150" },
      { name: "Chicken Tandoori French Fries", price: "150" },
      { name: "Chicken Jalapeno Cheesy Fries", price: "150" },
      { name: "Peri Peri Mayo Chicken Fries", price: "150" },
      { name: "Peri Peri Cheesy Chicken Fries", price: "150" },
      { name: "Crispy Chicken Cheese Fries", price: "150" },
      { name: "Chicken Kabab Cheese Fries", price: "150" },
      { name: "Chicken Popcorn Cheese Fries", price: "150" }
    ]
  },
  {
    category: "Noodles",
    items: [
      { name: "Veg. Fried Noodles", price: "80 / 140", size: "Half / Full" },
      { name: "Veg. Hakka Noodles", price: "80 / 140", size: "Half / Full" },
      { name: "Veg. Singapore Noodles", price: "100 / 160", size: "Half / Full" },
      { name: "Veg. Schezwan Noodles", price: "100 / 160", size: "Half / Full" },
      { name: "Veg. Hong Kong Noodles", price: "100 / 160", size: "Half / Full" },
      { name: "Veg. Manchurian Noodles", price: "120 / 180", size: "Half / Full" },
      { name: "Egg Fried Noodles", price: "80 / 140", size: "Half / Full" },
      { name: "Egg Schezwan Noodles", price: "90 / 150", size: "Half / Full" },
      { name: "Chicken Fried Noodles", price: "100 / 160", size: "Half / Full" },
      { name: "Chicken Hakka Noodles", price: "100 / 160", size: "Half / Full" },
      { name: "Chicken Schezwan Noodles", price: "110 / 170", size: "Half / Full" }
    ]
  },
  {
    category: "Rice",
    items: [
      { name: "Veg. Fried Rice", price: "80 / 140", size: "Half / Full" },
      { name: "Veg. Schezwan Rice", price: "100 / 160", size: "Half / Full" },
      { name: "Veg. Singapore Rice", price: "100 / 160", size: "Half / Full" },
      { name: "Egg Fried Rice", price: "80 / 140", size: "Half / Full" },
      { name: "Egg Schezwan Rice", price: "90 / 150", size: "Half / Full" },
      { name: "Chicken Fried Rice", price: "100 / 160", size: "Half / Full" },
      { name: "Chicken Schezwan Fried Rice", price: "110 / 170", size: "Half / Full" }
    ]
  }
];

// Convert the category arrays into one array of menu item objects for searching and filtering.
const menuItems = menuSections.flatMap((section) =>
  section.items.map((item) => ({
    ...item,
    category: section.category,
    sectionNote: section.note || ""
  }))
);
