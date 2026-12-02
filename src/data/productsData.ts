import type { WhiskyProduct } from "@/types/product";
import { brandConfig } from "@/data/brandConfig";

const { name: brandName, slug: brandSlug, mark: brandMark } = brandConfig;
const idPrefix = brandMark.toLowerCase();

export const productsData: WhiskyProduct[] = [
  {
    id: `${idPrefix}-01`,
    slug: `${brandSlug}-sovereign-decanter`,
    name: `${brandName} Sovereign Decanter`,
    category: "Signature Single Malt",
    shortDescription:
      "Our flagship house expression—silky highland barley balanced with antique sherry oak and warm heather honey.",
    fullDescription: `Drawn from a small fictional marriage of first-fill Oloroso butts and seasoned refill hogsheads, the Sovereign Decanter represents ${brandName}’s cleanest study in poise, texture, and lingering warmth.`,
    primaryImage: "/images/product-sovereign.webp",
    primaryImageAlt: `${brandName} Sovereign Decanter square-shouldered crystal bottle with embossed charcoal crest label`,
    heroImage: "/images/hero-bottle.webp",
    bottleImage: "/images/product-sovereign.webp",
    packagingImage: "/images/product-label-macro.webp",
    gallery: [
      {
        src: "/images/product-sovereign.webp",
        alt: `Front profile of ${brandName} Sovereign Decanter on dark slate`,
        caption: "Heavy flint glass vessel with brushed bronze collar",
      },
      {
        src: "/images/product-label-macro.webp",
        alt: `Macro detail of ${brandName} embossed crest label and amber refraction`,
        caption: "Cotton-weave charcoal label with muted bronze crest",
      },
      {
        src: "/images/tasting-glass.webp",
        alt: "Amber dram poured into a heavy crystal tumbler on dark walnut",
        caption: "Warm burnished amber clarity in natural light",
      },
    ],
    alcoholPercentage: "46% ABV (Illustrative Placeholder)",
    volume: "700 ml",
    availableSizes: ["700 ml Decanter"],
    origin: "Glenvoor Valley · Fictional Highland Placeholder",
    ageStatement: "Small-Batch House Reserve (Placeholder)",
    caskType: "First-Fill Oloroso & Refill Oak",
    aroma:
      "Warm heather honey, Seville orange zest, beeswax, and toasted cedarwood.",
    flavour:
      "Velvet malted barley, poached orchard pear, dark fig, and roasted hazelnut.",
    finish:
      "Measured and unhurried—lingering oak spice, dark cocoa nib, and soft orchard warmth.",
    tastingNotes: [
      "Heather Honey",
      "Seville Orange",
      "Roasted Fig",
      "Toasted Cedar",
      "Dark Cocoa",
    ],
    ingredients: "Malted barley, Highland spring water (fictional house profile)",
    productionProcess:
      "Slow copper pot distillation followed by quiet dunnage maturation in seasoned oak.",
    featured: true,
    signature: true,
    displayOrder: 1,
    availability: "Archive Showcase Only",
    seoTitle: `${brandName} Sovereign Decanter | Signature Single Malt`,
    seoDescription: `Explore the flagship ${brandName} Sovereign Decanter—a study in antique sherry oak, heather honey, and unhurried balance.`,
    ogImage: "/images/product-sovereign.webp",
  },
  {
    id: `${idPrefix}-02`,
    slug: `${brandSlug}-cask-xviii`,
    name: `${brandName} Cask XVIII`,
    category: "Cask Reserve",
    shortDescription:
      "Eighteen winters in deep charred oak—dense mahogany colour, dark treacle, and poised dry spice.",
    fullDescription:
      "Bottled as an illustrative collector reserve, Cask XVIII highlights heavy wood depth without obscuring the bright cereal core beneath. Deep espresso notes meet dried plum and burnished leather.",
    primaryImage: "/images/product-cask.webp",
    primaryImageAlt: `${brandName} Cask XVIII wide-shouldered bottle with dark wax seal and bronze-bordered charcoal label`,
    heroImage: "/images/product-cask.webp",
    bottleImage: "/images/product-cask.webp",
    gallery: [
      {
        src: "/images/product-cask.webp",
        alt: `${brandName} Cask XVIII bottle on dark slate pedestal`,
        caption: "Apothecary silhouette sealed in matte espresso wax",
      },
      {
        src: "/images/craft-maturation.webp",
        alt: "Charred oak barrels resting inside dark stone warehouse",
        caption: "Dunnage warehouse maturation environment",
      },
      {
        src: "/images/editorial-intro.webp",
        alt: "Charred oak barrel stave beside crystal nosing glass",
        caption: "Heavy alligator char influence on spirit character",
      },
    ],
    alcoholPercentage: "48.5% ABV (Illustrative Placeholder)",
    volume: "700 ml",
    availableSizes: ["700 ml"],
    origin: "Glenvoor Valley · Fictional Highland Placeholder",
    ageStatement: "18 Years Placeholder Release",
    caskType: "Deep-Charred European & Bourbon Oak",
    aroma:
      "Espresso bean, dark plum compote, antique walnut, and warming clove.",
    flavour:
      "Rich dark treacle, roasted walnut, charred oak, and spiced bitter chocolate.",
    finish:
      "Long, resonant structure with dry tannin, nutmeg, and warm tobacco leaf.",
    tastingNotes: [
      "Dark Treacle",
      "Espresso Roast",
      "Dried Plum",
      "Charred Oak",
      "Clove Spice",
    ],
    ingredients: "Malted barley, spring water (fictional house profile)",
    productionProcess:
      "Selected from low-tier dunnage casks with extended wood contact.",
    featured: true,
    signature: false,
    displayOrder: 2,
    availability: "Limited Archive Release",
    seoTitle: `${brandName} Cask XVIII | Aged Reserve Whisky`,
    seoDescription: `Discover ${brandName} Cask XVIII—deep mahogany Scotch whisky shaped by espresso wood notes, dark plum, and warming clove.`,
    ogImage: "/images/product-cask.webp",
  },
  {
    id: `${idPrefix}-03`,
    slug: `${brandSlug}-peat-ember-xxi`,
    name: `${brandName} Peat & Ember XXI`,
    category: "Peated Expression",
    shortDescription:
      "Whispered highland peat smoke draped over smoked orchard fruit, sea mist, and warm amber malt.",
    fullDescription:
      "Rather than overwhelming the palate with medicinal smoke, Peat & Ember XXI weaves gentle hearth soot into ripe golden pear, salted caramel, and weathered slate.",
    primaryImage: "/images/product-peat.webp",
    primaryImageAlt: `${brandName} Peat and Ember XXI smoked glass whisky bottle with subtle wisp of peat smoke`,
    heroImage: "/images/product-peat.webp",
    bottleImage: "/images/product-peat.webp",
    gallery: [
      {
        src: "/images/product-peat.webp",
        alt: `${brandName} Peat and Ember XXI studio bottle with atmospheric smoke`,
        caption: "Smoked-tint flint vessel with slate cotton label",
      },
      {
        src: "/images/craft-craftsmanship.webp",
        alt: "Drawing amber cask sample with a copper valinch",
        caption: "Hand-drawn sensory inspection in warehouse silence",
      },
      {
        src: "/images/closing-atmosphere.webp",
        alt: "Amber ripples over wet dark obsidian slate",
        caption: "Mineral slate and glowing hearth warmth",
      },
    ],
    alcoholPercentage: "47.2% ABV (Illustrative Placeholder)",
    volume: "700 ml",
    availableSizes: ["700 ml"],
    origin: "Highland Coastal Border · Fictional Placeholder",
    ageStatement: "21 Years Placeholder Release",
    caskType: "Refill Bourbon & Lightly Peated Hogsheads",
    aroma:
      "Dying birchwood embers, smoked pear, sea spray, and toasted brioche.",
    flavour:
      "Silky peat smoke, salted butterscotch, roasted almond, and black peppercorn.",
    finish:
      "Clean mineral smoke tapering into gentle heather honey and warm ash.",
    tastingNotes: [
      "Hearth Ember",
      "Smoked Pear",
      "Sea Mist",
      "Salted Caramel",
      "Black Pepper",
    ],
    ingredients: "Peated malted barley, soft spring water (fictional house profile)",
    productionProcess:
      "Gentle highland peat kilning married with two decades of quiet refill oak rest.",
    featured: true,
    signature: false,
    displayOrder: 3,
    availability: "Private Tasting Allocation",
    seoTitle: `${brandName} Peat & Ember XXI | Peated Single Malt`,
    seoDescription: `Explore ${brandName} Peat & Ember XXI—delicate highland hearth smoke balanced by smoked pear, sea mist, and salted caramel.`,
    ogImage: "/images/product-peat.webp",
  },
  {
    id: `${idPrefix}-04`,
    slug: `${brandSlug}-heritage-reserve-xxi`,
    name: `${brandName} Heritage Reserve XXI`,
    category: "Signature Single Malt",
    shortDescription:
      "Bright burnished gold—poached quince, honeycomb, and luminous orchard floral notes.",
    fullDescription:
      "Matured predominantly in first-fill and refill American oak casks, this illustrative vintage expression celebrates clarity, floral lift, and satin vanilla poise.",
    primaryImage: "/images/product-reserve.webp",
    primaryImageAlt: `${brandName} Heritage Reserve XXI tall crystal bottle with ivory textured label and bronze collar`,
    heroImage: "/images/product-reserve.webp",
    bottleImage: "/images/product-reserve.webp",
    gallery: [
      {
        src: "/images/product-reserve.webp",
        alt: `${brandName} Heritage Reserve XXI bottle on dark stone plinth`,
        caption: "Tall architectural glass with ivory archival paper label",
      },
      {
        src: "/images/craft-ingredients.webp",
        alt: "Malted barley illuminated by warm shafts of light",
        caption: "Golden floor-malted barley foundation",
      },
      {
        src: "/images/craft-distillation.webp",
        alt: "Hammered copper swan-neck stills in stone stillhouse",
        caption: "High-reflux distillation for floral elegance",
      },
    ],
    alcoholPercentage: "46% ABV (Illustrative Placeholder)",
    volume: "700 ml",
    availableSizes: ["700 ml"],
    origin: "Glenvoor Valley · Fictional Highland Placeholder",
    ageStatement: "21 Years Placeholder Release",
    caskType: "First-Fill & Refill American Oak",
    aroma:
      "Acacia blossom, poached quince, vanilla pod, and warm butter shortbread.",
    flavour:
      "Silky citrus curd, apricot preserves, toasted oak, and delicate white ginger.",
    finish:
      "Luminous and dry with lingering vanilla bean, sandalwood, and crisp barley.",
    tastingNotes: [
      "Poached Quince",
      "Acacia Honey",
      "Vanilla Pod",
      "White Ginger",
      "Sandalwood",
    ],
    ingredients: "Malted barley, spring water (fictional house profile)",
    productionProcess:
      "High-reflux copper distillation aged slowly in pale American oak.",
    featured: false,
    signature: false,
    displayOrder: 4,
    availability: "Archive Showcase Only",
    seoTitle: `${brandName} Heritage Reserve XXI | Highland Single Malt`,
    seoDescription: `Discover ${brandName} Heritage Reserve XXI—luminous amber single malt marked by acacia honey, poached quince, and sandalwood.`,
    ogImage: "/images/product-reserve.webp",
  },
];
