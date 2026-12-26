import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export const SITE_URL = "https://shirtsmeer.com";

const POSTS_DIRECTORY = path.join(process.cwd(), "content", "posts");
const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=80";


const SLUG_TO_JSON: Record<string, string> = {
  "what-color-shirt-goes-with-grey-pants": "what-color-shirt-goes-with-grey-pants.json",
  "what-color-shirt-goes-with-brown-pants": "brown-pants.json",
  "what-color-shirt-goes-with-navy-pants": "navy-pants.json",
  "what-color-shirt-goes-with-khaki-pants": "khaki-pants.json",
  "what-color-shirt-goes-with-olive-green-pants": "olive-green-pants.json",
  "collars-and-co-dress-collar-polo-review": "collars-and-co.json",
  "charles-tyrwhitt-vs-kamakura-dress-shirts": "charles-tyrwhitt-vs-kamakura.json",
  "untuckit-shirts-sizing-and-fit-guide": "untuckit.json",
  "criquet-shirts-retro-polo-review": "criquet-shirts.json",
  "comfort-colors-1717-vs-gildan-5000-review": "comfort-colors-vs-gildan.json",
  "mens-shirt-collar-types-guide": "shirt-collars.json",
  "poplin-vs-twill-vs-oxford-shirt-fabrics": "shirt-fabrics.json",
  "how-to-style-cuban-camp-collar-shirts": "cuban-collar-styling.json",
  "how-a-dress-shirt-should-fit-guide": "dress-shirt-fit-guide.json",
  "interview-outfit-guide": "interview-outfit-guide.json",
  "what-color-shirt-goes-with-black-pants": "what-color-shirt-goes-with-black-pants.json",
  "linen-pants-men-outfit": "linen-pants-men-outfit.json",
  "dress-pants-with-boots": "dress-pants-with-boots.json",
  "best-chinos-and-shirt-combinations-for-men": "best-chinos-and-shirt-combinations-for-men.json",
  "what-color-pants-go-with-grey-shirt": "what-color-pants-go-with-grey-shirt.json",
  "button-up-vs-button-down-shirt": "button-up-vs-button-down.json",
  "best-white-dress-shirts-for-men": "best-white-dress-shirts-for-men.json",
  "white-button-down-shirts-for-men": "white-button-down-shirts-for-men.json",
  "christmas-casual-outfits-for-men": "christmas-casual-outfits-for-men.json",
  "christmas-dinner-outfits-for-men": "christmas-dinner-outfits-for-men.json",
  "christmas-outfits-for-men": "christmas-outfits-for-men.json",
  "ring-around-the-collar": "ring-around-the-collar.json",
  "yellow-underarm-stains": "yellow-underarm-stains.json",
  "how-to-wash-a-dress-shirt": "how-to-wash-a-dress-shirt.json",
  "coffee-stains-white-shirt": "coffee-stains-white-shirt.json",
  "red-wine-stains-shirt": "red-wine-stains-shirt.json",
  "how-to-iron-a-dress-shirt": "how-to-iron-a-dress-shirt.json",
  "what-color-shirt-goes-with-blue-jeans": "what-color-shirt-goes-with-blue-jeans.json",
  "dress-pants-with-sneakers": "dress-pants-with-sneakers.json",
  "what-color-pants-go-with-blue-shirt": "what-color-pants-go-with-blue-shirt.json",
  "grey-pants-brown-shoes": "grey-pants-brown-shoes.json",
  "black-pants-brown-shoes": "black-pants-brown-shoes.json",
  "what-color-shirt-goes-with-white-pants": "what-color-shirt-goes-with-white-pants.json",
  "how-to-get-rid-of-sweat-stains-on-dress-shirts": "how-to-get-rid-of-sweat-stains-on-dress-shirts.json",
  "do-polyester-shirts-shrink": "do-polyester-shirts-shrink.json",
};


export interface FAQItem {
  question: string;
  answer: string;
  [key: string]: any;
}

export interface Section {
  heading: string;
  paragraphs: string[];
  bullets?: any[];
  [key: string]: any;
}

export interface PostContent {
  quickAnswerTitle?: string;
  quickAnswer?: string;
  intro?: string;
  swatchHeading?: string;
  swatches?: any[];
  sections: Section[];
  faqs?: FAQItem[];
  [key: string]: any;
}

export interface PostMeta {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  description?: string;
  excerpt?: string;
  leadExcerpt?: string;
  shortLabel?: string;
  primaryKeyword: string;
  searchVolume?: number;
  publishedDate: string;
  updatedDate?: string | Date;
  date?: string;
  readTime: string;
  image?: string;
  imageAlt?: string;
  related?: string[];
  faqs?: FAQItem[];
  // Optional absolute href for related entries that are tools/pages, not
  // blog posts (e.g. /shirt-size-calculator). When set, related links use
  // this instead of `/blog/${slug}`.
  href?: string;
  [key: string]: any;
}

export interface PostData {
  frontmatter: PostMeta;
  content: string;
  contentData: PostContent | null;
  [key: string]: any;
}

