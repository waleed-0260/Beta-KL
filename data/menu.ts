// NOTE: No public menu/pricing was available for Beta KL at the time of writing.
// These are illustrative modern-Malaysian dishes in the right style.
// TODO: swap for the real tasting-menu items once available.

export type MenuCategory =
  | "Snacks & Amuse"
  | "Starters"
  | "Small Plates"
  | "Mains"
  | "Desserts"
  | "Cocktails & Drinks";

export type Dish = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
  tags?: ("Popular" | "Vegan" | "Spicy" | "Non-Alcoholic")[];
  featured?: boolean;
};

export const categories: MenuCategory[] = [
  "Snacks & Amuse",
  "Starters",
  "Small Plates",
  "Mains",
  "Desserts",
  "Cocktails & Drinks",
];

export const menu: Dish[] = [
  {
    id: "ikan-bilis-cracker",
    name: "Ikan Bilis & Curry Leaf Cracker",
    description: "House-made anchovy cracker, fried curry leaf, chilli salt",
    price: 22,
    category: "Snacks & Amuse",
    image:
      "https://images.unsplash.com/photo-1526318472351-c75fcf070305?w=800&q=80&auto=format",
  },
  {
    id: "otak-otak-tartlet",
    name: "Otak-Otak Tartlet",
    description: "Grilled spiced fish mousse, banana leaf, coconut cream",
    price: 28,
    category: "Snacks & Amuse",
    image:
      "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=800&q=80&auto=format",
    tags: ["Popular"],
  },
  {
    id: "cured-kampung-egg",
    name: "Cured Kampung Egg, Sambal Belacan Emulsion",
    description: "Soy-cured egg yolk, shrimp paste emulsion, crisp shallot",
    price: 38,
    category: "Starters",
    image:
      "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=800&q=80&auto=format",
    featured: true,
  },
  {
    id: "smoked-duck",
    name: "Smoked Duck, Pickled Local Fruits",
    description: "House-smoked duck breast, pickled rambutan and star fruit",
    price: 42,
    category: "Starters",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80&auto=format",
    tags: ["Popular"],
    featured: true,
  },
  {
    id: "ckt-risotto",
    name: "Char Kuey Teow Risotto",
    description: "Wok-fried carnaroli rice, lap cheong, cockles, bean sprout",
    price: 48,
    category: "Small Plates",
    image:
      "https://images.unsplash.com/photo-1526318472351-c75fcf070305?w=800&q=80&auto=format",
    tags: ["Popular"],
    featured: true,
  },
  {
    id: "rendang-croquette",
    name: "Beef Rendang Croquette",
    description: "Slow-braised rendang, crisp panko shell, pickled cucumber",
    price: 40,
    category: "Small Plates",
    image:
      "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=800&q=80&auto=format",
  },
  {
    id: "sea-bass-assam-pedas",
    name: "Sea Bass, Assam Pedas Reduction",
    description: "Pan-seared sea bass, tamarind chilli reduction, herb oil",
    price: 98,
    category: "Mains",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80&auto=format",
    tags: ["Spicy"],
  },
  {
    id: "short-rib-rendang",
    name: "48-Hour Short Rib Rendang",
    description: "Slow-cooked short rib, toasted coconut, rendang jus",
    price: 118,
    category: "Mains",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80&auto=format",
    tags: ["Popular"],
    featured: true,
  },
  {
    id: "mushroom-turmeric-rice",
    name: "Wild Mushroom & Turmeric Rice",
    description: "Foraged mushrooms, turmeric rice, crisp shallot, herb oil",
    price: 68,
    category: "Mains",
    image:
      "https://images.unsplash.com/photo-1526318472351-c75fcf070305?w=800&q=80&auto=format",
    tags: ["Vegan"],
  },
  {
    id: "gula-melaka-panna-cotta",
    name: "Gula Melaka Panna Cotta",
    description: "Palm sugar panna cotta, coconut tuile, toasted sesame",
    price: 32,
    category: "Desserts",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80&auto=format",
  },
  {
    id: "pandan-chiffon",
    name: "Pandan Chiffon, Coconut Sorbet",
    description: "Pandan chiffon cake, coconut sorbet, candied pandan",
    price: 30,
    category: "Desserts",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80&auto=format",
  },
  {
    id: "beta-old-fashioned",
    name: 'Signature "Beta Old Fashioned"',
    description: "House-infused bourbon, gula melaka, orange bitters",
    price: 58,
    category: "Cocktails & Drinks",
    image:
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80&auto=format",
    tags: ["Popular"],
    featured: true,
  },
  {
    id: "butterfly-pea-spritz",
    name: "Butterfly Pea Spritz",
    description: "Butterfly pea, calamansi, soda, dried flower garnish",
    price: 32,
    category: "Cocktails & Drinks",
    image:
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80&auto=format",
    tags: ["Non-Alcoholic"],
  },
  {
    id: "teh-tarik-espresso-martini",
    name: "Teh Tarik Espresso Martini",
    description: "Espresso, condensed milk, black tea reduction, vodka",
    price: 55,
    category: "Cocktails & Drinks",
    image:
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80&auto=format",
    tags: ["Popular"],
  },
];

export const featuredDishes = menu.filter((d) => d.featured);
