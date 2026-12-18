type Dish = {
  name: string;
  course: "Savory" | "Sweet";
  note: string;
};

export const ramadanDishes: Dish[] = [
  {
    name: "Chipotle Chapli Kabob Burger",
    course: "Savory",
    note: "Late-night breakfast in Pilsen. Maryam layered a Pakistani kabob with an egg and a hash brown, then brought in the smoky heat of chipotle.",
  },
  {
    name: "Chicken Panini with Salsa Verde",
    course: "Savory",
    note: "A family chicken recipe tucked into a warm panini with melted cheese and a bright spoonful of salsa verde.",
  },
  {
    name: "Dubai Chocolate Toast",
    course: "Sweet",
    note: "For a sweet end to the evening, guests could pair their café drinks with chocolate toast or go for the churro halwa.",
  },
  {
    name: "Churro Halwa",
    course: "Sweet",
    note: "A local maker in Pilsen supplied the churros. Pieces of the fried pastry went into halwa, a soft South Asian semolina pudding.",
  },
];
