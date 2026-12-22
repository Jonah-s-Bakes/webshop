export const site = {
  name: "Jonah's Bakes",
  tagline: "Home-baked cakes, Filipino breads, and sweet treats",
  description:
    "Jonah's Bakes is a small home bakery making celebration cakes, breads, pastries, and Filipino favourites including ube treats, Spanish bread, puto, and sylvannas.",
  orderEmail: "orders@jonahsbakes.example",
  orderSms: "+15555550100",
  orderSmsDisplay: "+1 (555) 555-0100",
} as const;

export type ProductOption = {
  id: string;
  label: string;
  details: string;
};

export type Product = {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  /** Review-only sample data; not currently rendered on the site. */
  fromPrice: number;
  priceUnit?: string;
  bestSeller: boolean;
  image: string;
  imageAlt: string;
  allergenNote: string;
  optionLabel: string;
  options: ProductOption[];
};

export const cakes: Product[] = [
  {
    slug: "ultimate-ube",
    name: "Ultimate Ube",
    shortDescription: "Fluffy ube sponge layered with creamy ube whipped cream.",
    description:
      "A celebration of Filipino ube in a soft, fluffy sponge layered with light ube whipped cream. Delicately sweet and creamy, this purple ube cake makes a lovely centrepiece for birthdays and family celebrations.",
    fromPrice: 700,
    bestSeller: true,
    image: "/images/products/cake/ultimate-ube.jpg?v=20261222",
    imageAlt: "Purple ube celebration cake layered with fluffy whipped cream",
    allergenNote: "Contains wheat, eggs, and dairy.",
    optionLabel: "Size",
    options: [{ id: "8in", label: '8" round', details: "Serves 16–20" }],
  },
  {
    slug: "yema-cake",
    name: "Yema Cake",
    shortDescription: "Soft vanilla sponge layered and coated with creamy yema custard, topped with grated cheese.",
    description:
      "A beloved Filipino cake made with soft vanilla sponge, rich yema custard, and freshly grated cheese. Sweet, creamy, and gently savoury, it brings a familiar Filipino flavour to birthdays and family gatherings.",
    fromPrice: 600,
    bestSeller: true,
    image: "/images/products/cake/yema-cake.jpg?v=20261222",
    imageAlt: "Filipino yema cake layered and coated with golden yema custard, topped with grated cheese",
    allergenNote: "Please ask Jonah for ingredient and allergen details before ordering.",
    optionLabel: "Size",
    options: [
      { id: "8in", label: '8" round', details: "Serves 16–20" },
    ],
  },
  {
    slug: "pistachio-sansrival",
    name: "Pistachio Sansrival",
    shortDescription: "Crisp pistachio meringue layered with smooth buttercream.",
    description:
      "A pistachio take on the Filipino sans rival, with crisp meringue layers, smooth buttercream, pistachio crumbs, and piped cream. Nutty, creamy, and delicately crisp, it balances rich filling with a light crunch.",
    fromPrice: 700,
    bestSeller: true,
    image: "/images/products/cake/pistachio-sansrival.jpg?v=20261222",
    imageAlt: "Pistachio sans rival cake finished with piped buttercream and pistachio crumbs",
    allergenNote: "Contains pistachios. Please ask Jonah for full ingredient and allergen details before ordering.",
    optionLabel: "Size",
    options: [
      { id: "8in", label: '8" round', details: "Serves 16–20" },
    ],
  },
  {
    slug: "mocha-cake",
    name: "Mocha Cake",
    shortDescription: "Mocha chiffon cake with mocha buttercream.",
    description:
      "Soft mocha chiffon layered and finished with mocha buttercream. Coffee and chocolate flavours come together in a light celebration cake for anyone who enjoys a gentle mocha richness.",
    fromPrice: 750,
    bestSeller: true,
    image: "/images/products/cake/mocha-cake.jpg?v=20261222",
    imageAlt: "Mocha chiffon cake layered and finished with mocha buttercream",
    allergenNote: "Please ask Jonah for ingredient and allergen details before ordering.",
    optionLabel: "Size",
    options: [{ id: "8in", label: '8" round', details: "Ask Jonah about serving size." }],
  },
  {
    slug: "mango-torte",
    name: "Mango Torte",
    shortDescription: "Meringue layered with chocolate, mango whipped cream, and fresh mango.",
    description:
      "Crisp meringue layers meet chocolate, mango whipped cream, and fresh mango cubes in this bright, creamy mango torte. Each slice brings together airy crunch, fruit, and chocolate.",
    fromPrice: 1000,
    bestSeller: false,
    image: "/images/products/cake/mango-torte.jpg?v=20261222",
    imageAlt: "Mango torte cake layered with chocolate, mango whipped cream, and fresh mango",
    allergenNote: "Please ask Jonah for ingredient and allergen details before ordering.",
    optionLabel: "Size",
    options: [{ id: "8in", label: '8" round', details: "Ask Jonah about serving size." }],
  },
  {
    slug: "mango-shortcake",
    name: "Mango Shortcake",
    shortDescription: "Mango shortcake with a mango whipped cream filling and fresh mango.",
    description:
      "A soft mango shortcake filled with mango whipped cream and fresh mango. Light, fruity, and made for sharing at a celebration or as a sweet treat.",
    fromPrice: 520,
    bestSeller: false,
    image: "/images/products/cake/mango-shortcake.jpg?v=20261222",
    imageAlt: "Mango shortcake with a mango whipped cream filling and fresh mango",
    allergenNote: "Please ask Jonah for ingredient and allergen details before ordering.",
    optionLabel: "Size",
    options: [{ id: "8in", label: '8" round', details: "Ask Jonah about serving size." }],
  },
  {
    slug: "biscoff-buttercake",
    name: "Biscoff Buttercake",
    shortDescription: "A tender buttercake with Biscoff buttercream and cookie crumbs.",
    description:
      "A tender Biscoff buttercake filled with Biscoff buttercream and finished with cookie crumbs. Warm caramelised spice and a soft crumb make this a comforting choice for dessert or a celebration.",
    fromPrice: 520,
    bestSeller: false,
    image: "/images/products/cake/biscoff-buttercake.jpg?v=20261222",
    imageAlt: "Biscoff buttercake with a biscoff buttercream filling and biscoff crumbs",
    allergenNote: "Please ask Jonah for ingredient and allergen details before ordering.",
    optionLabel: "Size",
    options: [{ id: "8in", label: '8" round', details: "Ask Jonah about serving size." }],
  },
  {
    slug: "red-velvet-cake",
    name: "Red Velvet Cake",
    shortDescription: "Soft red velvet cake with classic cocoa flavour.",
    description:
      "A soft red velvet cake with its familiar cocoa notes and rich colour, made for birthdays and other celebrations. Its tender crumb makes a striking centrepiece for a shared table.",
    fromPrice: 680,
    bestSeller: false,
    image: "/images/product-placeholder.svg?v=20261222",
    imageAlt: "",
    allergenNote: "Please ask Jonah for ingredient and allergen details before ordering.",
    optionLabel: "Size",
    options: [{ id: "8in", label: '8" round', details: "Ask Jonah about serving size." }],
  },
  {
    slug: "creme-brulee-cake",
    name: "Creme Brulee Cake",
    shortDescription: "Vanilla chiffon cake inspired by crème brûlée.",
    description:
      "Soft vanilla chiffon inspired by crème brûlée, with a delicate vanilla flavour and a smooth, creamy finish. A gentle choice for anyone who enjoys classic custard-inspired desserts.",
    fromPrice: 450,
    bestSeller: false,
    image: "/images/product-placeholder.svg?v=20261222",
    imageAlt: "",
    allergenNote: "Please ask Jonah for ingredient and allergen details before ordering.",
    optionLabel: "Size",
    options: [{ id: "8in", label: '8" round', details: "Ask Jonah about serving size." }],
  },
  {
    slug: "chocolate-bavarian",
    name: "Chocolate Bavarian",
    shortDescription: "Chocolate cake layered with Bavarian filling and topped with chocolate ganache.",
    description:
      "Layers of chocolate cake and smooth Bavarian cream finished with glossy chocolate ganache. Rich chocolate and a cool, creamy centre make this a satisfying celebration cake.",
    fromPrice: 680,
    bestSeller: false,
    image: "/images/product-placeholder.svg?v=20261222",
    imageAlt: "",
    allergenNote: "Please ask Jonah for ingredient and allergen details before ordering.",
    optionLabel: "Size",
    options: [{ id: "8in", label: '8" round', details: "Ask Jonah about serving size." }],
  },
  {
    slug: "triple-chocolate-mousse",
    name: "Triple Chocolate Mousse",
    shortDescription: "Milk, white, and dark chocolate mousse layers.",
    description:
      "Three smooth mousse layers bring together milk, white, and dark chocolate in one rich celebration cake. Each layer adds its own sweetness and depth for a full chocolate finish.",
    fromPrice: 830,
    bestSeller: false,
    image: "/images/product-placeholder.svg?v=20261222",
    imageAlt: "",
    allergenNote: "Please ask Jonah for ingredient and allergen details before ordering.",
    optionLabel: "Size",
    options: [{ id: "8in", label: '8" round', details: "Ask Jonah about serving size." }],
  },
  {
    slug: "chocolate-tub-cake",
    name: "Chocolate Tub Cake",
    shortDescription: "Moist chocolate cake with a chocolate ganache glaze, served in a tub.",
    description:
      "Moist chocolate cake topped with a smooth chocolate ganache glaze and served in a tub. A rich, easy-to-enjoy chocolate dessert for a personal treat or a casual get-together.",
    fromPrice: 520,
    bestSeller: false,
    image: "/images/product-placeholder.svg?v=20261222",
    imageAlt: "",
    allergenNote: "Please ask Jonah for ingredient and allergen details before ordering.",
    optionLabel: "Size",
    options: [{ id: "8in", label: '8" round', details: "Ask Jonah about serving size." }],
  },
];

