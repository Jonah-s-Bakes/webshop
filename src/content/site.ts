export const site = {
  name: "Jonah's Bakes",
  tagline: "Celebration cakes made to order",
  description:
    "Sample brochure site for Jonah's Bakes. Browse cakes and place orders by email or SMS — no online checkout yet.",
  email: "orders@jonahsbakes.example",
  sms: "+15555550100",
  smsDisplay: "+1 (555) 555-0100",
  sampleNotice:
    "Sample preview — menu, prices, email, and SMS number are placeholders, not live shop details.",
  hours: [
    { day: "Tuesday – Friday", time: "10:00 AM – 5:00 PM" },
    { day: "Saturday", time: "9:00 AM – 3:00 PM" },
    { day: "Sunday – Monday", time: "Closed" },
  ],
  locationNote: "Pickup by arrangement · Sample city details only",
  about: {
    headline: "Small-batch cakes for the days that matter",
    body: "Jonah's Bakes is a sample bakery story for this preview. In the finished shop, this page will share how cakes are made, lead times, and what to expect when you order by email or text.",
    promise:
      "Every cake on this site is display-only for now. When you are ready, email or SMS with the cake name, size, and date you need.",
  },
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
      "A celebration of the beloved Filipino ube flavor. Made with soft, fluffy ube sponge and generously layered with light, airy whipped cream. Delicately sweet, creamy, and full of rich ube goodness. A perfect centerpiece for birthdays, special occasions, and every sweet celebration.",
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
      "A beloved Filipino classic made with soft, fluffy vanilla sponge, generously layered and covered with rich, velvety yema custard. Finished with a generous topping of freshly grated cheese, bringing together the perfect balance of sweet, creamy, and slightly savory flavors. A delicious treat for birthdays, family gatherings, and every special occasion.",
    fromPrice: 600,
    bestSeller: true,
    image: "/images/products/cake/yema-cake.jpg?v=20261222",
    imageAlt: "Filipino yema cake layered and coated with golden yema custard, topped with grated cheese",
    allergenNote: "Contains wheat, eggs, and dairy. Sample allergen note only.",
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
      "Inspired by the Filipino sans rival, this cake layers crisp pistachio meringue with smooth buttercream and finishes with pistachio crumbs and piped cream. Nutty, creamy, and delicately crisp.",
    fromPrice: 700,
    bestSeller: true,
    image: "/images/products/cake/pistachio-sansrival.jpg?v=20261222",
    imageAlt: "Pistachio sans rival cake finished with piped buttercream and pistachio crumbs",
    allergenNote: "Contains pistachios (tree nuts), eggs, and dairy. Sample allergen note only.",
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
      "Mocha chiffon cake layered and finished with mocha buttercream. Light, soft, and full of coffee and chocolate flavor.",
    fromPrice: 750,
    bestSeller: true,
    image: "/images/products/cake/mocha-cake.jpg?v=20261222",
    imageAlt: "Mocha chiffon cake layered and finished with mocha buttercream",
    allergenNote: "Allergen information to be confirmed.",
    optionLabel: "Size",
    options: [{ id: "8in", label: '8" round', details: "Confirm serving size when ordering" }],
  },
  {
    slug: "mango-torte",
    name: "Mango Torte",
    shortDescription: "Meringue layered with chocolate, mango whipped cream, and fresh mango.",
    description:
      "Crisp meringue layers with chocolate, mango whipped cream, and fresh mango cubes.",
    fromPrice: 1000,
    bestSeller: false,
    image: "/images/products/cake/mango-torte.jpg?v=20261222",
    imageAlt: "Mango torte cake layered with chocolate, mango whipped cream, and fresh mango",
    allergenNote: "Allergen information to be confirmed.",
    optionLabel: "Size",
    options: [{ id: "8in", label: '8" round', details: "Confirm serving size when ordering" }],
  },
  {
    slug: "mango-shortcake",
    name: "Mango Shortcake",
    shortDescription: "Mango shortcake with a mango whipped cream filling and fresh mango.",
    description:
      "Mango shortcake with a mango whipped cream filling and fresh mango.",
    fromPrice: 520,
    bestSeller: false,
    image: "/images/products/cake/mango-shortcake.jpg?v=20261222",
    imageAlt: "Mango shortcake with a mango whipped cream filling and fresh mango",
    allergenNote: "Allergen information to be confirmed.",
    optionLabel: "Size",
    options: [{ id: "8in", label: '8" round', details: "Confirm serving size when ordering" }],
  },
  {
    slug: "biscoff-buttercake",
    name: "Biscoff Buttercake",
    shortDescription: "Biscoff buttercake with a biscoff buttercream filling and biscoff crumbs.",
    description:
      "Biscoff buttercake with a biscoff buttercream filling and biscoff crumbs.",
    fromPrice: 520,
    bestSeller: false,
    image: "/images/products/cake/biscoff-buttercake.jpg?v=20261222",
    imageAlt: "Biscoff buttercake with a biscoff buttercream filling and biscoff crumbs",
    allergenNote: "Allergen information to be confirmed.",
    optionLabel: "Size",
    options: [{ id: "8in", label: '8" round', details: "Confirm serving size when ordering" }],
  },
  {
    slug: "red-velvet-cake",
    name: "Red Velvet Cake",
    shortDescription: "Soft red velvet cake with a classic cocoa flavor.",
    description:
      "A soft, tender red velvet cake with its signature cocoa flavor, made for birthdays and other celebrations.",
    fromPrice: 680,
    bestSeller: false,
    image: "/images/celebration-vanilla.svg?v=20261222",
    imageAlt: "Placeholder image for Red Velvet Cake",
    allergenNote: "Allergen information to be confirmed.",
    optionLabel: "Size",
    options: [{ id: "8in", label: '8" round', details: "Confirm serving size when ordering" }],
  },
  {
    slug: "creme-brulee-cake",
    name: "Creme Brulee Cake",
    shortDescription: "Vanilla chiffon cake inspired by crème brûlée.",
    description:
      "Soft vanilla chiffon with a delicate flavor inspired by classic crème brûlée.",
    fromPrice: 450,
    bestSeller: false,
    image: "/images/lemon-butter.svg?v=20261222",
    imageAlt: "Placeholder image for Creme Brulee Cake",
    allergenNote: "Allergen information to be confirmed.",
    optionLabel: "Size",
    options: [{ id: "8in", label: '8" round', details: "Confirm serving size when ordering" }],
  },
  {
    slug: "chocolate-bavarian",
    name: "Chocolate Bavarian",
    shortDescription: "Chocolate cake layered with Bavarian filling and topped with chocolate ganache.",
    description:
      "Layers of chocolate cake and smooth Bavarian filling, finished with a glossy chocolate ganache topping.",
    fromPrice: 680,
    bestSeller: false,
    image: "/images/cookie-cake.svg?v=20261222",
    imageAlt: "Placeholder image for Chocolate Bavarian Cake",
    allergenNote: "Allergen information to be confirmed.",
    optionLabel: "Size",
    options: [{ id: "8in", label: '8" round', details: "Confirm serving size when ordering" }],
  },
  {
    slug: "triple-chocolate-mousse",
    name: "Triple Chocolate Mousse",
    shortDescription: "Milk, white, and dark chocolate mousse layers.",
    description:
      "Three smooth mousse layers made with milk, white, and dark chocolate, stacked into one rich celebration cake.",
    fromPrice: 830,
    bestSeller: false,
    image: "/images/dark-chocolate.svg?v=20261222",
    imageAlt: "Placeholder image for Triple Chocolate Mousse Cake",
    allergenNote: "Allergen information to be confirmed.",
    optionLabel: "Size",
    options: [{ id: "8in", label: '8" round', details: "Confirm serving size when ordering" }],
  },
  {
    slug: "chocolate-tub-cake",
    name: "Chocolate Tub Cake",
    shortDescription: "Moist chocolate cake with a chocolate ganache glaze, served in a tub.",
    description:
      "Moist chocolate cake topped with a smooth chocolate ganache glaze and packed in a tub.",
    fromPrice: 520,
    bestSeller: false,
    image: "/images/dozen-cupcakes.svg?v=20261222",
    imageAlt: "Placeholder image for Chocolate Tub Cake",
    allergenNote: "Allergen information to be confirmed.",
    optionLabel: "Size",
    options: [{ id: "8in", label: '8" round', details: "Confirm serving size when ordering" }],
  },
];