export const POSTS: PostMeta[] = [
  
{
  slug: "what-color-shirt-goes-with-grey-pants",
  title: "What Color Shirt Goes with Grey Pants? Best Colors & Outfits",
  metaTitle: "What Color Shirt Goes with Grey Pants?",
  metaDescription: "What shirt goes with grey trousers? White, light blue, navy and black are the best colours for grey pants — see 7 shirt colours for light grey vs charcoal, plus shoes.",
  description: "Compare the best shirt colors for grey pants, including white, light blue, navy, black, pink and lavender, with outfit ideas for work and weekends.",
  excerpt: "Find shirt colors that work with light grey, medium grey and charcoal pants, with practical outfit ideas for work, evenings and weekends.",
  leadExcerpt: "Find shirt colors that work with light grey, medium grey and charcoal pants, with practical outfit ideas for work, evenings and weekends.",
  shortLabel: "Grey Pants Combinations",
  primaryKeyword: "what color shirt goes with grey pants",
  publishedDate: "2026-03-15",
  updatedDate: "2026-12-23",
  date: "2026-03-15",
  readTime: "9 min read",
  image: "/sage-shirt-grey-pants-editorial.webp",
  imageAlt: "Sage green shirt paired with tailored grey trousers",
  related: [
    "what-color-shirt-goes-with-navy-pants",
    "what-color-shirt-goes-with-brown-pants",
    "what-color-shirt-goes-with-khaki-pants",
    "what-color-pants-go-with-grey-shirt",
    "poplin-vs-twill-vs-oxford-shirt-fabrics",
    "grey-pants-brown-shoes"
  ],
},
  {
  slug: "what-color-shirt-goes-with-brown-pants",
  title: "What Color Shirt Goes with Brown Pants? 8 Best Matches",
  metaTitle: "What Color Shirt Goes with Brown Pants? 8 Colors",
  metaDescription: "White, cream and light blue work with every shade of brown pants. See all 8 colours by light, medium and dark brown, plus shoes and outfits.",
  description: "Find the best shirt colors for brown pants, including tan, medium and dark chocolate shades. Compare casual and dress-shirt combinations for men.",
  excerpt: "Compare eight shirt colors for light, medium and dark brown pants, with practical outfit combinations for work, weekends and evenings.",
  leadExcerpt: "Compare eight shirt colors for light, medium and dark brown pants, with practical outfit combinations for work, weekends and evenings.",
  shortLabel: "Brown Pants Styling",
  primaryKeyword: "what color shirt goes with brown pants",
  publishedDate: "2026-03-16",
  updatedDate: "2026-12-23",
  date: "2026-03-16",
  readTime: "8 min read",
  image: "/brown-pants-shirt-combinations.webp",
  imageAlt: "Men's brown trousers styled with complementary shirts",
  related: [
    "what-color-shirt-goes-with-khaki-pants",
    "what-color-shirt-goes-with-navy-pants",
    "what-color-shirt-goes-with-olive-green-pants",
    "what-color-shirt-goes-with-grey-pants",
    "what-color-shirt-goes-with-black-pants",
    "color-matcher",
    "what-color-shirt-goes-with-white-pants"
  ],
},
  {
    slug: "what-color-shirt-goes-with-navy-pants",
    title: "What Color Shirt Goes with Navy Pants? 6 Best Combinations",
    metaTitle: "What Color Shirt Goes with Navy Pants? 6 Colors",
    metaDescription: "White, light blue, pink, grey and sage are the best shirts for navy pants. See all 6 combinations, with office and weekend outfits and shoe advice.",
    description: "What color shirt goes with navy blue pants? Compare white, pale blue, pink, light grey and sage, with outfit ideas for work and smart-casual occasions.",
    excerpt: "Find the best shirt colors for navy pants, including white, light blue, pink, grey and sage, with outfit ideas for work and weekends.",
    leadExcerpt: "Find the best shirt colors for navy pants, including white, light blue, pink, grey and sage, with outfit ideas for work and weekends.",
    shortLabel: "Navy Pants Pairing",
    primaryKeyword: "what color shirt goes with navy pants",
    publishedDate: "2026-03-17",
    updatedDate: "2026-12-11",
    date: "2026-03-17",
    readTime: "7 min read",
    image: "/white-shirt-navy-pants-combination.webp",
    imageAlt: "White shirt paired with navy trousers",
    related: ["what-color-shirt-goes-with-grey-pants", "what-color-shirt-goes-with-khaki-pants", "what-color-shirt-goes-with-blue-jeans", "what-color-pants-go-with-blue-shirt", "color-matcher", "collars-and-co-dress-collar-polo-review", "how-a-dress-shirt-should-fit-guide"],
  },
  {
    slug: "what-color-shirt-goes-with-khaki-pants",
    title: "What Color Shirt Goes with Khaki Pants? Men's Guide",
    metaTitle: "Best Shirt Colors for Khakis & Khaki Pants: Men's Guide",
    metaDescription: "What shirt goes with khakis? Navy, white and light blue are the most reliable shirts for khaki pants — see office and casual matches with shade tips.",
    description: "Find shirt colors for khaki pants, including office dress shirts, casual button-downs, and tips for distinguishing khaki, tan and beige.",
    excerpt: "Choose the right shirt for khaki pants with office-ready combinations, casual ideas and clear advice on khaki, tan and beige shades.",
    leadExcerpt: "Choose the right shirt for khaki pants with office-ready combinations, casual ideas and clear advice on khaki, tan and beige shades.",
    shortLabel: "Khaki Pants Rules",
    primaryKeyword: "what color shirt goes with khaki pants",
    publishedDate: "2026-03-18",
    updatedDate: "2026-12-23",
    date: "2026-03-18",
    readTime: "7 min read",
    image: "/khaki-chinos-white-shirt.webp",
    imageAlt: "White shirt styled with classic khaki chinos",
    related: ["what-color-shirt-goes-with-olive-green-pants", "what-color-shirt-goes-with-grey-pants", "untuckit-shirts-sizing-and-fit-guide", "poplin-vs-twill-vs-oxford-shirt-fabrics"],
  },
  {
    slug: "what-color-shirt-goes-with-olive-green-pants",
    title: "What Color Shirt with Olive Green Pants? Top Men's Outfits",
    metaTitle: "What Color Shirt with Olive Pants? Style Guide",
    metaDescription: "White, cream, navy, black and chambray are the best shirts for olive pants. See the full colour matrix, with work, weekend and smart-casual outfits.",
    description: "Find what color shirt goes with olive green pants. Pair olive chinos with white, black, navy, or chambray shirts using our visual color matrix.",
    excerpt: "Olive green pants are the modern sartorial wildcard. Learn how to style green chinos and military trousers with clean, sharp shirt combinations.",
    leadExcerpt: "Olive green pants are the modern sartorial wildcard. Learn how to style green chinos and military trousers with clean, sharp shirt combinations.",
    shortLabel: "Olive Green Chinos",
    primaryKeyword: "olive green pants",
    publishedDate: "2026-03-19",
    updatedDate: "2026-12-11",
    date: "2026-03-19",
    readTime: "7 min read",
    image: "/olive-chinos-cream-shirt-style.webp",
    imageAlt: "Cream shirt paired with olive green chinos",
    related: ["what-color-shirt-goes-with-grey-pants", "what-color-shirt-goes-with-black-pants", "how-to-style-cuban-camp-collar-shirts", "comfort-colors-1717-vs-gildan-5000-review"],
  },
  {
    slug: "collars-and-co-dress-collar-polo-review",
    title: "Collars & Co Dress Collar Polo Review: Fit & Value",
    metaTitle: "Collars & Co Dress Collar Polo Review: Fit & Quality",
    metaDescription: "Worth considering for a structured dress collar on a lightweight stretch polo. Original fit is closer; Relaxed gives more room — compare quality and fit.",
    description: "Should you buy a Collars & Co Dress Collar Polo? Compare Original vs Relaxed fit, performance-poly fabric, care guidance and who it suits. Research-based, not a first-hand wear test.",
    excerpt: "Considering a Collars & Co Dress Collar Polo? Review its fit options, performance fabric, care instructions and whether the structured collar suits your wardrobe.",
    leadExcerpt: "Considering a Collars & Co Dress Collar Polo? Review its fit options, performance fabric, care instructions and whether the structured collar suits your wardrobe.",
    shortLabel: "Collars & Co Review",
    primaryKeyword: "collars and co reviews",
    publishedDate: "2026-03-20",
    updatedDate: "2026-12-11",
    date: "2026-03-20",
    readTime: "8 min read",
    image: "/navy-chinos-blue-shirt.webp",
    imageAlt: "Structured shirt styling with navy chinos",
    related: ["untuckit-shirts-sizing-and-fit-guide", "how-a-dress-shirt-should-fit-guide", "poplin-vs-twill-vs-oxford-shirt-fabrics", "interview-outfit-guide"],
  },
  {
    slug: "charles-tyrwhitt-vs-kamakura-dress-shirts",
    title: "Charles Tyrwhitt vs. Kamakura: Which Dress Shirt Fits Best?",
    metaTitle: "Charles Tyrwhitt vs Kamakura: Shirt Guide",
    metaDescription: "Compare Charles Tyrwhitt and Kamakura shirts by non-iron cotton options, Japanese-made Oxford styles, fit, care, collars and total buying cost.",
    description: "A product-information comparison of Charles Tyrwhitt and Kamakura shirts, covering fabric, collars, fit, care and how to choose the right model.",
    excerpt: "Compare Charles Tyrwhitt and Kamakura by fabric options, collar style, fit, care and delivered cost before choosing a dress shirt.",
    leadExcerpt: "Compare Charles Tyrwhitt and Kamakura by fabric options, collar style, fit, care and delivered cost before choosing a dress shirt.",
    shortLabel: "CT vs Kamakura",
    primaryKeyword: "charles tyrwhitt shirts",
    publishedDate: "2026-03-21",
    updatedDate: "2026-11-16",
    date: "2026-03-21",
    readTime: "5 min read",
    image: "/light-blue-shirt-navy-trousers-editorial.webp",
    imageAlt: "Light blue dress shirt with navy tailored trousers",
    related: ["mens-shirt-collar-types-guide", "poplin-vs-twill-vs-oxford-shirt-fabrics", "what-color-shirt-goes-with-grey-pants"],
  },
  {
    slug: "untuckit-shirts-sizing-and-fit-guide",
    title: "Do Untuckit Shirts Run Small? Sizing Guide",
    metaTitle: "Do Untuckit Shirts Run Small? Sizing Guide",
    metaDescription: "Do Untuckit shirts run small? Yes—men's shirts fit smaller than traditional brands. Compare fits, check measurements, and learn when to size up.",
    description: "Do Untuckit shirts run small? Yes—men's shirts fit smaller than traditional brands. Compare fits, check measurements, and learn when to size up.",
    excerpt: "Do Untuckit shirts run small? Check the official size chart, compare Regular, Slim, Relaxed and Tall fits, and learn when to order one size up.",
    leadExcerpt: "Do Untuckit shirts run small? Check the official size chart, compare Regular, Slim, Relaxed and Tall fits, and learn when to order one size up.",
    shortLabel: "Untuckit Sizing Guide",
    primaryKeyword: "do untuckit shirts run small",
    publishedDate: "2026-03-22",
    updatedDate: "2026-11-21",
    date: "2026-03-22",
    readTime: "7 min read",
    image: "/smart-casual-shirt-trouser-look.webp",
    imageAlt: "Casual shirt styled with tailored trousers",
    related: ["shirt-size-calculator", "how-a-dress-shirt-should-fit-guide", "what-color-shirt-goes-with-khaki-pants", "criquet-shirts-retro-polo-review"],
  },
  {
    slug: "criquet-shirts-retro-polo-review",
    title: "Criquet Shirts Review: Is the Players Polo Worth It?",
    metaTitle: "Criquet Shirts Review: The Players Polo Guide",
    metaDescription: "Research-based Criquet Players shirt guide covering removable collar stays, cotton, Pima and performance fabrics, fit checks, care and styling.",
    description: "A research-based guide to Criquet Players shirts, including the brand’s fabric ranges, removable collar stays, fit and styling.",
    excerpt: "Learn how Criquet Players shirts differ across cotton, Pima and performance ranges, and what to check before ordering.",
    leadExcerpt: "Learn how Criquet Players shirts differ across cotton, Pima and performance ranges, and what to check before ordering.",
    shortLabel: "Criquet Polo Review",
    primaryKeyword: "criquet shirts",
    publishedDate: "2026-03-23",
    updatedDate: "2026-11-16",
    date: "2026-03-23",
    readTime: "5 min read",
    image: "/forest-green-shirt-chinos-editorial.webp",
    imageAlt: "Green shirt with chinos in a smart casual outfit",
    related: ["what-color-shirt-goes-with-brown-pants", "mens-shirt-collar-types-guide", "collars-and-co-dress-collar-polo-review"],
  },
  {
    slug: "comfort-colors-1717-vs-gildan-5000-review",
    title: "Comfort Colors 1717 vs Gildan 5000: Which Is Better?",
    metaTitle: "Comfort Colors 1717 vs Gildan 5000 Review",
    metaDescription: "Compare Comfort Colors 1717 and Gildan 5000 by fabric weight, fibre content, garment dye, fit, care and printing suitability for everyday wear or printing.",
    description: "A specification-based comparison of Comfort Colors 1717 and Gildan 5000, including fabric weight, fit, colour and care.",
    excerpt: "Compare two popular blank tees by weight, cotton composition, fit and intended use before buying for everyday wear or custom printing.",
    leadExcerpt: "Compare two popular blank tees by weight, cotton composition, fit and intended use before buying for everyday wear or custom printing.",
    shortLabel: "Comfort Colors vs Gildan",
    primaryKeyword: "comfort colors t shirts",
    publishedDate: "2026-03-24",
    updatedDate: "2026-11-16",
    date: "2026-03-24",
    readTime: "5 min read",
    image: "/beige-chinos-green-shirt.webp",
    imageAlt: "Olive green shirt with beige chinos",
    related: ["poplin-vs-twill-vs-oxford-shirt-fabrics", "what-color-shirt-goes-with-olive-green-pants", "untuckit-shirts-sizing-and-fit-guide"],
  },
  {
    slug: "mens-shirt-collar-types-guide",
    title: "Men's Shirt Collar Types: 10 Styles Explained",
    metaTitle: "10 Men's Shirt Collar Types Explained",
    metaDescription: "Visual guide to 10 men's shirt collar styles. Match spread, button-down, cutaway, and Cuban collars to your face shape, tie knots, and formal suits.",
    description: "Visual guide to 10 men's shirt collar styles. Match spread, button-down, cutaway, and Cuban collars to your face shape, tie knots, and formal suits.",
    excerpt: "A shirt collar defines your face proportions and suit formality. Learn the differences between semi-spread, point, cutaway, and camp collars.",
    leadExcerpt: "A shirt collar defines your face proportions and suit formality. Learn the differences between semi-spread, point, cutaway, and camp collars.",
    shortLabel: "Shirt Collar Guide",
    primaryKeyword: "mens shirt collar types",
    publishedDate: "2026-03-25",
    updatedDate: "2026-11-16",
    date: "2026-03-25",
    readTime: "5 min read",
    image: "/forest-green-shirt-grey-trousers-outfit.webp",
    imageAlt: "Close-up of a dark green button-down shirt collar and placket",
    related: ["button-up-vs-button-down-shirt", "charles-tyrwhitt-vs-kamakura-dress-shirts", "collars-and-co-dress-collar-polo-review", "how-a-dress-shirt-should-fit-guide"],
  },
{
  slug: "poplin-vs-twill-vs-oxford-shirt-fabrics",
  title: "Broadcloth vs Oxford: Poplin, Twill & Shirt Fabric Guide",
  metaTitle: "Broadcloth vs Oxford vs Poplin & Twill Guide",
  metaDescription:
    "Broadcloth is smooth and dressy; Oxford is textured and relaxed. Poplin is broadcloth by another name — compare all four fabrics, plus twill, here.",
  description:
    "Learn the difference between broadcloth and Oxford, and compare poplin and twill by weave, texture, formality, creasing and use.",
  excerpt:
    "Broadcloth vs Oxford, with a practical comparison of poplin and twill shirt fabrics.",
  leadExcerpt:
    "Broadcloth vs Oxford, with a practical comparison of poplin and twill shirt fabrics.",
  shortLabel: "Broadcloth vs Oxford",
  primaryKeyword: "poplin vs oxford",
  searchVolume: 1900,
  publishedDate: "2026-03-26",
  updatedDate: "2026-12-11",
  date: "2026-03-26",
  readTime: "9 min read",
  image: "/grey-pants-shirt-combinations.webp",
  imageAlt: "Sage green shirt paired with tailored grey trousers",
  related: [
    "charles-tyrwhitt-vs-kamakura-dress-shirts",
    "how-a-dress-shirt-should-fit-guide",
    "interview-outfit-guide",
    "what-color-shirt-goes-with-khaki-pants"
  ],
},
  {
    slug: "how-to-style-cuban-camp-collar-shirts",
    title: "How to Wear a Cuban Collar (Camp Collar) Shirt in 2026",
    metaTitle: "How to Style Cuban Collar Shirts: Men's Guide",
    metaDescription: "Master the Cuban collar (camp collar) shirt trend. How to wear open notch lapels with pleated trousers, linen shorts, loafers, and summer layering.",
    description: "Master the Cuban collar (camp collar) shirt trend. How to wear open notch lapels with pleated trousers, linen shorts, loafers, and summer layering.",
    excerpt: "Camp collar shirts are the ultimate warm-weather statement. Learn how to style retro open collars with chinos and trousers without looking like a tourist.",
    leadExcerpt: "Camp collar shirts are the ultimate warm-weather statement. Learn how to style retro open collars with chinos and trousers without looking like a tourist.",
    shortLabel: "Cuban Collar Styling",
    primaryKeyword: "camp collar shirt styling",
    publishedDate: "2026-03-27",
    updatedDate: "2026-11-16",
    date: "2026-03-27",
    readTime: "5 min read",
    image: "/navy-shirt-khaki-chinos-style.webp",
    imageAlt: "Navy button-down shirt paired with khaki chinos",
    related: ["what-color-shirt-goes-with-olive-green-pants", "what-color-shirt-goes-with-brown-pants", "mens-shirt-collar-types-guide"],
  },
  {
    slug: "how-a-dress-shirt-should-fit-guide",
    title: "How Should a Dress Shirt Fit? Slim, Classic & Athletic",
    metaTitle: "How Should a Dress Shirt Fit? Men's Guide",
    metaDescription: "Check the 5 fit points - collar, shoulder, sleeve, chest and length - for slim, classic and athletic fits, and fix the mistakes that make a shirt look cheap.",
    description: "Complete dress shirt fit guide. Master the 2-finger collar rule, shoulder seam placement, sleeve length at wrist bone, and eliminating muffin tops.",
    excerpt: "Even an expensive bespoke shirt looks cheap if the fit is off. Learn the 5 exact anatomical checkpoints for a perfect dress shirt fit.",
    leadExcerpt: "Even an expensive bespoke shirt looks cheap if the fit is off. Learn the 5 exact anatomical checkpoints for a perfect dress shirt fit.",
    shortLabel: "Dress Shirt Fit Guide",
    primaryKeyword: "how should a dress shirt fit",
    publishedDate: "2026-03-28",
    updatedDate: "2026-11-16",
    date: "2026-03-28",
    readTime: "5 min read",
    image: "/mens-shirt-fit-style-portrait.webp",
    imageAlt: "Well-fitted men's shirt across shoulders and torso",
    related: ["shirt-size-calculator", "untuckit-shirts-sizing-and-fit-guide", "charles-tyrwhitt-vs-kamakura-dress-shirts", "what-color-shirt-goes-with-navy-pants"],
  },
  {
    slug: "interview-outfit-guide",
    title: "Interview Outfit: Best Work Interview Outfits for Men",
    metaTitle: "Men's Interview Outfits: What to Wear",
    metaDescription: "Corporate roles: charcoal or navy suit, white shirt, black Oxfords. Business casual: navy blazer, chinos and loafers. Interview outfits by dress code.",
    description: "Master your next job interview with our complete interview outfit guide. Discover simple interview attire, business casual rules, and shoe pairings.",
    excerpt: "Master your next job interview with our complete interview outfit guide. Discover simple interview attire, business casual rules, and shoe pairings.",
    leadExcerpt: "Master your next job interview with our complete interview outfit guide. Discover simple interview attire, business casual rules, and shoe pairings.",
    shortLabel: "Interview Outfits",
    primaryKeyword: "interview outfit",
    publishedDate: "2026-03-29",
    updatedDate: "2026-12-11",
    date: "2026-03-29",
    readTime: "7 min read",
    image: "/white-shirt-navy-pants-editorial.webp",
    imageAlt: "White dress shirt with navy trousers for an interview",
    related: [
      "what-color-shirt-goes-with-navy-pants",
      "what-color-shirt-goes-with-grey-pants",
      "what-color-shirt-goes-with-khaki-pants"
    ],
  },
{
  slug: "what-color-shirt-goes-with-black-pants",
  title: "What Color Shirt Goes with Black Pants? 7 Best Matches",
  metaTitle: "What Color Shirt Goes with Black Pants? 7 Colors",
  metaDescription: "White, light blue, grey, cream, olive and burgundy are the best shirts for black pants. See all 7 matches, with the shoe and belt rules.",
  description: "What color shirt goes with black pants for men? Compare white, light blue, grey, cream, camel, olive and burgundy, plus shoe and outfit tips.",
  excerpt: "Discover what color shirt goes with black pants. Explore white, light blue, grey, cream, olive and burgundy combinations, plus shoes and outfit ideas for men.",
  leadExcerpt: "Discover what color shirt goes with black pants. Explore white, light blue, grey, cream, olive and burgundy combinations, plus shoes and outfit ideas for men.",
  shortLabel: "Black Pants Outfits",
  primaryKeyword: "what color shirt goes with black pants",
  publishedDate: "2026-11-05",
  updatedDate: "2026-12-11",
  date: "2026-11-05",
  readTime: "10 min read",
  image: "/grey-chinos-black-shirt.webp",
  imageAlt: "Black shirt paired with grey and dark trousers",
  related: [
    "what-color-shirt-goes-with-grey-pants",
    "what-color-shirt-goes-with-navy-pants",
    "what-color-pants-go-with-grey-shirt",
    "interview-outfit-guide",
    "black-pants-brown-shoes"
  ]
},

  {
    slug: "dress-pants-with-boots",
    title: "Dress Pants with Boots for Men: Best Boots & Outfits",
    metaTitle: "Dress Pants with Boots for Men: Best Boots & Outfits",
    metaDescription: "Dress pants with boots for men: see which Chelsea, lace-up and chukka boots work best, how trousers should break, and outfit ideas by color.",
    description: "A practical guide to dress pants with boots for men, covering Chelsea, lace-up and chukka styles, trouser break, color combinations and complete outfits.",
    excerpt: "Compare Chelsea, lace-up and chukka boots for dress pants, with trouser-length advice and outfit combinations for business casual and smart casual settings.",
    leadExcerpt: "Compare Chelsea, lace-up and chukka boots for dress pants, with trouser-length advice and outfit combinations for business casual and smart casual settings.",
    shortLabel: "Dress Pants & Boots",
    primaryKeyword: "dress pants with boots",
    publishedDate: "2026-11-21",
    updatedDate: "2026-12-08",
    date: "2026-11-21",
    readTime: "8 min read",
    image: "/dress-pants-with-boots-men-guide.webp",
    imageAlt: "Man wearing charcoal dress pants with dark brown leather boots",
    related: [
      "dress-pants-with-sneakers",
      "what-color-shirt-goes-with-grey-pants",
      "what-color-shirt-goes-with-khaki-pants",
      "interview-outfit-guide",
      "how-a-dress-shirt-should-fit-guide",
      "grey-pants-brown-shoes",
      "black-pants-brown-shoes"
    ],
  },
  {
    slug: "linen-pants-men-outfit",
    title: "Linen Pants Outfits for Men: Shirts, Shoes & Styling Ideas",
    metaTitle: "Men's Linen Pants: Outfit & Shoe Guide",
    metaDescription: "Learn how to style linen pants for men with the best shirts, colors and shoes. Outfit ideas for white, beige, navy and olive linen trousers.",
    description: "A practical men's guide to linen pants outfits, including shirt colors, footwear, fit, tucking, and combinations for travel, dinners and smart-casual settings.",
    excerpt: "Find the right shirts, shoes and colors for men's linen pants, with practical outfit combinations for white, beige, navy and olive trousers.",
    leadExcerpt: "Find the right shirts, shoes and colors for men's linen pants, with practical outfit combinations for white, beige, navy and olive trousers.",
    shortLabel: "Linen Pants Outfits",
    primaryKeyword: "linen pants men outfit",
    publishedDate: "2026-11-20",
    updatedDate: "2026-11-20",
    date: "2026-11-20",
    readTime: "10 min read",
    image: "/olive-chinos-pink-shirt.webp",
    imageAlt: "Relaxed warm-weather shirt and trouser combination",
    related: [
      "what-color-shirt-goes-with-khaki-pants",
      "what-color-shirt-goes-with-olive-green-pants",
      "what-color-shirt-goes-with-navy-pants",
      "poplin-vs-twill-vs-oxford-shirt-fabrics",
      "how-to-style-cuban-camp-collar-shirts",
      "what-color-shirt-goes-with-white-pants"
    ],
  },

  {
    slug: "best-chinos-and-shirt-combinations-for-men",
    title: "Best Chinos and Shirt Combinations for Men: 6 Colors, Outfit Ideas & Shoes",
    metaTitle: "Best Chinos and Shirt Combinations for Men",
    metaDescription: "Find the best shirts to wear with khaki, navy, olive, grey, beige and black chinos. Get men's outfit combinations, shoe advice and fit tips.",
    description: "A practical guide to matching shirts with men's chinos by color, fabric, fit and occasion, with outfit formulas and footwear advice.",
    excerpt: "Match shirts with khaki, navy, olive, grey, beige and black chinos, then finish each outfit with the right shoes.",
    leadExcerpt: "Match shirts with khaki, navy, olive, grey, beige and black chinos, then finish each outfit with the right shoes.",
    shortLabel: "Chinos & Shirt Combinations",
    primaryKeyword: "best chinos and shirt combinations for men",
    publishedDate: "2026-11-21",
    updatedDate: "2026-11-21",
    date: "2026-11-21",
    readTime: "10 min read",
    image: "/navy-shirt-beige-chinos-outfit.webp",
    imageAlt: "Navy shirt paired with beige chinos",
    related: [
      "what-color-shirt-goes-with-khaki-pants",
      "what-color-shirt-goes-with-olive-green-pants",
      "what-color-shirt-goes-with-navy-pants",
      "poplin-vs-twill-vs-oxford-shirt-fabrics",
      "dress-pants-with-boots",
      "what-color-shirt-goes-with-white-pants"
    ],
  },
  {
    slug: "what-color-pants-go-with-grey-shirt",
    title: "What Color Pants Go with a Grey Shirt? 8 Easy Combinations",
    metaTitle: "Pants to Wear with a Grey Shirt",
    metaDescription: "Find the best pants for a grey shirt, from black and navy to khaki, beige, olive and denim. Compare light grey, medium grey and charcoal outfits.",
    description: "A shade-specific guide to pairing grey shirts with trousers and jeans, including outfit ideas, shoes, fabric and occasion advice.",
    excerpt: "Pair light-grey, medium-grey and charcoal shirts with the right pants, from navy and black to khaki, olive and denim.",
    leadExcerpt: "Pair light-grey, medium-grey and charcoal shirts with the right pants, from navy and black to khaki, olive and denim.",
    shortLabel: "Grey Shirt Pairings",
    primaryKeyword: "what color pants go with a grey shirt",
    publishedDate: "2026-11-21",
    updatedDate: "2026-11-21",
    date: "2026-11-21",
    readTime: "9 min read",
    image: "/white-shirt-olive-trousers-outfit.webp",
    imageAlt: "White shirt paired with olive green trousers",
    related: [
      "what-color-pants-go-with-blue-shirt",
      "what-color-shirt-goes-with-grey-pants",
      "what-color-shirt-goes-with-black-pants",
      "what-color-shirt-goes-with-khaki-pants",
      "what-color-shirt-goes-with-navy-pants",
      "dress-pants-with-boots",
      "what-color-shirt-goes-with-white-pants"
    ],
  },

  {
    slug: "button-up-vs-button-down-shirt",
    title: "Button-Up vs Button-Down Shirts: What's the Difference?",
    metaTitle: "Button-Up vs Button-Down Shirts: What's the Difference?",
    metaDescription: "Button-up vs button-down shirts: learn how collar buttons change the shirt, which style is dressier, and when to wear each with a tie or blazer.",
    description: "Button-up vs button-down shirts: learn how collar buttons change the shirt, which style is dressier, and when to wear each with a tie or blazer.",
    excerpt: "The difference is at the collar: every button-down is a button-up, but not every button-up has collar buttons.",
    leadExcerpt: "The difference is at the collar: every button-down is a button-up, but not every button-up has collar buttons.",
    shortLabel: "Button-Up vs Button-Down",
    primaryKeyword: "button up vs button down",
    publishedDate: "2026-11-24",
    updatedDate: "2026-11-30",
    date: "2026-11-24",
    readTime: "8 min read",
    image: "/forest-green-shirt-grey-trousers-outfit.webp",
    imageAlt: "Close-up of a dark green button-down shirt collar and placket",
    related: ["mens-shirt-collar-types-guide", "poplin-vs-twill-vs-oxford-shirt-fabrics", "how-a-dress-shirt-should-fit-guide"]
  },
  {
    slug: "best-white-dress-shirts-for-men",
    title: "Best White Dress Shirts for Men: How to Choose the Right One",
    metaTitle: "Best White Dress Shirts for Men: Formal Buying Guide",
    metaDescription: "Compare formal white dress shirt fabrics, collars, fit, opacity and easy-care features before choosing a shirt for suits, work or formal occasions.",
    description: "A practical buying guide to white dress shirts for men, covering fabric, collar, fit, opacity and care.",
    excerpt: "Choose a white dress shirt by matching its fabric, collar and fit to your dress code and everyday needs.",
    leadExcerpt: "Choose a white dress shirt by matching its fabric, collar and fit to your dress code and everyday needs.",
    shortLabel: "White Dress Shirt Guide",
    primaryKeyword: "best white dress shirts for men",
    publishedDate: "2026-11-24",
    updatedDate: "2026-11-24",
    date: "2026-11-24",
    readTime: "9 min read",
    image: "/white-shirt-navy-pants-editorial.webp",
    imageAlt: "White dress shirt paired with navy tailored trousers",
    related: ["charles-tyrwhitt-vs-kamakura-dress-shirts", "mens-shirt-collar-types-guide", "poplin-vs-twill-vs-oxford-shirt-fabrics"]
  },
  {
    slug: "white-button-down-shirts-for-men",
    title: "White Button-Down Shirts for Men: Oxford, Casual and Smart-Casual Guide",
    metaTitle: "White Button-Down Shirts for Men: Oxford Casual Guide",
    metaDescription: "Choose a white Oxford button-down shirt for men: compare Oxford and casual fabrics, collar styles and fit, with chinos-and-jeans outfit ideas.",
    description: "A guide to men's white button-down shirts, including Oxford fabric, fit, styling and buying checks.",
    excerpt: "Learn how to choose and style a white button-down shirt with chinos, jeans and smart-casual outfits.",
    leadExcerpt: "Learn how to choose and style a white button-down shirt with chinos, jeans and smart-casual outfits.",
    shortLabel: "White Button-Down Guide",
    primaryKeyword: "white button down shirts for men",
    publishedDate: "2026-11-24",
    updatedDate: "2026-11-24",
    date: "2026-11-24",
    readTime: "8 min read",
    image: "/smart-casual-shirt-trouser-look.webp",
    imageAlt: "White casual shirt styled with tailored trousers",
    related: ["button-up-vs-button-down-shirt", "best-white-dress-shirts-for-men", "poplin-vs-twill-vs-oxford-shirt-fabrics", "what-color-shirt-goes-with-blue-jeans"]
  },

  {
    slug: "christmas-casual-outfits-for-men",
    title: "Christmas Casual Outfits for Men: 7 Easy House-Party Looks",
    metaTitle: "Christmas Casual Outfits for Men: 7 House-Party Looks",
    metaDescription: "Seven easy casual Christmas outfits for men - Oxford shirts, chinos, flannel and knitwear with shoe pairings for house parties and family days. Pick a look.",
    description: "A practical guide to casual Christmas outfits for men, with shirt-led combinations, winter layers, trousers, footwear, restrained festive colors and tropical Christmas shirt styling.",
    excerpt: "Find easy casual Christmas outfits for men, from Oxford shirts and chinos to flannel, knitwear, dark denim and Christmas Hawaiian shirts.",
    leadExcerpt: "Find easy casual Christmas outfits for men, from Oxford shirts and chinos to flannel, knitwear, dark denim and Christmas Hawaiian shirts.",
    shortLabel: "Casual Christmas Outfits",
    primaryKeyword: "christmas casual outfits men",
    publishedDate: "2026-12-05",
    updatedDate: "2026-12-06",
    date: "2026-12-05",
    readTime: "10 min read",
    image: "/forest-green-shirt-chinos-editorial.webp",
    imageAlt: "Forest-green shirt styled with chinos for a relaxed winter outfit",
    related: ["christmas-outfits-for-men", "christmas-dinner-outfits-for-men", "best-chinos-and-shirt-combinations-for-men", "poplin-vs-twill-vs-oxford-shirt-fabrics", "dress-pants-with-boots"]
  },
  {
    slug: "christmas-dinner-outfits-for-men",
    title: "Christmas Dinner Outfits for Men: Formal Dinner Looks",
    metaTitle: "Christmas Dinner Outfits for Men: Formal Dinner Guide",
    metaDescription: "For Christmas dinner, match the setting: Oxford and chinos at home, a knit polo for smart casual, or a dress shirt and tailored trousers for a restaurant.",
    description: "A setting-by-setting guide to men's Christmas dinner outfits, including family meals, dinners with in-laws, upscale restaurants and evening dinners.",
    excerpt: "Choose a Christmas dinner outfit that fits the venue, from an Oxford shirt and chinos to tailored trousers and a blazer.",
    leadExcerpt: "Choose a Christmas dinner outfit that fits the venue, from an Oxford shirt and chinos to tailored trousers and a blazer.",
    shortLabel: "Christmas Dinner Outfits",
    primaryKeyword: "christmas dinner outfit mens",
    publishedDate: "2026-12-05",
    updatedDate: "2026-12-11",
    date: "2026-12-05",
    readTime: "8 min read",
    image: "/white-shirt-navy-pants-style.webp",
    imageAlt: "White shirt and navy trousers for a smart dinner outfit",
    related: ["christmas-outfits-for-men", "christmas-casual-outfits-for-men", "mens-shirt-collar-types-guide", "best-chinos-and-shirt-combinations-for-men", "dress-pants-with-boots"]
  },
  {
    slug: "christmas-outfits-for-men",
    title: "Men's Christmas Outfits: What to Wear for Every Occasion",
    metaTitle: "Men's Christmas Outfits for Every Dress Code",
    metaDescription: "One hub for every Christmas dress code: casual, smart-casual, office-party and formal dinner outfits, with shirts, trousers, shoes and colours.",
    description: "A complete men's Christmas outfit guide covering casual, smart-casual, office-party and formal dress codes, plus shirts, trousers, shoes and seasonal colors.",
    excerpt: "Find the right men's Christmas outfit for family gatherings, parties, office events and formal dinners with practical outfit formulas.",
    leadExcerpt: "Find the right men's Christmas outfit for family gatherings, parties, office events and formal dinners with practical outfit formulas.",
    shortLabel: "Men's Christmas Outfits",
    primaryKeyword: "christmas outfits for men",
    publishedDate: "2026-12-05",
    updatedDate: "2026-12-11",
    date: "2026-12-05",
    readTime: "10 min read",
    image: "/smart-casual-shirt-trouser-look.webp",
    imageAlt: "Smart-casual men's shirt and trouser combination suitable for a holiday gathering",
    related: ["christmas-casual-outfits-for-men", "christmas-dinner-outfits-for-men", "interview-outfit-guide", "best-chinos-and-shirt-combinations-for-men", "dress-pants-with-boots", "color-matcher"]
  },
  {
    slug: "ring-around-the-collar",
    title: "How to Remove Ring Around the Collar from a Dress Shirt",
    metaTitle: "How to Remove Ring Around the Collar from a Shirt",
    metaDescription: "Remove ring around the collar from a dress shirt with pre-treatment, gentle rubbing and a wash. Learn what causes the mark and how to stop it returning.",
    description: "A practical guide to removing ring around the collar from dress shirts, including pre-treatment, washing, and habits that help prevent the mark from returning.",
    excerpt: "Treat the collar before washing, work the treatment in gently with your fingertips, and wash as the care label directs to remove ring around the collar.",
    leadExcerpt: "Treat the collar before washing, work the treatment in gently with your fingertips, and wash as the care label directs to remove ring around the collar.",
    shortLabel: "Ring Around the Collar",
    primaryKeyword: "ring around the collar",
    publishedDate: "2026-12-11",
    updatedDate: "2026-12-11",
    date: "2026-12-11",
    readTime: "5 min read",
    image: "/images/articles/ring-around-the-collar.svg",
    imageAlt: "Illustration of a dress shirt collar with a highlighted ring-around-the-collar stain under a magnifier",
    related: ["yellow-underarm-stains", "how-to-wash-a-dress-shirt", "mens-shirt-collar-types-guide", "best-white-dress-shirts-for-men", "how-to-get-rid-of-sweat-stains-on-dress-shirts"],
  },
  {
    slug: "yellow-underarm-stains",
    title: "How to Remove Yellow Underarm Stains from White Shirts",
    metaTitle: "How to Remove Yellow Underarm Stains from White Shirts",
    metaDescription: "Remove yellow underarm stains from white shirts with soaking, oxygen-based remover or baking soda paste. Learn what causes them and how to prevent them.",
    description: "A practical guide to removing yellow underarm stains from white shirts, including soaking, pre-treatment, washing, and habits that help prevent the stains.",
    excerpt: "Soak the underarm area with an oxygen-based stain remover or a baking soda paste, then wash as the care label directs to remove yellow underarm stains.",
    leadExcerpt: "Soak the underarm area with an oxygen-based stain remover or a baking soda paste, then wash as the care label directs to remove yellow underarm stains.",
    shortLabel: "Yellow Underarm Stains",
    primaryKeyword: "yellow underarm stains",
    publishedDate: "2026-12-11",
    updatedDate: "2026-12-11",
    date: "2026-12-11",
    readTime: "5 min read",
    image: "/images/articles/yellow-underarm-stains.svg",
    imageAlt: "Illustration of a white dress shirt with yellow underarm stains highlighted",
    related: ["ring-around-the-collar", "how-to-wash-a-dress-shirt", "best-white-dress-shirts-for-men", "white-button-down-shirts-for-men", "how-to-get-rid-of-sweat-stains-on-dress-shirts"],
  },
  {
    slug: "how-to-wash-a-dress-shirt",
    title: "How to Wash a Dress Shirt: A Step-by-Step Guide",
    metaTitle: "How to Wash a Dress Shirt Without Ruining It",
    metaDescription: "Learn how to wash a dress shirt by hand or machine: care labels, water temperature, detergent, drying and ironing, plus the mistakes that damage shirts.",
    description: "A practical guide to washing dress shirts at home, covering care labels, water temperature, detergent, drying, and the mistakes that damage shirts.",
    excerpt: "Read the care label, wash with similar colours on a gentle cycle, remove promptly, and hang to dry to keep a dress shirt looking its best.",
    leadExcerpt: "Read the care label, wash with similar colours on a gentle cycle, remove promptly, and hang to dry to keep a dress shirt looking its best.",
    shortLabel: "Washing a Dress Shirt",
    primaryKeyword: "how to wash a dress shirt",
    publishedDate: "2026-12-11",
    updatedDate: "2026-12-11",
    date: "2026-12-11",
    readTime: "6 min read",
    image: "/images/articles/how-to-wash-a-dress-shirt.svg",
    imageAlt: "Illustration of a dress shirt surrounded by wash bubbles and water",
    related: ["how-to-iron-a-dress-shirt", "ring-around-the-collar", "yellow-underarm-stains", "poplin-vs-twill-vs-oxford-shirt-fabrics", "how-to-get-rid-of-sweat-stains-on-dress-shirts"],
  },
  {
    slug: "coffee-stains-white-shirt",
    title: "How to Remove Coffee Stains from a White Shirt",
    metaTitle: "How to Remove Coffee Stains from a White Shirt",
    metaDescription: "Remove coffee stains from a white shirt by blotting, rinsing with cold water, pre-treating with detergent and washing as the care label directs.",
    description: "A practical guide to removing coffee stains from white shirts, including fresh stains, dried stains, and what to avoid.",
    excerpt: "Blot a coffee stain at once, rinse from the back with cold water, pre-treat with detergent, and wash as the care label directs.",
    leadExcerpt: "Blot a coffee stain at once, rinse from the back with cold water, pre-treat with detergent, and wash as the care label directs.",
    shortLabel: "Coffee Stain Removal",
    primaryKeyword: "coffee stains white shirt",
    publishedDate: "2026-12-11",
    updatedDate: "2026-12-11",
    date: "2026-12-11",
    readTime: "5 min read",
    image: "/images/articles/coffee-stains-white-shirt.svg",
    imageAlt: "Illustration of a white shirt with a coffee splash beside a cup of coffee",
    related: ["red-wine-stains-shirt", "how-to-wash-a-dress-shirt", "best-white-dress-shirts-for-men", "white-button-down-shirts-for-men"],
  },
  {
    slug: "red-wine-stains-shirt",
    title: "How to Remove Red Wine Stains from a Shirt",
    metaTitle: "How to Remove Red Wine Stains from a Shirt",
    metaDescription: "Remove red wine stains from a shirt by blotting, flushing with cold water, pre-treating with detergent and washing as the care label directs.",
    description: "A practical guide to removing red wine stains from shirts, including fresh stains, dried stains, and what to avoid.",
    excerpt: "Blot a red wine stain at once, flush it from the back with cold water, pre-treat with detergent, and wash as the care label directs.",
    leadExcerpt: "Blot a red wine stain at once, flush it from the back with cold water, pre-treat with detergent, and wash as the care label directs.",
    shortLabel: "Red Wine Stain Removal",
    primaryKeyword: "red wine stains shirt",
    publishedDate: "2026-12-11",
    updatedDate: "2026-12-11",
    date: "2026-12-11",
    readTime: "5 min read",
    image: "/images/articles/red-wine-stains-shirt.svg",
    imageAlt: "Illustration of a white shirt with a red splash stain",
    related: ["coffee-stains-white-shirt", "how-to-wash-a-dress-shirt", "best-white-dress-shirts-for-men", "interview-outfit-guide"],
  },
  {
    slug: "how-to-iron-a-dress-shirt",
    title: "How to Iron a Dress Shirt: Step-by-Step Guide",
    metaTitle: "How to Iron a Dress Shirt: Step-by-Step Guide",
    metaDescription: "Learn how to iron a dress shirt in the right order: collar, cuffs, sleeves, yoke, back and front. Includes iron settings, steam tips and crease-free storage.",
    description: "A practical guide to ironing a dress shirt, covering iron settings, the order to press each part, steam, and storage.",
    excerpt: "Iron the collar first, then the cuffs, sleeves, yoke and back, finishing with the front panels. Hang the shirt at once so the finish lasts.",
    leadExcerpt: "Iron the collar first, then the cuffs, sleeves, yoke and back, finishing with the front panels. Hang the shirt at once so the finish lasts.",
    shortLabel: "Ironing a Dress Shirt",
    primaryKeyword: "how to iron a dress shirt",
    publishedDate: "2026-12-11",
    updatedDate: "2026-12-11",
    date: "2026-12-11",
    readTime: "5 min read",
    image: "/images/articles/how-to-iron-a-dress-shirt.svg",
    imageAlt: "Illustration of a steam iron pressing a dress shirt",
    related: ["how-to-wash-a-dress-shirt", "how-a-dress-shirt-should-fit-guide", "poplin-vs-twill-vs-oxford-shirt-fabrics", "mens-shirt-collar-types-guide", "how-to-get-rid-of-sweat-stains-on-dress-shirts"],
  },
  {
    slug: "what-color-shirt-goes-with-blue-jeans",
    title: "What Color Shirt Goes With Blue Jeans? Best Colors by Wash",
    metaTitle: "What Color Shirt Goes With Blue Jeans?",
    metaDescription: "White, light blue, pink, olive and burgundy are the best shirts for blue jeans. See the best colours for light, mid and dark wash, plus shoes.",
    description: "Find the best shirt colors for blue jeans by wash: navy and olive for light blue jeans, white and pink for mid-blue, and light shirts for dark indigo.",
    excerpt: "Match your shirt to your denim wash: the best colors for light, mid and dark blue jeans, combinations to avoid, and shoe pairings.",
    leadExcerpt: "Match your shirt to your denim wash: the best colors for light, mid and dark blue jeans, combinations to avoid, and shoe pairings.",
    shortLabel: "Blue Jeans Combinations",
    primaryKeyword: "what color shirt goes with blue jeans",
    publishedDate: "2026-12-11",
    updatedDate: "2026-12-11",
    date: "2026-12-11",
    readTime: "8 min read",
    image: "/images/articles/what-color-shirt-goes-with-blue-jeans.svg",
    imageAlt: "Illustration of light, mid and dark wash blue jeans side by side",
    related: ["what-color-pants-go-with-blue-shirt", "what-color-shirt-goes-with-navy-pants", "what-color-shirt-goes-with-black-pants", "white-button-down-shirts-for-men", "button-up-vs-button-down-shirt", "color-matcher"],
  },
  {
    slug: "dress-pants-with-sneakers",
    title: "Dress Pants With Sneakers: How to Wear Them Well",
    metaTitle: "Dress Pants With Sneakers for Men: How to Wear Them",
    metaDescription: "Yes, dress pants work with clean, minimal sneakers and little or no break. See which sneakers, colours and occasions work — and which do not.",
    description: "A practical guide to wearing dress pants with sneakers: which sneakers work, trouser length and break, color combinations, socks and occasions to avoid.",
    excerpt: "Wear dress pants with sneakers without looking sloppy: minimal sneaker choices, trouser break, color combinations and occasion rules.",
    leadExcerpt: "Wear dress pants with sneakers without looking sloppy: minimal sneaker choices, trouser break, color combinations and occasion rules.",
    shortLabel: "Dress Pants & Sneakers",
    primaryKeyword: "dress pants with sneakers",
    publishedDate: "2026-12-11",
    updatedDate: "2026-12-11",
    date: "2026-12-11",
    readTime: "8 min read",
    image: "/images/articles/dress-pants-with-sneakers.svg",
    imageAlt: "Illustration of tailored dress pant hems worn with white sneakers",
    related: ["dress-pants-with-boots", "what-color-shirt-goes-with-khaki-pants", "what-color-shirt-goes-with-grey-pants", "best-chinos-and-shirt-combinations-for-men", "color-matcher", "grey-pants-brown-shoes", "black-pants-brown-shoes"],
  },
  {
    slug: "what-color-pants-go-with-blue-shirt",
    title: "What Color Pants Go With a Blue Shirt? Men's Combinations by Shade",
    metaTitle: "What Color Pants Go With a Blue Shirt?",
    metaDescription: "Navy, khaki, grey, stone and olive pants all work with a blue shirt — see the best combinations for light, mid and dark blue shades, plus jeans and shoes.",
    description: "A shade-by-shade guide to pairing men's blue shirts with trousers and jeans: light blue with navy and charcoal, navy shirts with khaki and stone, plus shoes and combinations to avoid.",
    excerpt: "Match your trousers to your blue shirt shade: light blue with navy, mid-blue with stone, navy with khaki — plus jeans, shoes and combinations to avoid.",
    leadExcerpt: "Match your trousers to your blue shirt shade: light blue with navy, mid-blue with stone, navy with khaki — plus jeans, shoes and combinations to avoid.",
    shortLabel: "Blue Shirt Pairings",
    primaryKeyword: "what color pants go with a blue shirt",
    publishedDate: "2026-12-12",
    updatedDate: "2026-12-12",
    date: "2026-12-12",
    readTime: "8 min read",
    image: "/images/articles/what-color-pants-go-with-blue-shirt.svg",
    imageAlt: "Illustration of a blue shirt above navy, khaki, grey, stone and olive trouser colour swatches",
    related: ["what-color-shirt-goes-with-blue-jeans", "what-color-shirt-goes-with-navy-pants", "what-color-pants-go-with-grey-shirt", "what-color-shirt-goes-with-khaki-pants", "what-color-shirt-goes-with-grey-pants", "color-matcher"],
  },
  {
    slug: "grey-pants-brown-shoes",
    title: "Grey Pants With Brown Shoes: What Color Shoes to Wear",
    metaTitle: "Grey Pants and Brown Shoes: What Color Shoes to Wear?",
    metaDescription: "Brown shoes work with grey pants — tan with light grey, cognac with mid-grey, dark brown with charcoal. Belt, formality and what to avoid, explained.",
    description: "Do brown shoes go with grey pants? Yes — match the brown to the grey shade: tan for light grey, cognac for mid-grey, dark brown for charcoal, plus belt and formality rules.",
    excerpt: "Tan with light grey, cognac with mid-grey, dark brown with charcoal — which brown shoes to wear with grey pants, belt rules, and brown vs black.",
    leadExcerpt: "Tan with light grey, cognac with mid-grey, dark brown with charcoal — which brown shoes to wear with grey pants, belt rules, and brown vs black.",
    shortLabel: "Grey Pants & Brown Shoes",
    primaryKeyword: "grey pants brown shoes",
    publishedDate: "2026-12-21",
    updatedDate: "2026-12-21",
    date: "2026-12-21",
    readTime: "7 min read",
    image: "/images/articles/grey-pants-brown-shoes.svg",
    imageAlt: "Illustration of grey trousers with a brown belt and brown shoes above grey and brown colour swatches",
    related: ["what-color-shirt-goes-with-grey-pants", "what-color-shirt-goes-with-brown-pants", "dress-pants-with-boots", "dress-pants-with-sneakers", "what-color-pants-go-with-blue-shirt", "color-matcher", "black-pants-brown-shoes"],
  },
  {
    slug: "black-pants-brown-shoes",
    title: "Black Pants With Brown Shoes: Can You Wear Them?",
    metaTitle: "Can You Wear Brown Shoes With Black Pants?",
    metaDescription: "Yes, you can wear brown shoes with black pants — dark brown is safest, tan is casual contrast. Belt, formality and when black shoes win, explained.",
    description: "Can you wear brown shoes with black pants? Yes — dark brown for tailored trousers, cognac for business casual, tan for chinos and jeans, plus the brown-belt rule.",
    excerpt: "Dark brown is safest, cognac adds warmth, tan is casual contrast — which brown shoes to wear with black pants, belt rules, and when black shoes win.",
    leadExcerpt: "Dark brown is safest, cognac adds warmth, tan is casual contrast — which brown shoes to wear with black pants, belt rules, and when black shoes win.",
    shortLabel: "Black Pants & Brown Shoes",
    primaryKeyword: "black pants brown shoes",
    publishedDate: "2026-12-21",
    updatedDate: "2026-12-21",
    date: "2026-12-21",
    readTime: "7 min read",
    image: "/images/articles/black-pants-brown-shoes.svg",
    imageAlt: "Illustration of black trousers with a brown belt and brown shoes above black and brown colour swatches",
    related: ["what-color-shirt-goes-with-black-pants", "grey-pants-brown-shoes", "dress-pants-with-boots", "dress-pants-with-sneakers", "what-color-shirt-goes-with-brown-pants", "color-matcher"],
  },
  {
    slug: "what-color-shirt-goes-with-white-pants",
    title: "What Color Shirt Goes With White Pants?",
    metaTitle: "What Color Shirt Goes With White Pants?",
    metaDescription: "Grey, brown, navy, black and light blue shirts all work with white pants. Shade-by-shade pairings, shoes, belts and white-on-white rules, explained.",
    description: "What color shirt goes with white pants? Grey is easiest, navy smartest, brown warmest, light blue the summer classic — plus shoes, belts and white-on-white rules.",
    excerpt: "Grey is easiest, navy smartest, brown warmest, light blue the summer classic — shirt colours for white pants, plus shoes, belts and what to avoid.",
    leadExcerpt: "Grey is easiest, navy smartest, brown warmest, light blue the summer classic — shirt colours for white pants, plus shoes, belts and what to avoid.",
    shortLabel: "White Pants Shirt Guide",
    primaryKeyword: "what color shirt goes with white pants",
    publishedDate: "2026-12-21",
    updatedDate: "2026-12-21",
    date: "2026-12-21",
    readTime: "7 min read",
    image: "/images/articles/what-color-shirt-goes-with-white-pants.svg",
    imageAlt: "Illustration of white trousers with a tan belt and tan shoes above white, grey, brown, navy, black and light blue colour swatches",
    related: ["what-color-pants-go-with-grey-shirt", "what-color-shirt-goes-with-brown-pants", "what-color-shirt-goes-with-navy-pants", "linen-pants-men-outfit", "best-chinos-and-shirt-combinations-for-men", "color-matcher"],
  },
  {
    slug: "how-to-get-rid-of-sweat-stains-on-dress-shirts",
    title: "How to Get Rid of Sweat Stains on Dress Shirts",
    metaTitle: "How to Get Rid of Sweat Stains on Dress Shirts",
    metaDescription: "Get rid of fresh sweat stains on dress shirts the same day: cool rinse, pre-treat, wash and air-dry — by colour and fabric, plus prevention that works.",
    description: "How to get rid of sweat stains on dress shirts: treat fresh marks the same day with a cool rinse and pre-treatment, by colour and fabric, plus prevention.",
    excerpt: "Fresh sweat stains come out easily if you treat them the same day — cool rinse, pre-treat, wash, air-dry. By colour and fabric, plus how to prevent them.",
    leadExcerpt: "Fresh sweat stains come out easily if you treat them the same day — cool rinse, pre-treat, wash, air-dry. By colour and fabric, plus how to prevent them.",
    shortLabel: "Sweat Stains on Dress Shirts",
    primaryKeyword: "how to get rid of sweat stains on dress shirts",
    publishedDate: "2026-12-22",
    updatedDate: "2026-12-22",
    date: "2026-12-22",
    readTime: "7 min read",
    image: "/images/articles/how-to-get-rid-of-sweat-stains-on-dress-shirts.svg",
    imageAlt: "Illustration of a white dress shirt with pale blue underarm marks above white, light blue, grey, pink, navy and black colour swatches",
    related: ["yellow-underarm-stains", "how-to-wash-a-dress-shirt", "ring-around-the-collar", "how-to-iron-a-dress-shirt", "coffee-stains-white-shirt", "best-white-dress-shirts-for-men"],
  },
  {
    slug: "do-polyester-shirts-shrink",
    title: "Do Polyester Shirts Shrink? Cotton, Polos and Blends Explained",
    metaTitle: "Do Polyester Shirts Shrink? Cotton & Polo Guide",
    metaDescription: "Do polyester shirts shrink? Barely in a normal wash. Cotton, polos and blends explained — how much each shrinks, safe wash settings and rescue tips.",
    description: "Do polyester shirts shrink? Barely in a normal wash — heat is the risk. How much cotton, polo shirts and poly-cotton blends shrink, and how to prevent it.",
    excerpt: "Polyester barely shrinks in a normal wash; cotton shrinks in the first wash, mostly in length. Blends, polos, safe settings and rescue tips explained.",
    leadExcerpt: "Polyester barely shrinks in a normal wash; cotton shrinks in the first wash, mostly in length. Blends, polos, safe settings and rescue tips explained.",
    shortLabel: "Do Shirts Shrink?",
    primaryKeyword: "do polyester shirts shrink",
    publishedDate: "2026-12-26",
    updatedDate: "2026-12-26",
    date: "2026-12-26",
    readTime: "7 min read",
    image: "/images/articles/do-polyester-shirts-shrink.svg",
    imageAlt: "Illustration of a large white shirt beside a smaller light blue shirt with arrows showing shrinkage, above polyester, poly-cotton, cotton, polo, linen and stretch fabric swatches",
    related: ["how-to-wash-a-dress-shirt", "how-to-iron-a-dress-shirt", "how-a-dress-shirt-should-fit-guide", "poplin-vs-twill-vs-oxford-shirt-fabrics", "how-to-get-rid-of-sweat-stains-on-dress-shirts", "shirt-size-calculator"],
  },
];