export const breadAndPastries: Product[] = [
  {
    slug: "pandesal",
    name: "Pandesal",
    shortDescription: "Soft Filipino bread rolls with a lightly sweet finish.",
    description:
      "A Filipino bakery staple, pandesal are soft, lightly sweet bread rolls with a tender, fluffy centre and a delicate golden crust. Enjoy them warm for breakfast or merienda, on their own or with your favourite spread.",
    fromPrice: 120,
    priceUnit: "12 pcs",
    bestSeller: false,
    image: "/images/products/bread/pandesal.jpg?v=20261222",
    imageAlt: "Soft Filipino pandesal rolls with a lightly sweet finish",
    allergenNote: "Please ask Jonah for ingredient and allergen details before ordering.",
    optionLabel: "Pack",
    options: [{ id: "12pcs", label: "12 pieces", details: "One pack" }],
  },
  {
    slug: "spanish-bread",
    name: "Spanish Bread",
    shortDescription: "Soft Filipino rolls with a sweet, buttery filling.",
    description:
      "Soft, golden Filipino bakery rolls filled with a sweet, buttery crumb that makes every bite tender and comforting. Spanish bread is a much-loved merienda treat, especially alongside coffee or tea.",
    fromPrice: 250,
    priceUnit: "10 pcs",
    bestSeller: false,
    image: "/images/products/bread/spanish-bread.jpg?v=20261222",
    imageAlt: "Soft Filipino Spanish bread rolls with a sweet, buttery filling",
    allergenNote: "Please ask Jonah for ingredient and allergen details before ordering.",
    optionLabel: "Pack",
    options: [{ id: "10pcs", label: "10 pieces", details: "One pack" }],
  },
  {
    slug: "cheese-buns",
    name: "Cheese Buns",
    shortDescription: "Tender golden buns with a savoury cheese flavour.",
    description:
      "Soft, tender buns baked to a golden finish with savoury cheese flavour. Enjoy these satisfying little breads warm as a snack or add them to a brunch table.",
    fromPrice: 150,
    priceUnit: "6 pcs",
    bestSeller: false,
    image: "/images/products/bread/cheese-buns.jpg?v=20261222",
    imageAlt: "Tender buns with savoury cheese flavour",
    allergenNote: "Please ask Jonah for ingredient and allergen details before ordering.",
    optionLabel: "Pack",
    options: [{ id: "6pcs", label: "6 pieces", details: "One pack" }],
  },
  {
    slug: "oreo-buns",
    name: "Oreo Buns",
    shortDescription: "Sweet, soft buns with chocolate cookie pieces.",
    description:
      "A soft, sweet bun paired with the familiar chocolatey crunch of Oreo cookie pieces. These playful bakery treats bring together fluffy bread and a cookie-inspired finish for an easy dessert or afternoon snack.",
    fromPrice: 360,
    priceUnit: "6 pcs",
    bestSeller: false,
    image: "/images/product-placeholder.svg?v=20261222",
    imageAlt: "",
    allergenNote: "Please ask Jonah for ingredient and allergen details before ordering.",
    optionLabel: "Pack",
    options: [{ id: "6pcs", label: "6 pieces", details: "One pack" }],
  },
  {
    slug: "sylvannas",
    name: "Sylvannas",
    shortDescription: "Chilled Filipino dessert sandwiches with crisp wafers and cream.",
    description:
      "A classic Filipino frozen dessert, sylvannas pair crisp, delicate meringue wafers with a smooth, creamy filling and a fine crumb coating. Serve chilled for a cool, rich treat with a light crunch.",
    fromPrice: 250,
    priceUnit: "6 pcs",
    bestSeller: false,
    image: "/images/product-placeholder.svg?v=20261222",
    imageAlt: "",
    allergenNote: "Please ask Jonah for ingredient and allergen details before ordering.",
    optionLabel: "Pack",
    options: [{ id: "6pcs", label: "6 pieces", details: "One pack" }],
  },
  {
    slug: "puto",
    name: "Puto",
    shortDescription: "Soft, mildly sweet Filipino steamed rice cakes.",
    description:
      "Puto are soft, gently sweet Filipino steamed rice cakes with a tender, delicate crumb. Their mild flavour makes them a lovely snack or a familiar side for savoury dishes and family gatherings.",
    fromPrice: 240,
    priceUnit: "24 pcs",
    bestSeller: false,
    image: "/images/product-placeholder.svg?v=20261222",
    imageAlt: "",
    allergenNote: "Please ask Jonah for ingredient and allergen details before ordering.",
    optionLabel: "Pack",
    options: [{ id: "24pcs", label: "24 pieces", details: "One pack" }],
  },
];

export const products = [...cakes, ...breadAndPastries];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("nb-NO", {
    style: "currency",
    currency: "NOK",
    minimumFractionDigits: 0,
  }).format(amount);
}
