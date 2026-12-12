const IMG = "https://media.base44.com/images/public/6b1bd3982b9cbe61ff0b12b4";

export const HERO_IMAGE = `${IMG}/c6ae9ea060515d9e914e348be90efa67_generated_image.png`;

export const COMPANY = {
  legalName: "Meko Denim Mills (Pvt.) Limited",
  shortName: "Meko Denim Mills",
  tagline: "Innovating Textiles with Technology",
  incorporated: "2021",
  groupEstablished: "1979",
  address: "F-131 & 152, Hub River Road, SITE, Karachi, Pakistan",
  email: "info@mekodenim.com",
  phone: "+92 301 5439817",
  phoneHref: "tel:+923015439817",
  whatsapp: "https://wa.me/923015439817",
  hours: "Mon–Sat, 9:00 AM – 6:00 PM PKT",
  instagram: "https://www.instagram.com/mekodenimmills/",
};

export const OPERATIONS = [
  {
    index: "01",
    name: "Spinning",
    note: "Fibre is opened, carded and spun into the yarn every article starts from.",
  },
  {
    index: "02",
    name: "Weaving",
    note: "Warp and weft interlace on the loom to build the twill and knit structures buyers specify.",
  },
  {
    index: "03",
    name: "Dyeing & processing",
    note: "Indigo and colour are applied, then fabric is processed for hand-feel and stability.",
  },
  {
    index: "04",
    name: "Washing",
    note: "Garments and fabric are washed and finished to reach the agreed look.",
  },
  {
    index: "05",
    name: "Stitching",
    note: "Panels are cut and stitched into finished garments, ready for packing.",
  },
];

type Category = {
  slug: "denim-fabric" | "denim-garments" | "knitwear";
  index: string;
  name: string;
  short: string;
  summary: string;
  intro: string;
  image: string;
  imageAlt: string;
  pending: string[];
};

export const CATEGORIES: Category[] = [
  {
    slug: "denim-fabric",
    index: "01",
    name: "Denim Fabric",
    short: "Rigid, stretch & selvedge",
    summary:
      "Rigid, stretch and selvedge denim woven in Karachi for jeans, jackets and workwear programmes.",
    intro:
      "Meko Denim Mills weaves denim fabric for B2B buyers. The range covers rigid and comfort-stretch constructions in indigo and black, with selvedge options for premium programmes. Article-level specifications are confirmed on inquiry.",
    image: `${IMG}/6148ac47c98a587c67ce83475df958dc_generated_image.png`,
    imageAlt: "Roll of deep indigo denim fabric showing twill texture",
    pending: [
      "Article names and codes",
      "Construction and weight range",
      "Finishes and shade cards",
      "Minimums and lead times",
    ],
  },
  {
    slug: "denim-garments",
    index: "02",
    name: "Denim Garments",
    short: "Jeans, jackets & bottoms",
    summary:
      "Five-pocket jeans, jackets and denim bottoms cut and stitched for private-label and brand programmes.",
    intro:
      "MDM stitches denim garments from its own fabric base, covering core jeans blocks, jackets and casual bottoms. Programmes are developed to buyer specification, with sampling before production.",
    image: `${IMG}/e1aa0f2bcbf1f29cc21694776028f9e5_generated_image.png`,
    imageAlt: "Classic indigo denim jacket",
    pending: [
      "Style blocks and fit library",
      "Wash and finishing options",
      "Size ranges and grading",
      "Packing and labelling options",
    ],
  },
  {
    slug: "knitwear",
    index: "03",
    name: "Knitwear",
    short: "Jersey, fleece & rib",
    summary:
      "Jersey, fleece and rib knits for basics, sweats and layering pieces, made to buyer specification.",
    intro:
      "MDM produces knitwear for B2B programmes, from jersey basics to fleece and rib structures. Articles are developed against buyer briefs for weight, hand-feel and end use.",
    image: `${IMG}/aea1a709377611244b1d995d24031769_generated_image.png`,
    imageAlt: "Folded cotton jersey crew-neck t-shirt",
    pending: [
      "Yarn and composition options",
      "Gauge and structure range",
      "Dyeing and finishing",
      "Minimums and lead times",
    ],
  },
];

export const getCategory = (slug: string) =>
  CATEGORIES.find((c) => c.slug === slug);

export const NAV = [
  { label: "Catalog", href: "/catalog" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Certifications", href: "/certifications" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
