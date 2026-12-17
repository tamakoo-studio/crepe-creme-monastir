/* ============================================================
   Crêpe Crème Monastir — menu data
   Every item: bilingual name + description, price, tags, options, photo
   12 categories, 112 items — prices in Tunisian dinar (DT)
   ============================================================ */

window.CC_OPTIONS = {
  base: {
    label: { en: "Choose your base", fr: "Choisissez votre base" },
    required: true,
    choices: [
      { id: "crepe",   label: { en: "Crêpe",   fr: "Crêpe" } },
      { id: "pancake", label: { en: "Pancake", fr: "Pancake" } },
      { id: "gaufre",  label: { en: "Gaufre",  fr: "Gaufre" } }
    ]
  },
  salee: {
    label: { en: "Crêpe salée or omelette", fr: "Crêpe salée ou omelette" },
    required: true,
    choices: [
      { id: "crepe-salee", label: { en: "Crêpe salée", fr: "Crêpe salée" } },
      { id: "omelette",    label: { en: "Omelette",    fr: "Omelette" } }
    ]
  },
  panini: {
    label: { en: "Panini or toast", fr: "Panini ou toast" },
    required: true,
    choices: [
      { id: "panini", label: { en: "Panini", fr: "Panini" } },
      { id: "toast",  label: { en: "Toast",  fr: "Toast" } }
    ]
  },
  viennoiserie: {
    label: { en: "Pain au chocolat or cake", fr: "Pain au chocolat ou cake" },
    required: true,
    choices: [
      { id: "pain-chocolat", label: { en: "Pain au chocolat", fr: "Pain au chocolat" } },
      { id: "cake",          label: { en: "Cake",             fr: "Cake" } }
    ]
  },
  tiramisu8: {
    label: { en: "Choose your flavour", fr: "Choisissez votre parfum" },
    required: true,
    choices: [
      { id: "nutella",  label: { en: "Nutella",  fr: "Nutella" } },
      { id: "noisette", label: { en: "Hazelnut", fr: "Noisette" } },
      { id: "caramel",  label: { en: "Caramel",  fr: "Caramel" } }
    ]
  },
  soda: {
    label: { en: "Choose your soda", fr: "Choisissez votre soda" },
    required: true,
    choices: [
      { id: "coca",       label: { en: "Coca-Cola can",  fr: "Coca Cola canette" } },
      { id: "fanta",      label: { en: "Fanta can",      fr: "Fanta canette" } },
      { id: "boga-cidre", label: { en: "Boga Cidre can", fr: "Boga Cidre canette" } },
      { id: "boga-lim",   label: { en: "Boga Lim can",   fr: "Boga Lim canette" } }
    ]
  },
  frappeMilkshake: {
    label: { en: "Frappuccino or milkshake", fr: "Frappuccino ou milkshake" },
    required: true,
    choices: [
      { id: "frappuccino", label: { en: "Frappuccino", fr: "Frappuccino" } },
      { id: "milkshake",   label: { en: "Milkshake",   fr: "Milkshake" } }
    ]
  }
};

