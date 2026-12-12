export const DEMO_LABEL = "Demo data — to be verified by MDM";

export const CERTIFICATES = [
  {
    name: "ISO 9001:2015",
    scope: "Quality management system across production sites",
    issuer: "Independent certification body",
    reference: "DEMO-QMS-0417",
    validity: "Jan 2026 – Jan 2029",
  },
  {
    name: "ISO 14001:2015",
    scope: "Environmental management system",
    issuer: "Independent certification body",
    reference: "DEMO-EMS-0418",
    validity: "Mar 2026 – Mar 2029",
  },
  {
    name: "OEKO-TEX STANDARD 100",
    scope: "Product class II, articles worn next to the skin",
    issuer: "OEKO-TEX institute",
    reference: "DEMO-OTX-2211",
    validity: "Sep 2025 – Sep 2026",
  },
  {
    name: "Global Organic Textile Standard",
    scope: "Processing chain for organic cotton articles",
    issuer: "Approved certification body",
    reference: "DEMO-GOTS-1180",
    validity: "Feb 2026 – Feb 2027",
  },
  {
    name: "Global Recycled Standard",
    scope: "Recycled cotton content in selected articles",
    issuer: "Approved certification body",
    reference: "DEMO-GRS-3320",
    validity: "Apr 2026 – Apr 2027",
  },
  {
    name: "Better Cotton membership",
    scope: "Sourcing programme participation, not a product claim",
    issuer: "Better Cotton",
    reference: "DEMO-BCI-0092",
    validity: "Annual membership, 2026",
  },
];

export const SUSTAINABILITY = {
  period: "Reporting period FY 2025 (demo)",
  basis:
    "Internal mill records, not externally assured. Boundary, methodology and unit assumptions are placeholders.",
  metrics: [
    {
      value: "38 L",
      unit: "per kg of fabric",
      label: "Process water use",
      basis: "Washing and dyeing stages, demo estimate",
    },
    {
      value: "22%",
      unit: "recycled cotton",
      label: "Recycled content",
      basis: "Selected articles only, demo figure",
    },
    {
      value: "46%",
      unit: "of electricity",
      label: "Renewable electricity",
      basis: "Grid plus on-site generation, demo figure",
    },
    {
      value: "100%",
      unit: "treated on site",
      label: "Wastewater treatment",
      basis: "Effluent routed to on-site plant, demo claim",
    },
    {
      value: "4.8 kg",
      unit: "CO₂e per kg",
      label: "Fabric carbon intensity",
      basis: "Cradle-to-gate, demo calculation",
    },
    {
      value: "ZDHC",
      unit: "MRSL v3.1",
      label: "Chemical management",
      basis: "Conformity declared, demo claim",
    },
  ],
};