export function getPostSlugs(): string[] {
  return POSTS.map((post) => post.slug);
}

export function getPostBySlug(slug: string): PostData | null {
  const fallback = POSTS.find((p) => p.slug === slug);
  if (!fallback) return null;

  // 1. Check if .mdx file exists (Grey Pants)
  const mdxPath = path.join(POSTS_DIRECTORY, `${slug}.mdx`);
  let mdxContent = "";
  if (fs.existsSync(mdxPath)) {
    try {
      const raw = fs.readFileSync(mdxPath, "utf8");
      const clean = raw.replace(/^```[a-z]*\r?\n/, "").trimStart();
      const { content } = matter(clean);
      mdxContent = content.replace(/^---[\s\S]*?---\r?\n?/, "").trim();
    } catch (err) {
      console.error("MDX Read Error:", err);
    }
  }

  // 2. Check if .json file exists
  const jsonFileName = SLUG_TO_JSON[slug];
  let contentData: PostContent | null = null;
  if (jsonFileName) {
    const jsonPath = path.join(POSTS_DIRECTORY, jsonFileName);
    if (fs.existsSync(jsonPath)) {
      try {
        const rawJson = fs.readFileSync(jsonPath, "utf8");
        contentData = JSON.parse(rawJson);
      } catch (err) {
        console.error("JSON Read Error:", err);
      }
    }
  }

  return {
    frontmatter: fallback,
    content: mdxContent,
    contentData,
  };
}

export function getAllPosts(): PostData[] {
  const slugs = getPostSlugs();
  return slugs
    .map((slug) => getPostBySlug(slug))
    .filter((post): post is PostData => post !== null);
}

export function getRelatedPosts(currentSlug: string, relatedSlugs: string[]): PostMeta[] {
  const targetSlugs = relatedSlugs && relatedSlugs.length > 0
    ? relatedSlugs
    : POSTS.filter(p => p.slug !== currentSlug).map(p => p.slug).slice(0, 3);

  // Tool / hub pages that are not blog posts but are valid related targets.
  const TOOL_PAGES: Record<string, PostMeta> = {
    "shirt-size-calculator": {
      slug: "shirt-size-calculator",
      title: "Shirt Size Calculator: Find Your Dress Shirt Size",
      metaTitle: "Shirt Size Calculator: Find Your Dress Shirt Size",
      metaDescription: "Enter your neck, sleeve and chest measurements to find your dress shirt size in US and EU sizing.",
      primaryKeyword: "shirt size calculator",
      publishedDate: "2026-12-10",
      readTime: "2 min read",
      href: "/shirt-size-calculator",
    },
    "color-matcher": {
      slug: "color-matcher",
      title: "Color Wheel for Clothes: Interactive Shirt & Pant Color Matcher",
      metaTitle: "Color Wheel for Clothes: Outfit Color Matcher",
      metaDescription: "Use our interactive color wheel for clothes to find matching shirt and pant combinations.",
      primaryKeyword: "color wheel for clothes",
      publishedDate: "2026-03-15",
      readTime: "2 min read",
      href: "/color-matcher",
    },
  };

  return targetSlugs
    .filter((slug) => slug !== currentSlug)
    .map((slug) => {
      if (TOOL_PAGES[slug]) return TOOL_PAGES[slug];
      const post = getPostBySlug(slug);
      return post ? post.frontmatter : null;
    })
    .filter((post): post is PostMeta => post !== null);
}
