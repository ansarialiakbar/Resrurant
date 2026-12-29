import type { MenuCategory, MenuItem } from "@/types/restaurant";

export const menuCategories: MenuCategory[] = [
  { id: "all", label: "All Items", shortLabel: "All" },
  { id: "vegetarian", label: "Vegetarian", shortLabel: "Veg" },
  { id: "non-vegetarian", label: "Non-Vegetarian", shortLabel: "Non-Veg" },
  { id: "starters", label: "Starters" },
  { id: "main-course", label: "Main Course", shortLabel: "Mains" },
  { id: "biryani-rice", label: "Biryani & Rice", shortLabel: "Biryani" },
  { id: "breads", label: "Breads" },
  { id: "beverages", label: "Beverages" },
  { id: "desserts", label: "Desserts" },
];

export const menuItems: MenuItem[] = [
  // STARTERS
  {
    id: "crispy-lotus-stem",
    name: "Honey Chilli Crispy Lotus Stem",
    description:
      "Thinly sliced lotus stem flash-fried till golden and tossed with burnt garlic, forest honey, toasted white sesame, scallions, and red chilli threads.",
    priceInr: 395,
    category: "starters",
    dietary: "veg",
    image: "/images/dish-crispy-lotus.jpg",
    imageAlt:
      "Golden crispy lotus stem glazed in honey chilli sauce with toasted sesame seeds, scallions, and red chilli threads",
    badges: ["bestseller", "new"],
    spiceLevel: 2,
    servingInfo: "Shareable plate",
  },
  {
    id: "charred-paneer-medallions",
    name: "Tandoori Paneer & Herb Platter",
    description:
      "House cottage cheese roasted over glowing charcoal with saffron-spiced yoghurt marinade, green mint chutney, and pickled shallots.",
    priceInr: 425,
    category: "starters",
    dietary: "veg",
    image: "/images/gallery-family.jpg",
    imageAlt:
      "Artisanal Indian starter and curry feast served in brass bowls with crisp flatbread and fresh chutneys",
    badges: ["bestseller"],
    spiceLevel: 2,
    servingInfo: "6 pieces",
  },
  {
    id: "saffron-chicken-tikka-duo",
    name: "Chef’s Saffron Chicken Tikka",
    description:
      "Flame-seared spiced chicken morsels finished tableside with aromatic masala jus, delicate Kashmiri saffron strands, and micro herbs.",
    priceInr: 525,
    category: "starters",
    dietary: "non-veg",
    image: "/images/dish-signature-starter.jpg",
    imageAlt:
      "Executive chef garnishing seared saffron chicken tikka medallions with delicate red saffron threads on dark stoneware",
    badges: ["bestseller", "chef-special"],
    spiceLevel: 2,
    isFeaturedSpecial: true,
    pairingNote: "Pairs wonderfully with Saffron & Damask Rose Cooler",
    servingInfo: "Signature starter",
  },
  {
    id: "awadhi-galouti-kebab",
    name: "Smoked Malai & Angara Tikka",
    description:
      "Charcoal-grilled chicken bites marinated overnight with roasted cumin, Kashmiri chilli, hung curd, and clarified desi ghee.",
    priceInr: 495,
    category: "starters",
    dietary: "non-veg",
    image: "/images/hero-dining.jpg",
    imageAlt:
      "Candlelit spread of smoky tandoori starters, rich curries, saffron biryani, and warm butter naan",
    badges: ["spicy"],
    spiceLevel: 2,
    servingInfo: "8 pieces",
  },

  // MAIN COURSE
  {
    id: "dal-ember",
    name: "14-Hour Dal Ember (Dal Makhani)",
    description:
      "Whole black urad lentils simmered overnight over slow charcoal with vine-ripened tomato reduction, cultured white butter, julienned ginger, and fresh cream.",
    priceInr: 445,
    category: "main-course",
    dietary: "veg",
    image: "/images/dish-dal-makhani.jpg",
    imageAlt:
      "Velvety dal makhani in a hammered copper handi finished with swirled cream, butter, and ginger juliennes",
    badges: ["bestseller", "chef-special"],
    spiceLevel: 1,
    isFeaturedSpecial: true,
    pairingNote: "Best enjoyed scooped with blistered Butter Garlic Naan",
    servingInfo: "Copper Handi • Serves 2",
  },
  {
    id: "paneer-lababdar-ember",
    name: "Shahi Paneer Lababdar",
    description:
      "Char-grilled cottage cheese cubes folded into a silky tomato, cashew, and roasted melon seed gravy perfumed with green cardamom.",
    priceInr: 465,
    category: "main-course",
    dietary: "veg",
    image: "/images/dish-butter-chicken.jpg",
    imageAlt:
      "Rich velvety orange-amber tomato gravy swirled with cream in a warm hammered brass bowl beside glowing candles",
    badges: ["bestseller"],
    spiceLevel: 1,
    servingInfo: "Serves 2",
  },
  {
    id: "smoked-butter-chicken",
    name: "Old Delhi Smoked Butter Chicken",
    description:
      "Char-grilled tandoori chicken simmered in a rich, velvety makhani tomato gravy with roasted kasuri methi, cashew butter, and delicate cream swirl.",
    priceInr: 545,
    category: "main-course",
    dietary: "non-veg",
    image: "/images/dish-butter-chicken.jpg",
    imageAlt:
      "Rich smoked butter chicken in a dark brass bowl garnished with a delicate cream swirl and fresh herbs",
    badges: ["bestseller"],
    spiceLevel: 1,
    servingInfo: "Serves 2",
  },
  {
    id: "kashmiri-lamb-rogan-josh",
    name: "Kashmiri Lamb Rogan Josh",
    description:
      "Bone-in lamb shoulder braised low and slow with whole Kashmiri chillies, dry ginger, fennel powder, and aromatic saffron oil.",
    priceInr: 645,
    category: "main-course",
    dietary: "non-veg",
    image: "/images/dish-lamb-rogan-josh.jpg",
    imageAlt:
      "Slow-braised Kashmiri lamb rogan josh in a warm hammered brass bowl garnished with fresh herbs",
    badges: ["chef-special", "spicy"],
    spiceLevel: 3,
    isFeaturedSpecial: true,
    pairingNote: "Classic pairing with Whole Wheat Laccha Paratha or Jeera Rice",
    servingInfo: "Serves 2",
  },

  // BIRYANI & RICE
  {
    id: "subz-awadhi-dum-biryani",
    name: "Subz Awadhi Dum Biryani",
    description:
      "Long-grain aged basmati steamed in a clay handi with charred cauliflower, carrots, paneer cubes, saffron milk, crisp golden onions, and fresh mint. Served with chilled raita.",
    priceInr: 465,
    category: "biryani-rice",
    dietary: "veg",
    image: "/images/dish-veg-biryani.jpg",
    imageAlt:
      "Fragrant vegetable dum biryani served in a terracotta clay handi with saffron rice, paneer, veggies, mint, and raita",
    badges: ["bestseller"],
    spiceLevel: 2,
    servingInfo: "Clay Handi • Serves 1–2",
  },
  {
    id: "hyderabadi-chicken-dum-biryani",
    name: "Royal Hyderabadi Chicken Biryani",
    description:
      "Succulent spice-marinated chicken layered beneath fragrant saffron basmati, caramelized birista onions, fresh mint, and house mirchi ka salan.",
    priceInr: 565,
    category: "biryani-rice",
    dietary: "non-veg",
    image: "/images/dish-hyderabadi-biryani.jpg",
    imageAlt:
      "Royal Hyderabadi chicken dum biryani steaming in a hammered copper handi with saffron basmati and fried onions",
    badges: ["bestseller", "chef-special"],
    spiceLevel: 2,
    isFeaturedSpecial: true,
    pairingNote: "Served alongside roasted peanut salan & chilled mint raita",
    servingInfo: "Copper Handi • Serves 2",
  },
  {
    id: "saffron-jeera-pulao",
    name: "Ghee-Toasted Saffron Pulao",
    description:
      "Fluffy aged basmati rice tempered with royal cumin, whole star anise, cardamom, clarified desi ghee, and delicate Kashmiri saffron strands.",
    priceInr: 295,
    category: "biryani-rice",
    dietary: "veg",
    image: "/images/dish-veg-biryani.jpg",
    imageAlt: "Fluffy saffron and cumin tempered basmati rice served in a clay handi with chilled raita",
    spiceLevel: 1,
    servingInfo: "Serves 2",
  },

  // BREADS
  {
    id: "truffle-butter-garlic-naan",
    name: "Blistered Butter Garlic Naan",
    description:
      "Hand-stretched leavened flatbread baked on clay tandoor walls, brushed generously with roasted garlic ghee, flaky sea salt, and fresh coriander.",
    priceInr: 135,
    category: "breads",
    dietary: "veg",
    image: "/images/dish-garlic-naan.jpg",
    imageAlt:
      "Warm blistered butter garlic naan slices stacked in a linen-lined brass basket brushed with melted ghee and coriander",
    badges: ["bestseller"],
    servingInfo: "2 halves",
  },
  {
    id: "flaky-laccha-paratha",
    name: "Whole Wheat Laccha Paratha",
    description:
      "Crisp multi-layered whole wheat flatbread rolled with clarified ghee and lightly dusted with flaky sea salt and roasted ajwain.",
    priceInr: 125,
    category: "breads",
    dietary: "veg",
    image: "/images/dish-garlic-naan.jpg",
    imageAlt: "Warm charred layered Indian flatbread brushed with ghee",
    servingInfo: "1 large paratha",
  },

  // BEVERAGES
  {
    id: "saffron-rose-cooler",
    name: "Saffron & Damask Rose Cooler",
    description:
      "Chilled house botanical infusion balancing crushed green cardamom, Damascus rose petals, saffron syrup, and bright lime sparkle over clear ice.",
    priceInr: 245,
    category: "beverages",
    dietary: "veg",
    image: "/images/dish-saffron-drink.jpg",
    imageAlt:
      "Chilled saffron and rose mocktail in a cut crystal glass garnished with dried pink rose petals and saffron strands",
    badges: ["new"],
    servingInfo: "300 ml",
  },
  {
    id: "amber-botanical-spritz",
    name: "Smoked Amber Spice Spritz",
    description:
      "Artisanal zero-proof coupe infused with toasted star anise, Assam black tea, wildflower honey, citrus peel, and rose petal mist.",
    priceInr: 275,
    category: "beverages",
    dietary: "veg",
    image: "/images/gallery-bar.jpg",
    imageAlt:
      "Two smoked amber botanical drinks in crystal coupe glasses on a dark veined marble bar counter",
    badges: ["chef-special"],
    servingInfo: "250 ml",
  },

  // DESSERTS
  {
    id: "gold-gulab-jamun",
    name: "Warm Saffron Gulab Jamun & Rabri",
    description:
      "Soft khoya dumplings soaked in cardamom saffron syrup, resting on chilled slow-reduced rabri and crowned with crushed pistachio and edible gold leaf.",
    priceInr: 295,
    category: "desserts",
    dietary: "veg",
    image: "/images/dish-gulab-jamun.jpg",
    imageAlt:
      "Warm golden gulab jamun served in creamy rabri with crushed pistachios, rose petals, and edible gold leaf on dark slate",
    badges: ["bestseller"],
    servingInfo: "2 pieces",
  },
  {
    id: "kesar-pista-rasmalai",
    name: "Artisan Kesar Pista Rasmalai",
    description:
      "Cloud-soft poached chhena discs steeped overnight in saffron-infused reduced milk, finished with slivered emerald pistachios and delicate rose petals.",
    priceInr: 315,
    category: "desserts",
    dietary: "veg",
    image: "/images/dish-rasmalai.jpg",
    imageAlt:
      "Chilled saffron kesar rasmalai topped with slivered pistachios, saffron strands, and tiny rose petals",
    badges: ["chef-special"],
    servingInfo: "3 pieces",
  },
];

export const chefSpecials = menuItems.filter((item) => item.isFeaturedSpecial);