window.CC_MENU = [
  /* ---------------- 1. CRÊPES SUCRÉES ---------------- */
  {
    id: "crepes",
    name: { en: "Sweet Crêpes", fr: "Crêpes Sucrées" },
    blurb: {
      en: "Our house batter, rested overnight and cooked to order on the round plate. Choose crêpe, pancake or gaufre for any of them.",
      fr: "Notre pâte maison, reposée toute la nuit et cuite à la commande sur la plaque ronde. Choisissez crêpe, pancake ou gaufre pour chacune."
    },
    photo: "images/dish-marrakech.jpg",
    items: [
      { id: "c-nutella", name: { en: "Nutella", fr: "Nutella" }, price: 9,
        desc: { en: "The classic — a generous layer of Nutella, folded warm and served straight away.", fr: "Le classique — une généreuse couche de Nutella, pliée chaude et servie aussitôt." },
        opts: ["base"], tags: [], photo: "" },
      { id: "c-nutella-cacahuete", name: { en: "Nutella Peanut Butter", fr: "Nutella Beurre de cacahuète" }, price: 10,
        desc: { en: "Nutella and peanut butter together, warm and rich.", fr: "Nutella et beurre de cacahuète ensemble, chaud et généreux." },
        opts: ["base"], tags: [], photo: "" },
      { id: "c-creme-citron", name: { en: "Lemon Cream", fr: "Crème Citron" }, price: 10,
        desc: { en: "Lemon cream with a bright, tangy finish.", fr: "Crème au citron avec une finale vive et acidulée." },
        opts: ["base"], tags: [], photo: "" },
      { id: "c-nutella-banane", name: { en: "Nutella Banana", fr: "Nutella Banane" }, price: 12,
        desc: { en: "Sliced banana and melted Nutella, finished with a little icing sugar.", fr: "Banane en rondelles et Nutella fondu, finie d'un peu de sucre glace." },
        opts: ["base"], tags: [], photo: "" },
      { id: "c-nutella-caramel", name: { en: "Nutella Salted Butter Caramel", fr: "Nutella Caramel Beurre Salé" }, price: 12,
        desc: { en: "Nutella and salted butter caramel, poured warm so it soaks into the fold.", fr: "Nutella et caramel au beurre salé, versé chaud pour qu'il pénètre dans le pli." },
        opts: ["base"], tags: [], photo: "" },
      { id: "c-tiramisu", name: { en: "Tiramisu", fr: "Tiramisu" }, price: 12,
        desc: { en: "Mascarpone cream, a dusting of cocoa and a coffee-soaked crêpe underneath.", fr: "Crème de mascarpone, un voile de cacao et une crêpe imbibée de café en dessous." },
        opts: ["base"], tags: [], photo: "images/dish-tiramisu.jpg" },
      { id: "c-nutella-kinder", name: { en: "Nutella Kinder Bueno", fr: "Nutella Kinder Bueno" }, price: 12.5,
        desc: { en: "Nutella with Kinder Bueno pieces for a hazelnut crunch.", fr: "Nutella avec des morceaux de Kinder Bueno pour un croquant de noisette." },
        opts: ["base"], tags: [], photo: "" },
      { id: "c-nutella-fruits-secs", name: { en: "Nutella Dried Fruit", fr: "Nutella Fruits Secs" }, price: 12.5,
        desc: { en: "Nutella, crushed almonds, hazelnuts and pistachio for a warm crunch in every bite.", fr: "Nutella, amandes concassées, noisettes et pistache pour un croquant chaud à chaque bouchée." },
        opts: ["base"], tags: [], photo: "" },
      { id: "c-nutella-oreo", name: { en: "Nutella Oreo", fr: "Nutella Oreo" }, price: 13,
        desc: { en: "Nutella with crushed Oreo biscuits folded through.", fr: "Nutella avec des biscuits Oreo émiettés." },
        opts: ["base"], tags: [], photo: "" },
      { id: "c-nutella-speculoos", name: { en: "Nutella Speculoos", fr: "Nutella Spéculoos" }, price: 14,
        desc: { en: "Nutella and speculoos spread, with crushed biscuit and a whole biscuit on top.", fr: "Nutella et pâte de spéculoos, avec du biscuit émietté et un biscuit entier dessus." },
        opts: ["base"], tags: [], photo: "images/menu-photos/m01.jpg" },
      { id: "c-creme-fraise", name: { en: "Strawberry Cream", fr: "Crème Fraise" }, price: 10.5,
        desc: { en: "Strawberry cream with fresh strawberries and a ribbon of cream.", fr: "Crème à la fraise avec des fraises fraîches et un ruban de crème." },
        opts: ["base"], tags: [], photo: "images/dish-fraise.jpg" },
      { id: "c-creme-fruits-rouges", name: { en: "Red Berry Cream", fr: "Crème Fruits Rouges" }, price: 11.8,
        desc: { en: "Strawberries, raspberries and blueberries with dark and white chocolate drizzle.", fr: "Fraises, framboises et myrtilles avec un filet de chocolat noir et blanc." },
        opts: ["base"], tags: [], photo: "images/dish-fruits-rouges.jpg" },
      { id: "c-creme-zouza", name: { en: "Zouza Cream", fr: "Crème Zouza" }, price: 12,
        desc: { en: "Zouza spread — the Tunisian chocolate-hazelnut classic — folded warm.", fr: "Pâte Zouza — le classique tunisien chocolat-noisette — pliée chaude." },
        opts: ["base"], tags: [], photo: "" },
      { id: "c-creme-amande", name: { en: "Almond Cream", fr: "Crème Amande" }, price: 12,
        desc: { en: "Almond cream with crushed almonds scattered over the top.", fr: "Crème d'amande avec des amandes concassées par-dessus." },
        opts: ["base"], tags: [], photo: "" },
      { id: "c-creme-noisette", name: { en: "Hazelnut Cream", fr: "Crème Noisette" }, price: 12,
        desc: { en: "Hazelnut cream with a scatter of roasted hazelnut.", fr: "Crème de noisette avec un éparpillement de noisette torréfiée." },
        opts: ["base"], tags: [], photo: "images/dish-noisette-pistache.jpg" },
      { id: "c-creme-blueberry", name: { en: "Blueberry Cream", fr: "Crème Blueberry" }, price: 12,
        desc: { en: "Blueberry cream with a deep, fruity finish.", fr: "Crème aux myrtilles avec une finale fruitée et profonde." },
        opts: ["base"], tags: [], photo: "" },
      { id: "c-marrakech", name: { en: "Marrakech Cream", fr: "Crème Marrakech" }, price: 13.5,
        desc: { en: "Chocolate spread, crushed nuts and a warm spice note — the one the whole room orders.", fr: "Pâte chocolatée, fruits secs concassés et une note d'épices chaudes — celle que toute la salle commande." },
        opts: ["base"], tags: ["sig", "best"], photo: "images/dish-marrakech.jpg" },
      { id: "c-creme-kiwi-banane", name: { en: "Kiwi Banana Cream", fr: "Crème Kiwi Banane" }, price: 13.5,
        desc: { en: "Kiwi and banana with a light cream — fresh and bright.", fr: "Kiwi et banane avec une crème légère — frais et lumineux." },
        opts: ["base"], tags: [], photo: "" },
      { id: "c-creme-pistache", name: { en: "Pistachio Cream", fr: "Crème Pistache" }, price: 14,
        desc: { en: "Pistachio cream with a scatter of roasted pistachio.", fr: "Crème de pistache avec un éparpillement de pistache torréfiée." },
        opts: ["base"], tags: [], photo: "images/dish-pistache.jpg" },
      { id: "c-framboise-pistache", name: { en: "Pistachio Raspberry Cream", fr: "Crème Pistache Framboise" }, price: 14.5,
        desc: { en: "Pistachio cream, fresh raspberries and a dusting of crushed pistachio.", fr: "Crème de pistache, framboises fraîches et un voile de pistache concassée." },
        opts: ["base"], tags: ["sig", "best"], photo: "images/menu-photos/m03.jpg" }
    ]
  },

  /* ---------------- 2. CRÊPES SALÉES ---------------- */
  {
    id: "crepes-salees",
    name: { en: "Savoury Crêpes", fr: "Crêpes Salées" },
    blurb: {
      en: "Savoury crêpes and omelettes, made with the same batter and filled to order. Every dish can come as a crêpe salée or an omelette.",
      fr: "Crêpes salées et omelettes, faites avec la même pâte et garnies à la commande. Chaque plat peut être servi en crêpe salée ou en omelette."
    },
    photo: "images/dish-thon-fromage.jpg",
    items: [
      { id: "s-fromage", name: { en: "Cheese", fr: "Fromage" }, price: 8.5,
        desc: { en: "Melted cheese, folded hot — the simplest of the savoury crêpes.", fr: "Fromage fondu, plié chaud — la plus simple des crêpes salées." },
        opts: ["salee"], tags: [], photo: "" },
      { id: "s-jambon-fromage", name: { en: "Ham & Cheese", fr: "Jambon Fromage" }, price: 11.2,
        desc: { en: "Ham and melted cheese, the pairing that never misses.", fr: "Jambon et fromage fondu, l'accord qui ne rate jamais." },
        opts: ["salee"], tags: [], photo: "" },
      { id: "s-pepperoni-fromage", name: { en: "Pepperoni & Cheese", fr: "Pepperoni Fromage" }, price: 11.2,
        desc: { en: "Pepperoni and melted cheese with a lightly spiced edge.", fr: "Pepperoni et fromage fondu avec une pointe légèrement épicée." },
        opts: ["salee"], tags: [], photo: "" },
      { id: "s-thon-fromage", name: { en: "Tuna & Cheese", fr: "Thon Fromage" }, price: 11.6,
        desc: { en: "Tuna and melted cheese, with a touch of harissa and a side salad.", fr: "Thon et fromage fondu, avec un peu de harissa et une salade." },
        opts: ["salee"], tags: [], photo: "images/dish-thon-fromage.jpg" },
      { id: "s-poulet-fromage", name: { en: "Chicken & Cheese", fr: "Poulet Fromage" }, price: 11.6,
        desc: { en: "Grilled chicken and melted cheese, folded to order.", fr: "Poulet grillé et fromage fondu, pliés à la commande." },
        opts: ["salee"], tags: [], photo: "images/menu-photos/m04.jpg" },
      { id: "s-4-fromages", name: { en: "Four Cheeses", fr: "4 Fromages" }, price: 12.6,
        desc: { en: "Emmental, mozzarella, gruyère and gouda melted together until it stretches.", fr: "Emmental, mozzarella, gruyère et gouda fondus ensemble jusqu'à ce que ça file." },
        opts: ["salee"], tags: ["sig"], photo: "images/menu-photos/m06.jpg" },
      { id: "s-poulet-champignons", name: { en: "Chicken, Cheese & Mushrooms", fr: "Poulet Fromage Champignons" }, price: 13.6,
        desc: { en: "Grilled chicken, sautéed mushrooms and melted cheese.", fr: "Poulet grillé, champignons sautés et fromage fondu." },
        opts: ["salee"], tags: [], photo: "" },
      { id: "s-burger", name: { en: "Crêpe Burger", fr: "Crêpe Burger" }, price: 13.5,
        desc: { en: "Minced beef, cheddar, caramelised onion and burger sauce folded inside.", fr: "Bœuf haché, cheddar, oignon caramélisé et sauce burger pliés à l'intérieur." },
        opts: ["salee"], tags: ["sig"], photo: "images/dish-burger.jpg" },
      { id: "s-healthy", name: { en: "Healthy", fr: "Healthy" }, price: 13.5,
        desc: { en: "Our lighter savoury crêpe, filled to order and served with a side salad.", fr: "Notre crêpe salée plus légère, garnie à la commande et servie avec une salade." },
        opts: ["salee"], tags: ["veg"], photo: "" },
      { id: "s-lasagne", name: { en: "Crêpe Lasagne", fr: "Crêpe Lasagne" }, price: 15.5,
        desc: { en: "Minced beef and tomato sauce under a blanket of melted cheese, with a side salad.", fr: "Bœuf haché et sauce tomate sous une couverture de fromage fondu, avec une salade." },
        opts: ["salee"], tags: [], photo: "images/dish-lasagne.jpg" },
      { id: "s-chevrettes", name: { en: "Chèvrettes", fr: "Crème Chèvrettes" }, price: 16.5,
        desc: { en: "Fresh goat cheese, honey and walnuts — sweet, salty and a little sharp.", fr: "Fromage de chèvre frais, miel et noix — doux, salé et légèrement relevé." },
        opts: ["salee"], tags: [], photo: "" }
    ]
  },

  /* ---------------- 3. PANINI & TOAST ---------------- */
  {
    id: "panini",
    name: { en: "Panini & Toast", fr: "Panini & Toast" },
    blurb: {
      en: "Pressed hot on the grill. Any of them can be served as a panini or as a toast.",
      fr: "Pressés chauds sur le grill. Chacun peut être servi en panini ou en toast."
    },
    photo: "images/dish-panini-jambon.jpg",
    items: [
      { id: "p-poulet", name: { en: "Chicken & Cheese", fr: "Poulet Fromage" }, price: 7.5,
        desc: { en: "Grilled chicken and melted cheese, pressed until the bread crisps.", fr: "Poulet grillé et fromage fondu, pressés jusqu'à ce que le pain croustille." },
        opts: ["panini"], tags: [], photo: "images/menu-photos/m05.jpg" },
      { id: "p-thon", name: { en: "Tuna & Cheese", fr: "Thon Fromage" }, price: 7.5,
        desc: { en: "Tuna and melted cheese, pressed hot.", fr: "Thon et fromage fondu, pressés chauds." },
        opts: ["panini"], tags: [], photo: "" },
      { id: "p-jambon", name: { en: "Ham & Cheese", fr: "Jambon Fromage" }, price: 7,
        desc: { en: "Ham and cheese, pressed until the cheese runs.", fr: "Jambon et fromage, pressés jusqu'à ce que le fromage coule." },
        opts: ["panini"], tags: [], photo: "images/dish-panini-jambon.jpg" },
      { id: "p-pepperoni", name: { en: "Pepperoni & Cheese", fr: "Pepperoni Fromage" }, price: 7,
        desc: { en: "Pepperoni and melted cheese with a lightly spiced edge.", fr: "Pepperoni et fromage fondu avec une pointe légèrement épicée." },
        opts: ["panini"], tags: [], photo: "" },
      { id: "p-fromage", name: { en: "Cheese", fr: "Fromage" }, price: 6,
        desc: { en: "Mozzarella and cheddar with a little oregano.", fr: "Mozzarella et cheddar avec un peu d'origan." },
        opts: ["panini"], tags: ["veg"], photo: "" }
    ]
  },

  /* ---------------- 4. PÂTISSERIES ---------------- */
  {
    id: "patisseries",
    name: { en: "Pâtisseries", fr: "Pâtisseries" },
    blurb: {
      en: "Made in house every morning — viennoiseries, cheesecakes and Basque San Sébastien.",
      fr: "Faits maison chaque matin — viennoiseries, cheesecakes et San Sébastien basque."
    },
    photo: "images/dish-cheesecake-pistache.jpg",
    items: [
      { id: "de-viennoiserie", name: { en: "Pain au Chocolat / Cake", fr: "Pain au chocolat / Cake" }, price: 2.2,
        desc: { en: "Baked in the morning — a pain au chocolat or a slice of cake.", fr: "Cuit le matin — un pain au chocolat ou une part de cake." },
        opts: ["viennoiserie"], tags: [], photo: "" },
      { id: "de-croissant", name: { en: "Croissant Nature", fr: "Croissant Nature" }, price: 2.8,
        desc: { en: "A plain butter croissant, baked golden in the morning.", fr: "Un croissant au beurre nature, doré au four le matin." },
        opts: [], tags: [], photo: "" },
      { id: "de-fondant", name: { en: "Chocolate Fondant", fr: "Fondant au Chocolat" }, price: 4.8,
        desc: { en: "Warm chocolate fondant with a molten centre.", fr: "Fondant au chocolat chaud au cœur coulant." },
        opts: [], tags: [], photo: "" },
      { id: "de-sanseb-nature", name: { en: "San Sébastien Nature", fr: "San Sébastien Nature" }, price: 7,
        desc: { en: "Burnt-top Basque cheesecake, creamy in the middle, plain.", fr: "Cheesecake basque au dessus brûlé, crémeux au centre, nature." },
        opts: [], tags: [], photo: "images/dish-sanseb-nutella.jpg" },
      { id: "de-tiramisu-8", name: { en: "Tiramisu au Choix", fr: "Tiramisu au Choix" }, price: 8,
        desc: { en: "Mascarpone and coffee-soaked sponge — Nutella, hazelnut or caramel.", fr: "Mascarpone et biscuit imbibé de café — Nutella, noisette ou caramel." },
        opts: ["tiramisu8"], tags: [], photo: "" },
      { id: "de-cheesecake-pistache", name: { en: "Pistachio Cheesecake", fr: "Cheesecake Pistache" }, price: 8.8,
        desc: { en: "Baked cheesecake on a biscuit base, finished with pistachio.", fr: "Cheesecake cuit sur base biscuitée, fini à la pistache." },
        opts: [], tags: ["sig", "best"], photo: "images/dish-cheesecake-pistache.jpg" },
      { id: "de-sanseb-pistache", name: { en: "San Sébastien Pistachio", fr: "San Sébastien Pistache" }, price: 9,
        desc: { en: "Burnt-top Basque cheesecake with pistachio, creamy in the middle.", fr: "Cheesecake basque au dessus brûlé à la pistache, crémeux au centre." },
        opts: [], tags: [], photo: "images/dish-sanseb-pistache.jpg" },
      { id: "de-cheesecake-fruits-rouges", name: { en: "Red Berry Cheesecake", fr: "Cheesecake Fruits Rouges" }, price: 9.9,
        desc: { en: "Baked cheesecake on a biscuit base, topped with red berries.", fr: "Cheesecake cuit sur base biscuitée, garni de fruits rouges." },
        opts: [], tags: [], photo: "images/dish-cheesecake-nutella.jpg" },
      { id: "de-sanseb-pistache-framboise", name: { en: "San Sébastien Pistachio & Raspberry", fr: "San Sébastien Pistache & Framboise" }, price: 10.5,
        desc: { en: "The larger Basque slice — pistachio and raspberry together.", fr: "La part basque plus grande — pistache et framboise ensemble." },
        opts: [], tags: [], photo: "" }
    ]
  },

  /* ---------------- 5. CAFÉS & LATTES ---------------- */
  {
    id: "cafes",
    name: { en: "Cafés & Lattes", fr: "Cafés & Lattes" },
    blurb: {
      en: "A proper espresso machine, a steady hand on the milk and beans ground for every cup.",
      fr: "Une vraie machine à espresso, une main sûre sur le lait et des grains moulus pour chaque tasse."
    },
    photo: "images/dish-cafes-lattes.jpg",
    ig: "https://www.instagram.com/crepecreme_monastir/p/DLrV6wqqNsh/",
    items: [
      { id: "k-express", name: { en: "Espresso", fr: "Express" }, price: 3.5,
        desc: { en: "A short, intense shot — the way the morning starts here.", fr: "Un shot court et intense — la façon dont le matin commence ici." },
        opts: [], tags: [], photo: "" },
      { id: "k-americain", name: { en: "Americano", fr: "Américain" }, price: 3.6,
        desc: { en: "Espresso lengthened with hot water — black and clean.", fr: "Espresso allongé à l'eau chaude — noir et net." },
        opts: [], tags: [], photo: "" },
      { id: "k-capucin", name: { en: "Cappuccino", fr: "Capucin" }, price: 3.8,
        desc: { en: "Espresso, steamed milk and a thick cap of foam.", fr: "Espresso, lait vapeur et une épaisse couche de mousse." },
        opts: [], tags: [], photo: "" },
      { id: "k-cafe-creme", name: { en: "Café Crème", fr: "Café Crème" }, price: 4,
        desc: { en: "Softer and milkier than a cappuccino, served in a wide cup.", fr: "Plus doux et plus lacté qu'un cappuccino, servi dans une tasse large." },
        opts: [], tags: [], photo: "" },
      { id: "k-nescafe", name: { en: "Nescafé", fr: "Nescafé" }, price: 4,
        desc: { en: "Instant coffee, made the way you like it.", fr: "Café instantané, préparé comme vous l'aimez." },
        opts: [], tags: [], photo: "" },
      { id: "k-turc", name: { en: "Turkish Coffee", fr: "Café Turc" }, price: 3.8,
        desc: { en: "Ground fine and cooked on the sand, served with a glass of water.", fr: "Moulu fin et cuit sur le sable, servi avec un verre d'eau." },
        opts: [], tags: [], photo: "" },
      { id: "k-chocolat-lait", name: { en: "Hot Chocolate", fr: "Chocolat au Lait" }, price: 3.8,
        desc: { en: "Milk chocolate melted into hot milk, thick and comforting.", fr: "Chocolat au lait fondu dans du lait chaud, épais et réconfortant." },
        opts: [], tags: [], photo: "" },
      { id: "k-cafe-aromatise", name: { en: "Flavoured Coffee", fr: "Café Aromatisé" }, price: 5.5,
        desc: { en: "Coffee with a flavoured note of your choice.", fr: "Café avec une note aromatisée de votre choix." },
        opts: [], tags: [], photo: "" },
      { id: "k-speculoos-latte", name: { en: "Speculoos Latte", fr: "Café Spéculoos (Latte)" }, price: 9.8,
        desc: { en: "Espresso, speculoos spread and steamed milk, with crushed biscuit on top.", fr: "Espresso, pâte de spéculoos et lait vapeur, avec du biscuit émietté dessus." },
        opts: [], tags: [], photo: "images/menu-photos/m08.jpg" },
      { id: "k-nutella", name: { en: "Nutella Coffee", fr: "Café Nutella" }, price: 8.8,
        desc: { en: "Espresso and Nutella stirred through steamed milk.", fr: "Espresso et Nutella mélangés au lait vapeur." },
        opts: [], tags: [], photo: "" },
      { id: "k-pistache-latte", name: { en: "Pistachio Latte", fr: "Café Pistache (Latte)" }, price: 9.8,
        desc: { en: "Espresso, pistachio cream and steamed milk, topped with crushed pistachio.", fr: "Espresso, crème de pistache et lait vapeur, couronné de pistache concassée." },
        opts: [], tags: ["sig", "best"], photo: "images/dish-iced-coffee.jpg" },
      { id: "k-noisette-latte", name: { en: "Hazelnut Latte", fr: "Café Noisette (Latte)" }, price: 8.8,
        desc: { en: "Espresso, hazelnut cream and steamed milk.", fr: "Espresso, crème de noisette et lait vapeur." },
        opts: [], tags: [], photo: "" },
      { id: "k-vanille-latte", name: { en: "Vanilla Latte", fr: "Café Vanille (Latte)" }, price: 5.5,
        desc: { en: "A long, milky coffee with a soft vanilla note.", fr: "Un café long et lacté avec une douce note de vanille." },
        opts: [], tags: [], photo: "" },
      { id: "k-cacahuete-latte", name: { en: "Peanut Butter Latte", fr: "Café Beurre de Cacahuète (Latte)" }, price: 8.8,
        desc: { en: "Espresso, peanut butter and steamed milk.", fr: "Espresso, beurre de cacahuète et lait vapeur." },
        opts: [], tags: [], photo: "" },
      { id: "k-iced", name: { en: "Iced Coffee", fr: "Iced Coffee" }, price: 7,
        desc: { en: "Espresso poured over ice and cold milk, in a tall cup to take away.", fr: "Espresso versé sur glace et lait froid, dans un grand gobelet à emporter." },
        opts: [], tags: ["best"], photo: "images/dish-iced-coffee.jpg" },
      { id: "k-iced-aromatise", name: { en: "Flavoured Iced Coffee", fr: "Iced Coffee Aromatisé" }, price: 8,
        desc: { en: "Iced coffee with a flavoured note of your choice.", fr: "Café glacé avec une note aromatisée de votre choix." },
        opts: [], tags: [], photo: "" },
      { id: "k-ice-americain", name: { en: "Iced Americano", fr: "Ice Américain" }, price: 6,
        desc: { en: "Espresso and cold water over ice — clean and refreshing.", fr: "Espresso et eau froide sur glace — net et rafraîchissant." },
        opts: [], tags: [], photo: "" },
      { id: "k-ice-tiramisu", name: { en: "Ice Tiramisu", fr: "Ice Tiramisu" }, price: 10,
        desc: { en: "Iced coffee with mascarpone cream and a dusting of cocoa.", fr: "Café glacé avec crème de mascarpone et un voile de cacao." },
        opts: [], tags: [], photo: "images/menu-photos/m10.jpg" }
    ]
  },

  /* ---------------- 6. NESPRESSO ---------------- */
  {
    id: "nespresso",
    name: { en: "Nespresso", fr: "Nespresso" },
    blurb: {
      en: "Capsule coffee, pulled short and hot, for when you want it quick and consistent.",
      fr: "Café en capsule, tiré court et chaud, pour quand vous le voulez rapide et régulier."
    },
    photo: "images/nespresso.webp",
    items: [
      { id: "n-cafe-creme", name: { en: "Café Crème Nespresso", fr: "Café Crème Nespresso" }, price: 5,
        desc: { en: "A capsule shot with steamed milk, soft and rounded.", fr: "Un shot de capsule avec du lait vapeur, doux et rond." },
        opts: [], tags: [], photo: "" },
      { id: "n-capucin", name: { en: "Cappuccino Nespresso", fr: "Capucin Nespresso" }, price: 4.8,
        desc: { en: "Capsule espresso under a thick cap of milk foam.", fr: "Espresso en capsule sous une épaisse couche de mousse de lait." },
        opts: [], tags: [], photo: "" },
      { id: "n-express", name: { en: "Espresso Nespresso", fr: "Express Nespresso" }, price: 4.5,
        desc: { en: "A 40 ml capsule shot with a dense crema.", fr: "Un shot de capsule de 40 ml avec une crema dense." },
        opts: [], tags: [], photo: "" },
      { id: "n-americain", name: { en: "Americano Nespresso", fr: "Américain Nespresso" }, price: 4.5,
        desc: { en: "The same capsule run longer with hot water — lighter, still full of flavour.", fr: "La même capsule allongée à l'eau chaude — plus léger, toujours plein de saveur." },
        opts: [], tags: [], photo: "" }
    ]
  },

  /* ---------------- 7. CHOCOLAT & THÉS ---------------- */
  {
    id: "chocolat-thes",
    name: { en: "Chocolate & Teas", fr: "Chocolat & Thés" },
    blurb: {
      en: "Hot chocolate made with real chocolate, and a shelf of teas and infusions.",
      fr: "Chocolat chaud au vrai chocolat, et une étagère de thés et infusions."
    },
    photo: "images/tea.webp",
    items: [
      { id: "t-chocolat-creme", name: { en: "Chocolate Pastry Cream", fr: "Chocolat Crème Pâtissière" }, price: 8.8,
        desc: { en: "Hot chocolate with a spoonful of pastry cream stirred through.", fr: "Chocolat chaud avec une cuillère de crème pâtissière mélangée." },
        opts: [], tags: [], photo: "" },
      { id: "t-chocolat-fruits-secs", name: { en: "Chocolate, Dried Fruit & Chantilly", fr: "Chocolat Fruits Secs + Chantilly" }, price: 7.8,
        desc: { en: "Hot chocolate with crushed nuts and a crown of whipped cream.", fr: "Chocolat chaud avec fruits secs concassés et une couronne de chantilly." },
        opts: [], tags: [], photo: "" },
      { id: "t-chocolat-chantilly", name: { en: "Chocolate & Chantilly", fr: "Chocolat Chantilly" }, price: 6.8,
        desc: { en: "Hot chocolate under a tall crown of whipped cream.", fr: "Chocolat chaud sous une haute couronne de chantilly." },
        opts: [], tags: [], photo: "" },
      { id: "t-chocolat-amere", name: { en: "Dark Chocolate", fr: "Chocolat Amère" }, price: 5,
        desc: { en: "Dark chocolate melted into milk, served thick with a spoon.", fr: "Chocolat noir fondu dans du lait, servi épais avec une cuillère." },
        opts: [], tags: [], photo: "" },
      { id: "t-the-amandes", name: { en: "Almond Tea", fr: "Thé aux Amandes" }, price: 6,
        desc: { en: "Tea with almonds, poured the Tunisian way.", fr: "Thé aux amandes, versé à la tunisienne." },
        opts: [], tags: [], photo: "" },
      { id: "t-the-infusion", name: { en: "Tea (Infusion / Kayfi)", fr: "Thé (Infusion / Kayfi)" }, price: 4,
        desc: { en: "A pot of tea or infusion, your choice of blend.", fr: "Une théière de thé ou d'infusion, au choix." },
        opts: [], tags: [], photo: "" },
      { id: "t-verveine", name: { en: "Verbena", fr: "Verveine" }, price: 3.8,
        desc: { en: "Verbena infusion — the one to order at the end of the evening.", fr: "Infusion de verveine — celle à commander en fin de soirée." },
        opts: [], tags: [], photo: "" }
    ]
  },

  /* ---------------- 8. SMOOTHIES & JUS ---------------- */
  {
    id: "smoothies",
    name: { en: "Smoothies & Juices", fr: "Smoothies & Jus" },
    blurb: {
      en: "Fruit blended or pressed to order — nothing from a carton.",
      fr: "Fruits mixés ou pressés à la commande — rien en brique."
    },
    photo: "images/smoothies.webp",
    items: [
      { id: "j-smoothie-myrtille", name: { en: "Blueberry Smoothie", fr: "Smoothie Myrtille" }, price: 10,
        desc: { en: "Blueberries blended thick and cold.", fr: "Myrtilles mixées épaisses et froides." },
        opts: [], tags: ["veg"], photo: "" },
      { id: "j-smoothie-fruits-rouges", name: { en: "Red Berry Smoothie", fr: "Smoothie Fruits Rouges" }, price: 10,
        desc: { en: "Red berries blended cold — sharp and bright.", fr: "Fruits rouges mixés froids — vif et lumineux." },
        opts: [], tags: ["veg"], photo: "" },
      { id: "j-smoothie-pomme-verte", name: { en: "Green Apple Smoothie", fr: "Smoothie Pomme Verte" }, price: 10,
        desc: { en: "Green apple blended with ice — crisp and clean.", fr: "Pomme verte mixée avec de la glace — croquante et nette." },
        opts: [], tags: ["veg"], photo: "" },
      { id: "j-smoothie-kiwi", name: { en: "Kiwi Smoothie", fr: "Smoothie Kiwi" }, price: 10,
        desc: { en: "Kiwi blended to order, tangy and cold.", fr: "Kiwi mixé à la commande, acidulé et froid." },
        opts: [], tags: ["veg"], photo: "" },
      { id: "j-smoothie-passion", name: { en: "Passion Fruit Smoothie", fr: "Smoothie Fruits de la Passion" }, price: 10,
        desc: { en: "Passion fruit blended thick, with a tart finish.", fr: "Fruits de la passion mixés épais, avec une finale acidulée." },
        opts: [], tags: ["veg"], photo: "" },
      { id: "j-smoothie-mangue", name: { en: "Mango Smoothie", fr: "Smoothie Mangue" }, price: 10,
        desc: { en: "Ripe mango blended smooth and cold.", fr: "Mangue mûre mixée lisse et froide." },
        opts: [], tags: ["veg"], photo: "" },
      { id: "j-smoothie-ananas", name: { en: "Pineapple Smoothie", fr: "Smoothie Ananas" }, price: 10,
        desc: { en: "Pineapple blended with ice — sweet and sharp.", fr: "Ananas mixé avec de la glace — sucré et vif." },
        opts: [], tags: ["veg"], photo: "" },
      { id: "j-smoothie-framboise", name: { en: "Raspberry Smoothie", fr: "Smoothie Framboise" }, price: 10,
        desc: { en: "Raspberries blended thick and cold.", fr: "Framboises mixées épaisses et froides." },
        opts: [], tags: ["veg"], photo: "" },
      { id: "j-smoothie-peche", name: { en: "Peach Smoothie", fr: "Smoothie Pêche" }, price: 10,
        desc: { en: "Peach blended soft and cold.", fr: "Pêche mixée douce et froide." },
        opts: [], tags: ["veg"], photo: "" },
      { id: "j-citronnade", name: { en: "Lemonade", fr: "Jus Citronnade" }, price: 4.8,
        desc: { en: "Fresh lemon juice, served cold.", fr: "Jus de citron frais, servi froid." },
        opts: [], tags: ["veg"], photo: "" },
      { id: "j-orange", name: { en: "Orange Juice", fr: "Jus Orange" }, price: 4.8,
        desc: { en: "Squeezed to order, nothing added.", fr: "Pressé à la commande, rien d'ajouté." },
        opts: [], tags: ["veg"], photo: "" },
      { id: "j-kiwi", name: { en: "Kiwi Juice", fr: "Jus Kiwi" }, price: 7,
        desc: { en: "Kiwi pressed fresh, tangy and cold.", fr: "Kiwi pressé frais, acidulé et froid." },
        opts: [], tags: ["veg"], photo: "" },
      { id: "j-citronnade-amandes", name: { en: "Almond Lemonade", fr: "Jus Citronnade aux Amandes" }, price: 7.5,
        desc: { en: "Lemonade with almonds — a Tunisian favourite.", fr: "Citronnade aux amandes — un favori tunisien." },
        opts: [], tags: ["veg"], photo: "" },
      { id: "j-banane", name: { en: "Banana Juice", fr: "Jus Banane" }, price: 7.2,
        desc: { en: "Banana blended smooth with milk.", fr: "Banane mixée lisse avec du lait." },
        opts: [], tags: ["veg"], photo: "" },
      { id: "j-cocktail-chef", name: { en: "Chef's Cocktail", fr: "Cocktail au Chef" }, price: 8.6,
        desc: { en: "Our chef's own fruit blend — ask what's in it today.", fr: "Le mélange de fruits de notre chef — demandez la composition du jour." },
        opts: [], tags: ["veg"], photo: "" }
    ]
  },

  /* ---------------- 9. BOISSONS ---------------- */
  {
    id: "boissons",
    name: { en: "Drinks", fr: "Boissons" },
    blurb: {
      en: "Cold drinks, served with ice and a slice of lemon on request.",
      fr: "Boissons fraîches, servies avec des glaçons et une tranche de citron sur demande."
    },
    photo: "images/sodas.webp",
    items: [
      { id: "d-energetique", name: { en: "Energy Drink", fr: "Boisson Énergétique" }, price: 7.8,
        desc: { en: "Served cold, straight from the fridge.", fr: "Servi froid, directement du frigo." },
        opts: [], tags: [], photo: "" },
      { id: "d-soda", name: { en: "Soda", fr: "Soda" }, price: 3.8,
        desc: { en: "A cold can — Coca-Cola, Fanta, Boga Cidre or Boga Lim.", fr: "Une canette froide — Coca Cola, Fanta, Boga Cidre ou Boga Lim." },
        opts: ["soda"], tags: [], photo: "" },
      { id: "d-eau-1l", name: { en: "Mineral Water 1 L", fr: "Eau Minérale 1 L" }, price: 2.5,
        desc: { en: "Still mineral water, large bottle for the table.", fr: "Eau minérale plate, grande bouteille pour la table." },
        opts: [], tags: [], photo: "" },
      { id: "d-eau-05", name: { en: "Mineral Water 0.5 L", fr: "Eau Minérale 0,5 L" }, price: 1.4,
        desc: { en: "Still mineral water, half-litre bottle.", fr: "Eau minérale plate, bouteille d'un demi-litre." },
        opts: [], tags: [], photo: "" }
    ]
  },

  /* ---------------- 10. MOJITOS ---------------- */
  {
    id: "mojitos",
    name: { en: "Mojitos", fr: "Mojitos" },
    blurb: {
      en: "Fresh mint, lime and crushed ice — all alcohol-free.",
      fr: "Menthe fraîche, citron vert et glace pilée — tous sans alcool."
    },
    photo: "images/dish-mojito.jpg",
    ig: "https://www.instagram.com/crepecreme_monastir/reel/Dfc0PPVxljj/",
    items: [
      { id: "mo-virgin", name: { en: "Virgin Mojito", fr: "Mojito Virgin" }, price: 8.8,
        desc: { en: "Fresh mint, lime and crushed ice — the original, no alcohol.", fr: "Menthe fraîche, citron vert et glace pilée — l'original, sans alcool." },
        opts: [], tags: ["veg"], photo: "images/dish-mojito.jpg" },
      { id: "mo-bleu", name: { en: "Blue Mojito", fr: "Mojito Bleu" }, price: 9.8,
        desc: { en: "Mint and lime with a blue syrup, no alcohol.", fr: "Menthe et citron vert avec un sirop bleu, sans alcool." },
        opts: [], tags: ["veg"], photo: "" },
      { id: "mo-pomme-verte", name: { en: "Green Apple Mojito", fr: "Mojito Pomme Verte" }, price: 10.8,
        desc: { en: "Mint and lime with green apple — crisp and cold.", fr: "Menthe et citron vert avec pomme verte — croquant et froid." },
        opts: [], tags: ["veg"], photo: "" },
      { id: "mo-kiwi", name: { en: "Kiwi Mojito", fr: "Mojito Kiwi" }, price: 10.8,
        desc: { en: "Mint and lime with kiwi, tangy and fresh.", fr: "Menthe et citron vert avec kiwi, acidulé et frais." },
        opts: [], tags: ["veg"], photo: "" },
      { id: "mo-myrtille", name: { en: "Blueberry Mojito", fr: "Mojito Myrtille" }, price: 10.8,
        desc: { en: "Mint and lime with blueberry, deep and fruity.", fr: "Menthe et citron vert avec myrtille, profond et fruité." },
        opts: [], tags: ["veg"], photo: "" },
      { id: "mo-fruits-rouges", name: { en: "Red Berry Mojito", fr: "Mojito Fruits Rouges" }, price: 10.8,
        desc: { en: "Mint and lime with red berries.", fr: "Menthe et citron vert avec fruits rouges." },
        opts: [], tags: ["veg"], photo: "" },
      { id: "mo-fraise", name: { en: "Strawberry Mojito", fr: "Mojito Fraise" }, price: 10.8,
        desc: { en: "Mint and lime with fresh strawberry.", fr: "Menthe et citron vert avec fraise fraîche." },
        opts: [], tags: ["veg"], photo: "" },
      { id: "mo-passion", name: { en: "Passion Fruit Mojito", fr: "Mojito Fruit de la Passion" }, price: 10.8,
        desc: { en: "Mint and lime with passion fruit — tart and bright.", fr: "Menthe et citron vert avec fruit de la passion — acidulé et lumineux." },
        opts: [], tags: ["veg"], photo: "" },
      { id: "mo-mangue", name: { en: "Mango Mojito", fr: "Mojito Mangue" }, price: 10.8,
        desc: { en: "Mint and lime with ripe mango.", fr: "Menthe et citron vert avec mangue mûre." },
        opts: [], tags: ["veg"], photo: "" },
      { id: "mo-framboise", name: { en: "Raspberry Mojito", fr: "Mojito Framboise" }, price: 10.8,
        desc: { en: "Mint and lime with raspberry.", fr: "Menthe et citron vert avec framboise." },
        opts: [], tags: ["veg"], photo: "" },
      { id: "mo-energie", name: { en: "Energy Mojito", fr: "Mojito Énergie" }, price: 12.8,
        desc: { en: "Mint and lime with an energy drink base, no alcohol.", fr: "Menthe et citron vert sur une base de boisson énergétique, sans alcool." },
        opts: [], tags: [], photo: "" }
    ]
  },

  /* ---------------- 11. FRAPPUCCINOS & MILKSHAKES ---------------- */
  {
    id: "milkshakes",
    name: { en: "Frappuccinos & Milkshakes", fr: "Frappuccinos & Milkshakes" },
    blurb: {
      en: "Blended thick and cold, finished with whipped cream. Ask for it as a frappuccino or a milkshake.",
      fr: "Mixés épais et froids, finis à la chantilly. Demandez-le en frappuccino ou en milkshake."
    },
    photo: "images/dish-milkshake-speculoos.jpg",
    ig: "https://www.instagram.com/crepecreme_monastir/p/DMLpG2UtEJX/",
    items: [
      { id: "m-caramel", name: { en: "Caramel", fr: "Caramel" }, price: 10.8,
        desc: { en: "Caramel blended with ice and milk, finished with whipped cream.", fr: "Caramel mixé avec glace et lait, fini à la chantilly." },
        opts: ["frappeMilkshake"], tags: [], photo: "" },
      { id: "m-chocolat", name: { en: "Chocolate", fr: "Chocolat" }, price: 10.8,
        desc: { en: "Chocolate, ice and milk, thick enough for a spoon.", fr: "Chocolat, glace et lait, assez épais pour une cuillère." },
        opts: ["frappeMilkshake"], tags: [], photo: "" },
      { id: "m-noisette", name: { en: "Hazelnut", fr: "Noisette" }, price: 11.6,
        desc: { en: "Hazelnut blended thick and cold, with whipped cream.", fr: "Noisette mixée épaisse et froide, avec chantilly." },
        opts: ["frappeMilkshake"], tags: [], photo: "" },
      { id: "m-vanille", name: { en: "Vanilla", fr: "Vanille" }, price: 12,
        desc: { en: "Simple, cold and vanilla-sweet.", fr: "Simple, froid et doux à la vanille." },
        opts: ["frappeMilkshake"], tags: [], photo: "" },
      { id: "m-pistache", name: { en: "Pistachio", fr: "Pistache" }, price: 13,
        desc: { en: "Pistachio cream blended with ice cream and topped with crushed pistachio.", fr: "Crème de pistache mixée à la glace et couronnée de pistache concassée." },
        opts: ["frappeMilkshake"], tags: [], photo: "images/dish-milkshake-pistache.jpg" },
      { id: "m-speculoos", name: { en: "Speculoos", fr: "Spéculoos" }, price: 15,
        desc: { en: "Speculoos spread and ice cream, with whipped cream and a biscuit on top.", fr: "Pâte de spéculoos et glace, avec chantilly et un biscuit dessus." },
        opts: ["frappeMilkshake"], tags: [], photo: "images/dish-milkshake-speculoos.jpg" }
    ]
  },

  /* ---------------- 12. MATCHA ---------------- */
  {
    id: "matcha",
    name: { en: "Matcha", fr: "Matcha" },
    blurb: {
      en: "Ceremonial-grade matcha, whisked to order.",
      fr: "Matcha grade cérémonie, fouetté à la commande."
    },
    photo: "images/matcha.webp",
    items: [
      { id: "ma-classique", name: { en: "Classic Matcha", fr: "Matcha Classique" }, price: 8.8,
        desc: { en: "Matcha whisked with hot milk, lightly sweetened.", fr: "Matcha fouetté au lait chaud, légèrement sucré." },
        opts: [], tags: ["veg"], photo: "" },
      { id: "ma-fruits", name: { en: "Matcha with Fruit", fr: "Matcha aux Fruits" }, price: 11.8,
        desc: { en: "Matcha with fruit, blended cold and bright.", fr: "Matcha aux fruits, mixé froid et lumineux." },
        opts: [], tags: ["veg"], photo: "" }
    ]
  }
];