export const breadAndPastries: Product[] = [
  {
    slug: "pandesal",
    name: "Pandesal",
    shortDescription: "A dozen soft Filipino bread rolls with a lightly sweet finish.",
    description:
      "A Filipino bakery staple, pandesal are soft, lightly sweet bread rolls with a tender, fluffy center and a delicate golden crust. Enjoy them warm for breakfast or merienda, on their own or with your favorite spread. This pack includes 12 pieces.",
    fromPrice: 120,
    priceUnit: "12 pcs",
    bestSeller: false,
    image: "/images/products/bread/pandesal.jpg?v=20261222",
    imageAlt: "A dozen soft Filipino bread rolls with a lightly sweet finish",
    allergenNote: "Allergen information to be confirmed.",
    optionLabel: "Pack",
    options: [{ id: "12pcs", label: "12 pieces", details: "One pack" }],
  },
  {
    slug: "spanish-bread",
    name: "Spanish Bread",
    shortDescription: "Ten soft Filipino rolls with a sweet, buttery filling.",
    description:
      "Soft, golden Filipino bakery rolls filled with a sweet, buttery crumb that makes every bite tender and comforting. Spanish bread is a much-loved merienda treat, especially alongside coffee or tea. This pack includes 10 pieces.",
    fromPrice: 250,
    priceUnit: "10 pcs",
    bestSeller: false,
    image: "/images/products/bread/spanish-bread.jpg?v=20261222",
    imageAlt: "Ten soft Filipino rolls with a sweet, buttery filling",
    allergenNote: "Allergen information to be confirmed.",
    optionLabel: "Pack",
    options: [{ id: "10pcs", label: "10 pieces", details: "One pack" }],
  },
  {
    slug: "cheese-buns",
    name: "Cheese Buns",
    shortDescription: "Six tender buns with a savory cheese flavor.",
    description:
      "Soft, tender buns baked to a golden finish and filled with savory cheese flavor. These satisfying little breads are easy to share as a snack, add to a brunch table, or enjoy warm from the oven. This pack includes 6 pieces.",
    fromPrice: 150,
    priceUnit: "6 pcs",
    bestSeller: false,
    image: "/images/products/bread/cheese-buns.jpg?v=20261222",
    imageAlt: "Six tender buns with a savory cheese flavor",
    allergenNote: "Allergen information to be confirmed.",
    optionLabel: "Pack",
    options: [{ id: "6pcs", label: "6 pieces", details: "One pack" }],
  },
  {
    slug: "oreo-buns",
    name: "Oreo Buns",
    shortDescription: "Six sweet buns with chocolate cookie pieces.",
    description:
      "A soft, sweet bun paired with the familiar chocolatey crunch of Oreo cookie pieces. These playful bakery treats bring together a fluffy bread texture and a cookie-inspired finish for an easy dessert or afternoon snack. This pack includes 6 pieces.",
    fromPrice: 360,
    priceUnit: "6 pcs",
    bestSeller: false,
    image: "/images/cookie-cake.svg?v=20261222",
    imageAlt: "Placeholder image for Oreo Buns",
    allergenNote: "Allergen information to be confirmed.",
    optionLabel: "Pack",
    options: [{ id: "6pcs", label: "6 pieces", details: "One pack" }],
  },
  {
    slug: "sylvannas",
    name: "Sylvannas",
    shortDescription: "Six chilled Filipino dessert sandwiches with crisp wafers and cream.",
    description:
      "A classic Filipino frozen dessert, Sylvannas pair crisp, delicate meringue wafers with a smooth, creamy filling and a fine crumb coating. Serve chilled for a cool, rich treat with a light crunch. This pack includes 6 pieces.",
    fromPrice: 250,
    priceUnit: "6 pcs",
    bestSeller: false,
    image: "/images/strawberry-cream.svg?v=20261222",
    imageAlt: "Placeholder image for Sylvannas",
    allergenNote: "Allergen information to be confirmed.",
    optionLabel: "Pack",
    options: [{ id: "6pcs", label: "6 pieces", details: "One pack" }],
  },
  {
    slug: "puto",
    name: "Puto",
    shortDescription: "Twenty-four soft, mildly sweet Filipino steamed rice cakes.",
    description:
      "Puto are soft, gently sweet Filipino steamed rice cakes with a tender, delicate crumb. Their mild flavor makes them a lovely snack or a familiar side for savory dishes and gatherings. This pack includes 24 pieces.",
    fromPrice: 240,
    priceUnit: "24 pcs",
    bestSeller: false,
    image: "/images/strawberry-cream.svg?v=20261222",
    imageAlt: "Placeholder image for Puto",
    allergenNote: "Allergen information to be confirmed.",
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

export function buildOrderMessage(input: {
  productName: string;
  optionLabel: string;
  optionValue: string;
  requestedDate: string;
}): string {
  const lines = [
    `Hi Jonah's Bakes — I'd like to order:`,
    `Product: ${input.productName}`,
    `${input.optionLabel}: ${input.optionValue}`,
    `Requested date: ${input.requestedDate || "(please suggest)"}`,
    ``,
    `This message was started from the sample website preview.`,
  ];
  return lines.join("\n");
}

export function buildMailtoHref(subject: string, body: string): string {
  const params = new URLSearchParams({
    subject,
    body,
  });
  return `mailto:${site.email}?${params.toString()}`;
}

export function buildSmsHref(body: string): string {
  // iOS prefers &body=; Android often uses ?body=. Using ?body= works on most modern phones.
  return `sms:${site.sms}?body=${encodeURIComponent(body)}`;
}
