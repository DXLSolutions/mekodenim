const IMG = "https://media.base44.com/images/public/6b1bd3982b9cbe61ff0b12b4";

export type Product = {
  slug: string;
  code: string;
  name: string;
  category: string;
  categoryName: string;
  image: string;
  alt: string;
  summary: string;
  description: string;
  highlights: { label: string; value: string }[];
  specs: { label: string; value: string }[];
  applications: string;
};

export const PRODUCTS: Product[] = [
  {
    slug: "deep-indigo-rigid-denim",
    code: "MDM-DF-101",
    name: "Deep Indigo Rigid Denim",
    category: "denim-fabric",
    categoryName: "Denim Fabric",
    image: `${IMG}/6148ac47c98a587c67ce83475df958dc_generated_image.png`,
    alt: "Folded roll of deep indigo denim fabric showing twill texture and a white selvedge edge",
    summary: "A rigid 3x1 twill in deep indigo, built for jeans that hold their shape.",
    description:
      "A densely woven rigid denim with a clear diagonal twill line and a deep indigo face. The fabric is intended for five-pocket constructions where a crisp, structured break-in is wanted rather than stretch recovery.",
    highlights: [
      { label: "Composition", value: "100% cotton" },
      { label: "Weight", value: "12.5 oz" },
    ],
    specs: [
      { label: "Article code", value: "MDM-DF-101" },
      { label: "Composition", value: "100% cotton" },
      { label: "Weight", value: "12.5 oz" },
      { label: "Width", value: "150 cm" },
      { label: "Finish", value: "Rigid, loomstate" },
      { label: "Shade", value: "Deep indigo" },
    ],
    applications: "Five-pocket jeans, jackets, workwear",
  },
  {
    slug: "black-stretch-denim",
    code: "MDM-DF-102",
    name: "Black Stretch Denim",
    category: "denim-fabric",
    categoryName: "Denim Fabric",
    image: `${IMG}/e599ea5387fa0ad89cd994bd96467a0e_generated_image.png`,
    alt: "Close-up of black stretch denim showing a tight diagonal twill weave",
    summary: "A jet-black stretch denim with a tight weave and a clean surface.",
    description:
      "A compact twill with a small elastane content for comfort through the seat and thigh. The shade is dyed jet black and stays deep through washing, which suits slim and tapered blocks.",
    highlights: [
      { label: "Composition", value: "98% cotton, 2% elastane" },
      { label: "Weight", value: "10 oz" },
    ],
    specs: [
      { label: "Article code", value: "MDM-DF-102" },
      { label: "Composition", value: "98% cotton, 2% elastane" },
      { label: "Weight", value: "10 oz" },
      { label: "Width", value: "145 cm" },
      { label: "Finish", value: "Sanforized" },
      { label: "Shade", value: "Jet black" },
    ],
    applications: "Slim and tapered jeans, stretch jackets",
  },
  {
    slug: "selvedge-denim-14oz",
    code: "MDM-DF-103",
    name: "Selvedge Denim, 14 oz",
    category: "denim-fabric",
    categoryName: "Denim Fabric",
    image: `${IMG}/3535765af4e473ad5d2e9a8f504684dd_generated_image.png`,
    alt: "Folded selvedge denim showing the clean white edge with a fine red line",
    summary: "A narrow-loom selvedge denim with a clean edge and an unsanforized hand.",
    description:
      "Woven on a narrow loom with a finished selvedge edge, so the outseam can be left raw. Supplied unsanforized for buyers who plan their own shrink and wash development.",
    highlights: [
      { label: "Composition", value: "100% cotton" },
      { label: "Weight", value: "14 oz" },
    ],
    specs: [
      { label: "Article code", value: "MDM-DF-103" },
      { label: "Composition", value: "100% cotton" },
      { label: "Weight", value: "14 oz" },
      { label: "Width", value: "80 cm" },
      { label: "Finish", value: "Raw, unsanforized" },
      { label: "Shade", value: "Natural indigo" },
    ],
    applications: "Selvedge jeans, limited runs, raw denim",
  },
  {
    slug: "straight-leg-five-pocket-jean",
    code: "MDM-DG-201",
    name: "Straight-Leg Five-Pocket Jean",
    category: "denim-garments",
    categoryName: "Denim Garments",
    image: `${IMG}/dfc20095edac5206d943673f64594e3b_generated_image.png`,
    alt: "Dark indigo straight-leg jeans folded neatly with brass rivets and a leather patch",
    summary: "A mid-rise straight leg in dark indigo rinse, built on a classic five-pocket block.",
    description:
      "A straightforward straight-leg jean with a mid rise, copper rivets and a leather patch. The dark indigo rinse keeps the surface clean for retail presentation, with room to develop a wash programme.",
    highlights: [
      { label: "Fabric", value: "12.5 oz rigid denim" },
      { label: "Fit", value: "Straight leg, mid rise" },
    ],
    specs: [
      { label: "Style code", value: "MDM-DG-201" },
      { label: "Fabric", value: "100% cotton denim, 12.5 oz" },
      { label: "Fit", value: "Straight leg, mid rise" },
      { label: "Wash", value: "Dark indigo rinse" },
      { label: "Trims", value: "Copper rivets, leather patch" },
      { label: "Sizes", value: "Sample size range on request" },
    ],
    applications: "Menswear core range, uniform programmes",
  },
  {
    slug: "classic-denim-jacket",
    code: "MDM-DG-202",
    name: "Classic Denim Jacket",
    category: "denim-garments",
    categoryName: "Denim Garments",
    image: `${IMG}/e1aa0f2bcbf1f29cc21694776028f9e5_generated_image.png`,
    alt: "Mid-indigo denim jacket folded with the collar and copper buttons showing",
    summary: "A regular-fit trucker jacket in mid indigo, with copper buttons and chest pockets.",
    description:
      "A regular-fit jacket with a button front, two chest pockets and adjustable waist tabs. The mid indigo wash reads as a finished garment, and the panel layout leaves room for embroidery or patch work.",
    highlights: [
      { label: "Fabric", value: "12 oz denim" },
      { label: "Fit", value: "Regular, button front" },
    ],
    specs: [
      { label: "Style code", value: "MDM-DG-202" },
      { label: "Fabric", value: "100% cotton denim, 12 oz" },
      { label: "Fit", value: "Regular, button front" },
      { label: "Wash", value: "Mid indigo" },
      { label: "Trims", value: "Copper buttons, waist tabs" },
      { label: "Sizes", value: "Sample size range on request" },
    ],
    applications: "Menswear and womenswear layering",
  },
  {
    slug: "relaxed-tapered-jean",
    code: "MDM-DG-203",
    name: "Relaxed Tapered Jean",
    category: "denim-garments",
    categoryName: "Denim Garments",
    image: `${IMG}/79cfd9fe0ba739d1438b57c21c5e6805_generated_image.png`,
    alt: "Light-wash relaxed tapered jeans folded at the waistband on an off-white surface",
    summary: "A relaxed seat and thigh with a tapered leg, in a soft light stone wash.",
    description:
      "A comfort-led block with a little stretch, a relaxed seat and a leg that tapers toward the hem. The light stone wash gives a soft, worn-in surface straight off the line.",
    highlights: [
      { label: "Fabric", value: "11 oz comfort denim" },
      { label: "Fit", value: "Relaxed taper, mid rise" },
    ],
    specs: [
      { label: "Style code", value: "MDM-DG-203" },
      { label: "Fabric", value: "99% cotton, 1% elastane, 11 oz" },
      { label: "Fit", value: "Relaxed taper, mid rise" },
      { label: "Wash", value: "Light stone wash" },
      { label: "Trims", value: "Matte hardware, woven label" },
      { label: "Sizes", value: "Sample size range on request" },
    ],
    applications: "Casual denim ranges, comfort fits",
  },
  {
    slug: "cotton-jersey-crew",
    code: "MDM-KW-301",
    name: "Cotton Jersey Crew",
    category: "knitwear",
    categoryName: "Knitwear",
    image: `${IMG}/aea1a709377611244b1d995d24031769_generated_image.png`,
    alt: "Close-up of off-white cotton jersey knit fabric showing fine loops and soft drape",
    summary: "A fine single jersey in combed cotton with a clean, even surface.",
    description:
      "A single jersey knitted from combed cotton, with a smooth face and a soft hand. It is a base fabric for crew-neck tees and lightweight layering, and takes piece dyeing and print well.",
    highlights: [
      { label: "Composition", value: "100% combed cotton" },
      { label: "Weight", value: "180 gsm" },
    ],
    specs: [
      { label: "Article code", value: "MDM-KW-301" },
      { label: "Composition", value: "100% combed cotton" },
      { label: "Weight", value: "180 gsm" },
      { label: "Structure", value: "Single jersey" },
      { label: "Finish", value: "Pre-shrunk, tubular" },
      { label: "Colour", value: "Off-white, dyed to order" },
    ],
    applications: "Crew-neck tees, basics, print programmes",
  },
  {
    slug: "brushed-fleece-hoodie",
    code: "MDM-KW-302",
    name: "Brushed Fleece Hoodie",
    category: "knitwear",
    categoryName: "Knitwear",
    image: `${IMG}/75a78af624940c244432208a8a2e864d_generated_image.png`,
    alt: "Heather grey fleece hoodie folded with drawcords and ribbed cuffs visible",
    summary: "A 320 gsm brushed fleece hoodie with ribbed cuffs and a kangaroo pocket.",
    description:
      "A heavier fleece with a brushed inside face, cut as a relaxed hoodie with a double-layer hood, ribbed cuffs and hem. The heather grey is a stock shade and the body takes screen print and embroidery.",
    highlights: [
      { label: "Composition", value: "80% cotton, 20% polyester" },
      { label: "Weight", value: "320 gsm" },
    ],
    specs: [
      { label: "Style code", value: "MDM-KW-302" },
      { label: "Composition", value: "80% cotton, 20% polyester" },
      { label: "Weight", value: "320 gsm" },
      { label: "Structure", value: "Brushed fleece" },
      { label: "Details", value: "Double hood, kangaroo pocket" },
      { label: "Colour", value: "Heather grey" },
    ],
    applications: "Sweatshirts, hoodies, promotional ranges",
  },
  {
    slug: "rib-knit-sweater",
    code: "MDM-KW-303",
    name: "Rib-Knit Sweater",
    category: "knitwear",
    categoryName: "Knitwear",
    image: `${IMG}/4c01268aec76d01c0251c620d8e4fef2_generated_image.png`,
    alt: "Cream rib-knit sweater folded with a rolled collar and clear vertical rib structure",
    summary: "A cotton-wool rib knit with a rolled collar and a clean vertical structure.",
    description:
      "A 12-gauge rib knit blending cotton and wool, worked to a firm hand with a visible vertical rib. It is intended for crew-neck sweaters and heavier cardigans where shape retention matters.",
    highlights: [
      { label: "Composition", value: "60% cotton, 40% wool" },
      { label: "Gauge", value: "12 gauge" },
    ],
    specs: [
      { label: "Style code", value: "MDM-KW-303" },
      { label: "Composition", value: "60% cotton, 40% wool" },
      { label: "Gauge", value: "12 gauge" },
      { label: "Structure", value: "Rib knit" },
      { label: "Details", value: "Rolled collar, set-in sleeve" },
      { label: "Colour", value: "Cream" },
    ],
    applications: "Sweaters, cardigans, autumn ranges",
  },
];

export const getProduct = (slug: string) => PRODUCTS.find((product) => product.slug === slug);

export const getProductsByCategory = (categorySlug: string) =>
  PRODUCTS.filter((product) => product.category === categorySlug);