export const INSIGHTS = [
  {
    slug: "before-a-first-denim-sample",
    title: "What buyers ask before a first denim sample",
    category: "Sourcing",
    date: "18 November 2026",
    readingTime: "4 min read",
    excerpt:
      "The questions that separate a useful sample request from a round of guesswork, and what a mill needs to answer them well.",
    body: [
      "A first sample request rarely fails because the mill cannot weave the fabric. It fails because the request describes an outcome rather than a construction: a look, a hand-feel, a price expectation, and no information about the end use that would let anyone hit it.",
      "The useful questions are unglamorous. What is the garment, and what does it have to do in wear? Is the denim rigid or stretch, and if stretch, how much recovery is needed after a day on a body? Which wash direction is being developed, because that decision changes the fabric more than most buyers expect?",
      "Then the commercial frame: an approximate order quantity per article and per colour, the size range, and the market the product will be sold in. None of this needs to be final. It needs to be stated, so a mill can choose a construction instead of guessing at one.",
      "A sample brief that answers those points usually comes back with something close on the first attempt. A brief that does not tends to come back three times, each round costing both sides a development cycle.",
    ],
  },
  {
    slug: "reading-a-denim-specification",
    title: "Reading a denim specification without the sales gloss",
    category: "Technical",
    date: "2 November 2026",
    readingTime: "5 min read",
    excerpt:
      "Weight, width, shade and finish each hide a decision. A short guide to the numbers that actually predict how a fabric behaves.",
    body: [
      "Weight is the first number most buyers look at, and the least useful on its own. Ounces per square yard describe mass, not density or hand. Two fabrics at twelve and a half ounces can feel entirely different depending on yarn count, picks per inch and how the cloth is finished.",
      "Width matters commercially as much as technically. A ten-centimetre difference in usable width changes marker efficiency, and therefore the real cost per garment, more than a small change in yarn price.",
      "Shade is where specifications most often go quiet. Rope-dyed indigo, slasher-dyed indigo and sulphur-bottomed blacks age in visibly different ways. A shade reference should say which dyeing route produced it, not only what it looks like on a card.",
      "Finish is the last decision and the one that hides the most. Sanforizing, calendering, skew control and resin treatments all change shrinkage and hand. Ask which of them were applied, and what the residual shrinkage is after the stated wash.",
    ],
  },
  {
    slug: "wash-programme-development-cost",
    title: "Why a wash programme is a development cost, not a line item",
    category: "Development",
    date: "14 October 2026",
    readingTime: "4 min read",
    excerpt:
      "A wash is a process with its own trials, rejects and approvals. Treating it as a finishing detail is how timelines slip.",
    body: [
      "A wash programme is usually planned as the last step before production, which is precisely why it becomes the step that delays production. Each recipe needs trials, and each trial needs a garment that has already been sewn to the right construction.",
      "The variables are physical: stone or enzyme quantities, bleach strength, temperature curves, drum time, and how the fabric was prepared before it ever reached the laundry. Change one and the shade moves.",
      "Approvals need to happen on production fabric, not on a development roll. A shade approved on a short run can fail on the bulk because dye lots, yarn lots and machine loading all differ.",
      "Budgeting a wash programme as its own development phase, with its own samples and its own sign-off, tends to shorten the critical path rather than lengthen it.",
    ],
  },
  {
    slug: "certificate-pack-due-diligence",
    title: "Preparing a certificate pack that survives due diligence",
    category: "Compliance",
    date: "29 September 2026",
    readingTime: "5 min read",
    excerpt:
      "A certificate is only useful if its scope covers the product, its dates are current, and the buyer can verify it independently.",
    body: [
      "Buyers increasingly ask for a certificate pack rather than a certificate. The pack is the set of documents that shows which standard applies, to which facility, for which product, and until when.",
      "Four details decide whether a pack holds up. The certificate holder must match the legal entity that will ship. The scope must name the process actually used. The validity must cover the shipment date, not only the order date. And the reference must be verifiable with the issuing body.",
      "The most common failure is scope drift: a certificate issued for a trading entity presented as if it covered a mill, or a product-class claim applied to an article that was never tested within it.",
      "The second most common is silence. A pack that lists what is held, and states plainly what is not, is easier to approve than one that implies more than it can show.",
    ],
  },
  {
    slug: "knitwear-gauge-decisions",
    title: "Knitwear sourcing: what changes when the gauge changes",
    category: "Technical",
    date: "8 September 2026",
    readingTime: "3 min read",
    excerpt:
      "Gauge, yarn count and stitch structure move together. Specifying one without the others leaves the mill to invent the rest.",
    body: [
      "Gauge describes how many needles per inch a knitting machine carries, and it sets the scale of everything else. Move from seven to twelve gauge and the yarn must get finer, the stitch density rises, and the garment's weight for a given silhouette falls.",
      "Buyers often specify a gauge and a weight without specifying a yarn count. Those three numbers are linked; fixing two of them determines the third, and a brief that fixes all three inconsistently cannot be produced.",
      "Stitch structure then decides hand and stability. Single jersey drapes and curls; rib holds shape and stretches; interlock is heavier and more dimensionally stable. The same yarn in three structures reads as three different products.",
      "A knitwear brief that names the end use, the target weight and the hand is easier to answer than one that names a machine setting alone.",
    ],
  },
];
