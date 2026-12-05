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

export type CakeSize = {
  id: string;
  label: string;
  serves: string;
};

export type Cake = {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  fromPrice: number;
  bestSeller: boolean;
  image: string;
  imageAlt: string;
  allergenNote: string;
  sizes: CakeSize[];
};

export const cakes: Cake[] = [
  {
    slug: "ultimate-ube",
    name: "Ultimate Ube",
    shortDescription: "Fluffy ube sponge layered with creamy ube whipped cream.",
    description:
      "A celebration of the beloved Filipino ube flavor. Made with soft, fluffy ube sponge and generously layered with light, airy whipped cream. Delicately sweet, creamy, and full of rich ube goodness. A perfect centerpiece for birthdays, special occasions, and every sweet celebration.",
    fromPrice: 700,
    bestSeller: true,
    image: "/images/products/cake/ultimate-ube.jpg",
    imageAlt: "Purple ube celebration cake layered with fluffy whipped cream",
    allergenNote: "Contains wheat, eggs, and dairy.",
    sizes: [{ id: "8in", label: '8" round', serves: "Serves 16–20" }],
  },
  {
    slug: "yema-cake",
    name: "Yema Cake",
    shortDescription: "Soft vanilla sponge layered and coated with creamy yema custard, topped with grated cheese.",
    description:
      "A beloved Filipino classic made with soft, fluffy vanilla sponge, generously layered and covered with rich, velvety yema custard. Finished with a generous topping of freshly grated cheese, bringing together the perfect balance of sweet, creamy, and slightly savory flavors. A delicious treat for birthdays, family gatherings, and every special occasion.",
    fromPrice: 600,
    bestSeller: true,
    image: "/images/products/cake/yema-cake.jpg",
    imageAlt: "Filipino yema cake layered and coated with golden yema custard, topped with grated cheese",
    allergenNote: "Contains wheat, eggs, and dairy. Sample allergen note only.",
    sizes: [
      { id: "8in", label: '8" round', serves: "Serves 16–20" },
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
    image: "/images/products/cake/pistachio-sansrival.jpg",
    imageAlt: "Pistachio sans rival cake finished with piped buttercream and pistachio crumbs",
    allergenNote: "Contains pistachios (tree nuts), eggs, and dairy. Sample allergen note only.",
    sizes: [
      { id: "8in", label: '8" round', serves: "Serves 16–20" },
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
    image: "/images/dark-chocolate.svg",
    imageAlt: "Placeholder image for Mocha Cake",
    allergenNote: "Allergen information to be confirmed.",
    sizes: [{ id: "8in", label: '8" round', serves: "Confirm serving size when ordering" }],
  },
  {
    slug: "red-velvet-cake",
    name: "Red Velvet Cake",
    shortDescription: "Soft red velvet cake with a classic cocoa flavor.",
    description:
      "A soft, tender red velvet cake with its signature cocoa flavor, made for birthdays and other celebrations.",
    fromPrice: 680,
    bestSeller: false,
    image: "/images/celebration-vanilla.svg",
    imageAlt: "Placeholder image for Red Velvet Cake",
    allergenNote: "Allergen information to be confirmed.",
    sizes: [{ id: "8in", label: '8" round', serves: "Confirm serving size when ordering" }],
  },
  {
    slug: "creme-brulee-cake",
    name: "Creme Brulee Cake",
    shortDescription: "Vanilla chiffon cake inspired by crème brûlée.",
    description:
      "Soft vanilla chiffon with a delicate flavor inspired by classic crème brûlée.",
    fromPrice: 450,
    bestSeller: false,
    image: "/images/lemon-butter.svg",
    imageAlt: "Placeholder image for Creme Brulee Cake",
    allergenNote: "Allergen information to be confirmed.",
    sizes: [{ id: "8in", label: '8" round', serves: "Confirm serving size when ordering" }],
  },
  {
    slug: "chocolate-bavarian",
    name: "Chocolate Bavarian",
    shortDescription: "Chocolate cake layered with Bavarian filling and topped with chocolate ganache.",
    description:
      "Layers of chocolate cake and smooth Bavarian filling, finished with a glossy chocolate ganache topping.",
    fromPrice: 680,
    bestSeller: false,
    image: "/images/cookie-cake.svg",
    imageAlt: "Placeholder image for Chocolate Bavarian Cake",
    allergenNote: "Allergen information to be confirmed.",
    sizes: [{ id: "8in", label: '8" round', serves: "Confirm serving size when ordering" }],
  },
  {
    slug: "mango-torte",
    name: "Mango Torte",
    shortDescription: "Meringue layered with chocolate, mango whipped cream, and fresh mango.",
    description:
      "Crisp meringue layers with chocolate, mango whipped cream, and fresh mango cubes.",
    fromPrice: 1000,
    bestSeller: false,
    image: "/images/strawberry-cream.svg",
    imageAlt: "Placeholder image for Mango Torte",
    allergenNote: "Allergen information to be confirmed.",
    sizes: [{ id: "8in", label: '8" round', serves: "Confirm serving size when ordering" }],
  },
  {
    slug: "triple-chocolate-mousse",
    name: "Triple Chocolate Mousse",
    shortDescription: "Milk, white, and dark chocolate mousse layers.",
    description:
      "Three smooth mousse layers made with milk, white, and dark chocolate, stacked into one rich celebration cake.",
    fromPrice: 830,
    bestSeller: false,
    image: "/images/dark-chocolate.svg",
    imageAlt: "Placeholder image for Triple Chocolate Mousse Cake",
    allergenNote: "Allergen information to be confirmed.",
    sizes: [{ id: "8in", label: '8" round', serves: "Confirm serving size when ordering" }],
  },
  {
    slug: "chocolate-tub-cake",
    name: "Chocolate Tub Cake",
    shortDescription: "Moist chocolate cake with a chocolate ganache glaze, served in a tub.",
    description:
      "Moist chocolate cake topped with a smooth chocolate ganache glaze and packed in a tub.",
    fromPrice: 520,
    bestSeller: false,
    image: "/images/dozen-cupcakes.svg",
    imageAlt: "Placeholder image for Chocolate Tub Cake",
    allergenNote: "Allergen information to be confirmed.",
    sizes: [{ id: "8in", label: '8" round', serves: "Confirm serving size when ordering" }],
  },
];

export function getCake(slug: string): Cake | undefined {
  return cakes.find((cake) => cake.slug === slug);
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("nb-NO", {
    style: "currency",
    currency: "NOK",
    minimumFractionDigits: 0,
  }).format(amount);
}

export function buildOrderMessage(input: {
  cakeName: string;
  sizeLabel: string;
  requestedDate: string;
}): string {
  const lines = [
    `Hi Jonah's Bakes — I'd like to order:`,
    `Cake: ${input.cakeName}`,
    `Size: ${input.sizeLabel}`,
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
