/* ==========================================================================
   OPTICAL PRODUCTS CATALOGUE — PREDEFINED STRUCTURED DATA (STATIC)
   Source: Supplied Essilor India reference catalog summary
   Currency: ₹ (INR)
   Strict Accuracy: No invented prices, power ranges, or specifications.
   Unavailable booklet values are marked as "Needs Verification".
   ========================================================================== */

window.CATALOG_DATA = {
  site: {
    name: "OpticVue Catalogue",
    tagline: "Multi-Brand Optical Lens Showcase",
    currency: "₹",
    currencyCode: "INR"
  },

  /* ------------------------------------------------------------------------
     BRANDS (Multi-brand ready — add future brand objects here without
     changing site structure. Only Essilor is available in Phase 1.)
     ------------------------------------------------------------------------ */
  brands: [
    {
      id: "essilor",
      name: "Essilor",
      tagline: "#1 in spectacle lenses worldwide",
      parentGroup: "EssilorLuxottica",
      status: "available",
      route: "brands/essilor.html",
      logo: "assets/images/essilor-logo.svg",
      image: "assets/images/brand-essilor.svg",
      shortIntro:
        "Part of EssilorLuxottica and #1 in spectacle lenses worldwide, combining 170+ years of research on visual health with advanced coating and lens design technologies.",
      fullIntro:
        "Essilor delivers precision optical lens solutions spanning anti-reflective coatings, single-vision digital fatigue lenses, AI-powered progressive lenses, and photochromic innovations—engineered across 1 billion+ possible lens combinations.",
      highlights: [
        {
          id: "worldwide",
          value: "#1 Worldwide",
          label: "#1 in spectacle lenses worldwide (part of EssilorLuxottica)",
          icon: "globe"
        },
        {
          id: "research",
          value: "170+ Years",
          label: "170+ years of research on visual health",
          icon: "microscope"
        },
        {
          id: "combinations",
          value: "1 Billion+",
          label: "1 billion+ possible combinations in a single lens",
          icon: "layers"
        },
        {
          id: "superbrand",
          value: "10 Consecutive Years",
          label: "Crizal recognized as a Superbrand in India for 10 consecutive years",
          icon: "award"
        }
      ],
      awards: [
        {
          title: "Crizal — Superbrand India",
          detail: "Recognized as a Superbrand in India for 10 consecutive years."
        },
        {
          title: "Transitions Gen S — Silmo d'Or 2024",
          detail: "Transitions Gen S won Silmo d'Or 2024 in the Vision category."
        }
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     ESSILOR CATEGORIES (All 9 categories referenced in the booklet)
     ------------------------------------------------------------------------ */
  categories: [
    {
      id: "crizal",
      brandId: "essilor",
      name: "Crizal",
      title: "Crizal Lens Collection",
      route: "categories/crizal.html",
      image: "assets/images/cat-crizal.svg",
      badge: "4 Products",
      status: "full",
      shortIntro:
        "Premium lens coatings engineered for reduced reflection, scratch and smudge resistance, water and dust repellency, UV protection, and selective blue-violet light filtering.",
      description:
        "Explore Crizal Prevencia, Crizal Sapphire HR, Crizal Rock, and Crizal Easy Pro—backed by complete FSV Crizal Innovation Range consumer pricing (₹) and Crizal Clear / Blue Protection power range tables."
    },
    {
      id: "eyezen",
      brandId: "essilor",
      name: "Eyezen",
      title: "Eyezen Lens Collection",
      route: "categories/eyezen.html",
      image: "assets/images/cat-eyezen.svg",
      badge: "2 Products",
      status: "full",
      shortIntro:
        "Single-vision and digital-fatigue lenses designed to support visual comfort, improved contrast, sharper vision, and BlueUV Capture protection.",
      description:
        "Includes Eyezen Start Stock (with aspherical front-surface design, Crizal Sapphire HR benefits, pricing, and full power range) and Eyezen DualOptim S."
    },
    {
      id: "varilux",
      brandId: "essilor",
      name: "Varilux",
      title: "Varilux Progressive Lenses",
      route: "categories/varilux.html",
      image: "assets/images/cat-varilux.svg",
      badge: "AI-Powered",
      status: "partial",
      shortIntro:
        "Progressive lens technology featuring the Varilux XR Series, powered by Artificial Intelligence as referenced in the supplied material.",
      description:
        "Detailed product specifications, power ranges, ADD values, and consumer reference pricing beyond the provided summary are marked as Needs Verification."
    },
    {
      id: "stellest",
      brandId: "essilor",
      name: "Stellest",
      title: "Stellest Collection",
      route: "categories/stellest.html",
      image: "assets/images/cat-stellest.svg",
      badge: "Needs Verification",
      status: "placeholder",
      shortIntro:
        "Essilor Stellest product category referenced in the catalogue structure. Detailed booklet specifications and pricing require verification.",
      description:
        "This dedicated category page preserves the Stellest slot in the Essilor catalogue without inventing specifications, descriptions, or prices."
    },
    {
      id: "transitions-signature",
      brandId: "essilor",
      name: "Transitions Signature",
      title: "Transitions Signature",
      route: "categories/transitions-signature.html",
      image: "assets/images/cat-transitions.svg",
      badge: "Silmo d'Or 2024 Note",
      status: "placeholder",
      shortIntro:
        "Photochromic category slot in the Essilor collection. Note: Transitions Gen S won Silmo d'Or 2024 in the Vision category.",
      description:
        "Individual product SKUs, technical specifications, and ₹ reference prices for Transitions Signature were not supplied in the booklet summary and are marked Needs Verification."
    },
    {
      id: "varilux-transitions",
      brandId: "essilor",
      name: "Varilux Transitions",
      title: "Varilux Transitions",
      route: "categories/varilux-transitions.html",
      image: "assets/images/cat-varilux-transitions.svg",
      badge: "Needs Verification",
      status: "placeholder",
      shortIntro:
        "Tab marker included in the supplied Essilor reference booklet overview. Detailed product specifications and pricing require verification.",
      description:
        "This dedicated category page preserves Varilux Transitions in the catalogue hierarchy. No unverified specs or prices have been added."
    },
    {
      id: "essentials",
      brandId: "essilor",
      name: "Essentials",
      title: "Essentials Collection",
      route: "categories/essentials.html",
      image: "assets/images/cat-essentials.svg",
      badge: "Needs Verification",
      status: "placeholder",
      shortIntro:
        "Tab marker included in the supplied Essilor reference booklet overview. Product details and consumer pricing require verification.",
      description:
        "Dedicated category page for Essilor Essentials. All technical specifications and pricing fields are held as Needs Verification until booklet pages are supplied."
    },
    {
      id: "elements-and-spex",
      brandId: "essilor",
      name: "Elements & Spex",
      title: "Elements & Spex",
      route: "categories/elements-and-spex.html",
      image: "assets/images/cat-elements.svg",
      badge: "Needs Verification",
      status: "placeholder",
      shortIntro:
        "Tab marker included in the supplied Essilor reference booklet overview. Product listings and technical tables require verification.",
      description:
        "Dedicated category page for Elements & Spex. No technical values or prices have been fabricated."
    },
    {
      id: "sunlease",
      brandId: "essilor",
      name: "Sunlease",
      title: "Sunlease (Sunease)",
      route: "categories/sunlease.html",
      image: "assets/images/cat-sunlease.svg",
      badge: "Needs Verification",
      status: "placeholder",
      shortIntro:
        "Listed as Sunlease in the catalogue structure and referenced as Sunease in the booklet overview tab markers. Details require verification.",
      description:
        "Dedicated category page preserving both spellings (Sunlease / Sunease) accurately until source booklet pages are verified."
    }
  ],

  /* ------------------------------------------------------------------------
     INDIVIDUAL PRODUCTS
     ------------------------------------------------------------------------ */
  products: [
    {
      id: "crizal-prevencia",
      brandId: "essilor",
      categoryId: "crizal",
      name: "Crizal Prevencia",
      shortName: "Prevencia",
      route: "products/crizal-prevencia.html",
      image: "assets/images/prod-crizal-prevencia.svg",
      tagline: "Light Scan Technology with selective blue-violet light filtering",
      badge: "Light Scan Tech",
      shortDesc:
        "Multi-layer lens coating featuring Light Scan Technology that filters blue-violet light while allowing essential blue light, alongside complete UV protection.",
      fullDesc:
        "Crizal Prevencia is part of the Crizal coating lineup recognized as a Superbrand in India for 10 consecutive years. It delivers reduced reflection, scratch and smudge resistance, water and dust repellency, Light Scan Technology to selectively filter blue-violet light while permitting essential blue light, and complete UV protection.",
      priceRangeLabel: "₹6,200** – ₹8,600**",
      indices: ["1.56", "1.59", "1.60", "1.67"],
      keyPoints: [
        "Light Scan Technology (filters blue-violet light)",
        "Allows essential blue light",
        "Complete UV protection",
        "Resists scratches, smudges, water & dust"
      ],
      features: [
        { title: "Light Scan Technology", desc: "Filters blue-violet light while allowing essential blue light to pass through.", icon: "shield" },
        { title: "Reduced Reflection", desc: "Anti-reflective performance supporting clear, comfortable vision.", icon: "sparkles" },
        { title: "Scratch Resistance", desc: "Resists everyday scratches to maintain lens clarity.", icon: "shield-check" },
        { title: "Smudge Resistance", desc: "Resists smudges for easier routine lens cleaning.", icon: "hand" },
        { title: "Water Repellency", desc: "Repels water droplets from the lens surface.", icon: "droplet" },
        { title: "Dust Repellency", desc: "Repels dust particles to keep lenses cleaner.", icon: "wind" },
        { title: "Complete UV Protection", desc: "Provides complete UV protection.", icon: "sun" }
      ],
      matrix: {
        reducedReflection: "Included",
        scratchResistance: "Included",
        smudgeResistance: "Included",
        waterRepellency: "Included",
        dustRepellency: "Included",
        blueVioletFilter: "Light Scan Technology",
        essentialBlueLight: "Allowed",
        uvProtection: "Complete UV Protection",
        specialTech: "Light Scan Technology"
      },
      prices: [
        { index: "1.50", price: "-", note: "Not listed in FSV table" },
        { index: "1.56", price: "₹6,200**", note: "FSV Crizal Innovation Range" },
        { index: "1.59", price: "₹6,900**", note: "FSV Crizal Innovation Range" },
        { index: "1.60", price: "₹7,600**", note: "FSV Crizal Innovation Range" },
        { index: "1.67", price: "₹8,600**", note: "FSV Crizal Innovation Range" }
      ],
      powerNotes: [
        "Rx to stock +1 day TAT; -2 to -3 cyl will be Rx to stock with +1 day TAT; cross compound available.",
        "Values marked with * or ** preserve the exact source booklet annotations."
      ],
      clearRowsFilter: null,
      blueRowsFilter: [
        "Prevencia",
        "Prevencia (1.60 / 1.67 block)",
        "Easy Pro Rock Sapphire HR (Prevencia)"
      ]
    },
    {
      id: "crizal-sapphire",
      brandId: "essilor",
      categoryId: "crizal",
      name: "Crizal Sapphire HR",
      shortName: "Sapphire HR",
      route: "products/crizal-sapphire.html",
      image: "assets/images/prod-crizal-sapphire.svg",
      tagline: "360° Multi-Angular Technology with enhanced scratch resistance",
      badge: "360° Multi-Angular",
      shortDesc:
        "Advanced anti-reflective coating featuring 360° Multi-Angular Technology for reduced reflection, optimal transparency, enhanced scratch resistance, and BlueUV Capture.",
      fullDesc:
        "Crizal Sapphire HR combines 360° Multi-Angular Technology with reduced reflection and optimal transparency. It adds enhanced scratch resistance, smudge resistance, water and dust repellency, BlueUV Capture (filtering blue-violet light while allowing essential blue light), and complete UV protection.",
      priceRangeLabel: "₹5,400 – ₹7,800",
      indices: ["1.56", "1.59", "1.60", "1.67"],
      keyPoints: [
        "360° Multi-Angular Technology",
        "Optimal transparency & reduced reflection",
        "Enhanced scratch resistance",
        "BlueUV Capture & complete UV protection"
      ],
      features: [
        { title: "360° Multi-Angular Technology", desc: "Engineered for reduced reflection and optimal transparency across viewing angles.", icon: "compass" },
        { title: "Enhanced Scratch Resistance", desc: "Enhanced resistance against everyday surface scratches.", icon: "shield-check" },
        { title: "BlueUV Capture", desc: "Filters blue-violet light while allowing essential blue light.", icon: "shield" },
        { title: "Smudge Resistance", desc: "Resists smudges to maintain a clean lens surface.", icon: "hand" },
        { title: "Water Repellency", desc: "Repels water droplets effectively.", icon: "droplet" },
        { title: "Dust Repellency", desc: "Repels dust particles from adhering to lenses.", icon: "wind" },
        { title: "Complete UV Protection", desc: "Delivers complete UV protection.", icon: "sun" }
      ],
      matrix: {
        reducedReflection: "Optimal Transparency",
        scratchResistance: "Enhanced",
        smudgeResistance: "Included",
        waterRepellency: "Included",
        dustRepellency: "Included",
        blueVioletFilter: "BlueUV Capture",
        essentialBlueLight: "Allowed",
        uvProtection: "Complete UV Protection",
        specialTech: "360° Multi-Angular Technology"
      },
      prices: [
        { index: "1.50", price: "-", note: "Not listed in FSV table" },
        { index: "1.56", price: "₹5,400", note: "FSV Crizal Innovation Range" },
        { index: "1.59", price: "₹6,100", note: "FSV Crizal Innovation Range" },
        { index: "1.60", price: "₹6,800", note: "FSV Crizal Innovation Range" },
        { index: "1.67", price: "₹7,800", note: "FSV Crizal Innovation Range" }
      ],
      powerNotes: [
        "Available in Crizal with Blue Protection stock power ranges as listed below (shared product blocks preserved verbatim).",
        "Rx to stock +1 day TAT; -2 to -3 cyl will be Rx to stock with +1 day TAT; cross compound available."
      ],
      clearRowsFilter: null,
      blueRowsFilter: [
        "Easy Pro Rock Sapphire HR",
        "Easy Pro Rock Sapphire HR (Prevencia)"
      ]
    },
    {
      id: "crizal-rock",
      brandId: "essilor",
      categoryId: "crizal",
      name: "Crizal Rock",
      shortName: "Rock",
      route: "products/crizal-rock.html",
      image: "assets/images/prod-crizal-rock.svg",
      tagline: "Enhanced scratch resistance built for everyday durability",
      badge: "Enhanced Durability",
      shortDesc:
        "Durable Crizal lens coating offering enhanced scratch resistance, reduced reflection, smudge resistance, water and dust repellency, BlueUV Capture, and complete UV protection.",
      fullDesc:
        "Crizal Rock brings enhanced scratch resistance together with reduced reflection, smudge resistance, water and dust repellency, BlueUV Capture, and complete UV protection. Stock options span both Crizal Clear (1.56 index including 4 cyl) and Crizal with Blue Protection (1.56* to 1.67).",
      priceRangeLabel: "₹3,900 – ₹6,300",
      indices: ["1.56", "1.59", "1.60", "1.67"],
      keyPoints: [
        "Enhanced scratch resistance",
        "Reduced reflection & smudge resistance",
        "Water & dust repellency",
        "BlueUV Capture & complete UV protection"
      ],
      features: [
        { title: "Enhanced Scratch Resistance", desc: "Enhanced durability against everyday scratches.", icon: "shield-check" },
        { title: "Reduced Reflection", desc: "Helps minimize distracting reflections on the lens surface.", icon: "sparkles" },
        { title: "Smudge Resistance", desc: "Resists smudges for straightforward cleaning.", icon: "hand" },
        { title: "Water Repellency", desc: "Repels water droplets for clearer visibility.", icon: "droplet" },
        { title: "Dust Repellency", desc: "Helps keep dust off the lenses.", icon: "wind" },
        { title: "BlueUV Capture", desc: "Provides BlueUV Capture protection.", icon: "shield" },
        { title: "Complete UV Protection", desc: "Offers complete UV protection.", icon: "sun" }
      ],
      matrix: {
        reducedReflection: "Included",
        scratchResistance: "Enhanced",
        smudgeResistance: "Included",
        waterRepellency: "Included",
        dustRepellency: "Included",
        blueVioletFilter: "BlueUV Capture",
        essentialBlueLight: "Not explicitly stated in booklet summary",
        uvProtection: "Complete UV Protection",
        specialTech: "BlueUV Capture"
      },
      prices: [
        { index: "1.50", price: "-", note: "Not listed in FSV table" },
        { index: "1.56", price: "₹3,900", note: "FSV Crizal Innovation Range" },
        { index: "1.59", price: "₹4,600", note: "FSV Crizal Innovation Range" },
        { index: "1.60", price: "₹5,300", note: "FSV Crizal Innovation Range" },
        { index: "1.67", price: "₹6,300", note: "FSV Crizal Innovation Range" }
      ],
      powerNotes: [
        "Clear available in 1.56 (4 cyl). Rx to stock +1 day TAT; cross compound available.",
        "Blue Protection: Rx to stock +1 day TAT; -2 to -3 cyl will be Rx to stock with +1 day TAT; cross compound available."
      ],
      clearRowsFilter: ["Crizal Rock"],
      blueRowsFilter: [
        "Easy Pro Rock",
        "Easy Pro Rock Sapphire HR",
        "Easy Pro Rock Sapphire HR (Prevencia)"
      ]
    },
    {
      id: "crizal-easy-pro",
      brandId: "essilor",
      categoryId: "crizal",
      name: "Crizal Easy Pro",
      shortName: "Easy Pro",
      route: "products/crizal-easy-pro.html",
      image: "assets/images/prod-crizal-easy-pro.svg",
      tagline: "Everyday clarity, cleanability, and BlueUV Capture protection",
      badge: "Essential Crizal",
      shortDesc:
        "Accessible Crizal lens coating providing reduced reflection, scratch and smudge resistance, water and dust repellency, BlueUV Capture, and complete UV protection.",
      fullDesc:
        "Crizal Easy Pro (listed as 'Crizal Easy' in the FSV Innovation Range pricing column) covers the core everyday lens protection pillars across indices 1.50, 1.56, 1.59, 1.60, and 1.67—available in both Crizal Clear (1.56) and BlueUV Capture materials.",
      priceRangeLabel: "₹2,700 – ₹5,800",
      indices: ["1.50", "1.56", "1.59", "1.60", "1.67"],
      keyPoints: [
        "Available across 1.50 to 1.67 indices",
        "Reduced reflection & scratch resistance",
        "Resists smudges; repels water & dust",
        "BlueUV Capture & complete UV protection"
      ],
      features: [
        { title: "Reduced Reflection", desc: "Minimizes unwanted glare and reflections.", icon: "sparkles" },
        { title: "Scratch Resistance", desc: "Resists everyday scratches.", icon: "shield-check" },
        { title: "Smudge Resistance", desc: "Resists smudges for easier everyday care.", icon: "hand" },
        { title: "Water Repellency", desc: "Repels water droplets from the lens.", icon: "droplet" },
        { title: "Dust Repellency", desc: "Repels dust particles.", icon: "wind" },
        { title: "BlueUV Capture", desc: "Incorporates BlueUV Capture protection.", icon: "shield" },
        { title: "Complete UV Protection", desc: "Provides complete UV protection.", icon: "sun" }
      ],
      matrix: {
        reducedReflection: "Included",
        scratchResistance: "Included",
        smudgeResistance: "Included",
        waterRepellency: "Included",
        dustRepellency: "Included",
        blueVioletFilter: "BlueUV Capture",
        essentialBlueLight: "Not explicitly stated in booklet summary",
        uvProtection: "Complete UV Protection",
        specialTech: "BlueUV Capture"
      },
      prices: [
        { index: "1.50", price: "₹2,700", note: "Listed as 'Crizal Easy' in FSV table" },
        { index: "1.56", price: "₹3,400", note: "Listed as 'Crizal Easy' in FSV table" },
        { index: "1.59", price: "₹4,100", note: "Listed as 'Crizal Easy' in FSV table" },
        { index: "1.60", price: "₹4,800", note: "Listed as 'Crizal Easy' in FSV table" },
        { index: "1.67", price: "₹5,800", note: "Listed as 'Crizal Easy' in FSV table" }
      ],
      powerNotes: [
        "Available in Clear (1.56) as well as in Blue UV Capture material (1.50 to 1.67).",
        "Rx to stock +1 day TAT; -2 to -3 cyl will be Rx to stock with +1 day TAT; cross compound available."
      ],
      clearRowsFilter: ["Crizal Easy Pro"],
      blueRowsFilter: [
        "Easy Pro",
        "Easy Pro Rock",
        "Easy Pro Rock Sapphire HR",
        "Easy Pro Rock Sapphire HR (Prevencia)"
      ]
    },
    {
      id: "eyezen-start",
      brandId: "essilor",
      categoryId: "eyezen",
      name: "Eyezen Start Stock",
      shortName: "Eyezen Start",
      route: "products/eyezen-start.html",
      image: "assets/images/prod-eyezen-start.svg",
      tagline: "Aspherical front-surface single-vision design with Crizal Sapphire HR",
      badge: "Stock Available",
      shortDesc:
        "Eyezen single-vision / digital-fatigue stock lens featuring an aspherical front-surface design and available with Crizal Sapphire HR benefits across indices 1.56, 1.60, and 1.67.",
      fullDesc:
        "Eyezen Start Stock combines an aspherical front-surface design for comfortable single-vision wear with Crizal Sapphire HR coating benefits. Consumer reference pricing and complete stock power range tables are available for indices 1.56, 1.60, and 1.67**.",
      priceRangeLabel: "₹6,900 – ₹9,300",
      indices: ["1.56", "1.60", "1.67"],
      keyPoints: [
        "Aspherical front-surface design",
        "Available with Crizal Sapphire HR benefits",
        "Indices 1.56, 1.60, and 1.67**",
        "Full DIA, Power Range, RP & Max Cyl listed"
      ],
      features: [
        { title: "Aspherical Front-Surface Design", desc: "Supports visual comfort, improved contrast, and sharper vision.", icon: "focus" },
        { title: "Crizal Sapphire HR Benefits", desc: "Paired with 360° Multi-Angular reduced reflection, enhanced scratch resistance, and cleanability.", icon: "sparkles" },
        { title: "BlueUV Capture", desc: "Filters blue-violet light while allowing essential blue light (via Sapphire HR benefits).", icon: "shield" },
        { title: "Complete UV Protection", desc: "UV protection included with Crizal Sapphire HR coating benefits.", icon: "sun" }
      ],
      relaxPoints: [
        "Aspherical front-surface design",
        "Visual comfort for single-vision / digital-fatigue wearers",
        "Improved contrast (referenced in Eyezen DualOptim S / Relax platform)",
        "Sharper vision (referenced in Eyezen Relax platform)"
      ],
      protectPoints: [
        "BlueUV Capture protection (via Crizal Sapphire HR benefits)",
        "Filters blue-violet light",
        "Allows essential blue light",
        "Complete UV protection"
      ],
      matrix: {
        reducedReflection: "Sapphire HR Benefits",
        scratchResistance: "Enhanced (Sapphire HR)",
        smudgeResistance: "Included (Sapphire HR)",
        waterRepellency: "Included (Sapphire HR)",
        dustRepellency: "Included (Sapphire HR)",
        blueVioletFilter: "BlueUV Capture",
        essentialBlueLight: "Allowed",
        uvProtection: "Complete UV Protection",
        specialTech: "Aspherical Front Surface + Sapphire HR"
      },
      prices: [
        { index: "1.56", price: "₹6,900", note: "Crizal Sapphire HR" },
        { index: "1.60", price: "₹8,300", note: "Crizal Sapphire HR" },
        { index: "1.67", price: "₹9,300", note: "Crizal Sapphire HR" }
      ],
      powerNotes: [
        "Preserves exact source values including 1.67** annotations and 1.56 DIA 70 RP value (-5) as supplied."
      ],
      isEyezenStart: true
    },
    {
      id: "eyezen-dualoptim-s",
      brandId: "essilor",
      categoryId: "eyezen",
      name: "Eyezen DualOptim S",
      shortName: "DualOptim S",
      route: "products/eyezen-dualoptim-s.html",
      image: "assets/images/prod-eyezen-dualoptim.svg",
      tagline: "Optimized vision at all distances — Relax & Protect",
      badge: "Needs Verification (Price/Range)",
      shortDesc:
        "Eyezen lens design offering optimized vision at all distances, supporting both Relax (improved contrast, sharper vision) and Protect (BlueUV Capture).",
      fullDesc:
        "Eyezen DualOptim S delivers optimized vision at all distances. It pairs the Relax pillar (improved contrast and sharper vision) with the Protect pillar (BlueUV Capture—filtering blue-violet light while allowing essential blue light). Index pricing and power range tables were not included in the supplied summary and are marked as Needs Verification.",
      priceRangeLabel: "Needs Verification",
      indices: [],
      keyPoints: [
        "Optimized vision at all distances",
        "Relax: improved contrast & sharper vision",
        "Protect: BlueUV Capture technology",
        "Filters blue-violet light, allows essential blue light"
      ],
      features: [
        { title: "Optimized Vision at All Distances", desc: "Dual-distance optimization referenced in the supplied Eyezen material.", icon: "focus" },
        { title: "Relax — Improved Contrast", desc: "Supports improved contrast for visual comfort.", icon: "eye" },
        { title: "Relax — Sharper Vision", desc: "Designed to deliver sharper visual clarity.", icon: "sparkles" },
        { title: "Protect — BlueUV Capture", desc: "Filters blue-violet light while allowing essential blue light.", icon: "shield" }
      ],
      relaxPoints: [
        "Optimized vision at all distances",
        "Improved contrast",
        "Sharper vision"
      ],
      protectPoints: [
        "BlueUV Capture",
        "Filters blue-violet light",
        "Allows essential blue light"
      ],
      matrix: {
        reducedReflection: "Needs Verification",
        scratchResistance: "Needs Verification",
        smudgeResistance: "Needs Verification",
        waterRepellency: "Needs Verification",
        dustRepellency: "Needs Verification",
        blueVioletFilter: "BlueUV Capture",
        essentialBlueLight: "Allowed",
        uvProtection: "Needs Verification",
        specialTech: "Relax & Protect"
      },
      prices: [
        { index: "All Indices", price: "Needs Verification", note: "Not supplied in reference overview" }
      ],
      powerNotes: [
        "DIA, Power Range, RP+, MAX CYL, and consumer reference pricing require verification against the full booklet pages."
      ]
    },
    {
      id: "varilux-xr-series",
      brandId: "essilor",
      categoryId: "varilux",
      name: "Varilux XR Series",
      shortName: "Varilux XR",
      route: "products/varilux-xr-series.html",
      image: "assets/images/prod-varilux-xr.svg",
      tagline: "Varilux progressive lens technology powered by Artificial Intelligence",
      badge: "Powered by AI",
      shortDesc:
        "Next-generation Varilux progressive lens referenced in the supplied Essilor material as powered by Artificial Intelligence.",
      fullDesc:
        "The Varilux XR Series represents Essilor's AI-powered progressive lens technology referenced in the supplied booklet advertisement. Specific ADD ranges, index options, DIA specifications, power ranges, and consumer reference prices were not included in the supplied material and are clearly marked as Needs Verification.",
      priceRangeLabel: "Needs Verification",
      indices: [],
      keyPoints: [
        "Powered by Artificial Intelligence",
        "Varilux progressive lens technology",
        "Part of Essilor (#1 in spectacle lenses worldwide)",
        "Technical table & pricing: Needs Verification"
      ],
      features: [
        { title: "Powered by Artificial Intelligence", desc: "Referenced directly in the supplied Essilor Varilux XR Series material.", icon: "cpu" },
        { title: "Varilux Progressive Lens Technology", desc: "Flagship Essilor progressive lens category for presbyopic visual solutions.", icon: "layers" },
        { title: "170+ Years of Research Heritage", desc: "Backed by Essilor's 170+ years of research on visual health.", icon: "microscope" }
      ],
      matrix: {
        reducedReflection: "Needs Verification",
        scratchResistance: "Needs Verification",
        smudgeResistance: "Needs Verification",
        waterRepellency: "Needs Verification",
        dustRepellency: "Needs Verification",
        blueVioletFilter: "Needs Verification",
        essentialBlueLight: "Needs Verification",
        uvProtection: "Needs Verification",
        specialTech: "AI-Powered Progressive Technology"
      },
      prices: [
        { index: "All Indices", price: "Needs Verification", note: "Not supplied in reference overview" }
      ],
      powerNotes: [
        "ADD values, index availability, DIA, Power Range, RP+, MAX CYL, and consumer reference prices are marked Needs Verification."
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     TABLE A: FSV CRIZAL INNOVATION RANGE (₹)
     ------------------------------------------------------------------------ */
  fsvCrizalPricing: {
    title: "FSV Crizal Innovation Range",
    subtitle: "Consumer reference prices in ₹ (INR) by index and Crizal coating",
    columns: ["Index", "Crizal Easy", "Crizal Rock", "Crizal Sapphire HR", "Crizal Prevencia"],
    rows: [
      { index: "1.50", easy: "2,700", rock: "-", sapphire: "-", prevencia: "-" },
      { index: "1.56", easy: "3,400", rock: "3,900", sapphire: "5,400", prevencia: "6,200**" },
      { index: "1.59", easy: "4,100", rock: "4,600", sapphire: "6,100", prevencia: "6,900**" },
      { index: "1.60", easy: "4,800", rock: "5,300", sapphire: "6,800", prevencia: "7,600**" },
      { index: "1.67", easy: "5,800", rock: "6,300", sapphire: "7,800", prevencia: "8,600**" }
    ],
    notes: [
      "Side Notes: Clear available in 1.56 (4 cyl); Blue UV protection.",
      "\"Now available in Clear as well as in Blue UV Capture material.\"",
      "All values in ₹ (INR). ** marker preserved verbatim from the source booklet."
    ]
  },

  /* ------------------------------------------------------------------------
     TABLE B: EYEZEN START STOCK PRICE TABLE (₹)
     ------------------------------------------------------------------------ */
  eyezenStartPricing: {
    title: "Eyezen Start Stock Price Table",
    subtitle: "Consumer reference prices in ₹ (INR) with Crizal Sapphire HR",
    columns: ["Index", "Crizal Sapphire HR"],
    rows: [
      { index: "1.56", sapphire: "6,900" },
      { index: "1.60", sapphire: "8,300" },
      { index: "1.67", sapphire: "9,300" }
    ],
    notes: [
      "All prices are in ₹ (INR) matching the India catalog format."
    ]
  },

  /* ------------------------------------------------------------------------
     TABLE C: CRIZAL WITH BLUE PROTECTION — POWER RANGE (33 Exact Rows)
     ------------------------------------------------------------------------ */
  crizalBluePowerRange: {
    title: "Crizal with Blue Protection — Power Range",
    subtitle: "Complete stock & Rx-to-stock availability across Easy Pro, Rock, Sapphire HR, and Prevencia",
    rows: [
      { product: "Easy Pro", index: "1.50", dia: "65", powerRange: "+0.25/+4*", rp: "+4", maxCyl: "-2" },
      { product: "Easy Pro", index: "1.50", dia: "70", powerRange: "Plano/-5", rp: "-5", maxCyl: "-2" },

      { product: "Easy Pro Rock", index: "1.56*", dia: "65", powerRange: "+0.25/+3*", rp: "+3", maxCyl: "-2" },
      { product: "Easy Pro Rock", index: "1.56*", dia: "70", powerRange: "-6.25/-8", rp: "-8", maxCyl: "-2" },

      { product: "Easy Pro Rock Sapphire HR", index: "1.56*", dia: "73", powerRange: "-4.25/-6", rp: "-8", maxCyl: "-2" },
      { product: "Easy Pro Rock Sapphire HR", index: "1.56*", dia: "73", powerRange: "Plano/-4", rp: "-7", maxCyl: "-3" },
      { product: "Easy Pro Rock Sapphire HR", index: "1.59", dia: "65", powerRange: "+1/+4*", rp: "+4", maxCyl: "-2" },
      { product: "Easy Pro Rock Sapphire HR", index: "1.59", dia: "70", powerRange: "+0.25/+0.75*", rp: "+0.75", maxCyl: "-2" },
      { product: "Easy Pro Rock Sapphire HR", index: "1.59", dia: "70", powerRange: "-6.25/-8", rp: "-8", maxCyl: "-2" },
      { product: "Easy Pro Rock Sapphire HR", index: "1.60", dia: "65", powerRange: "+0.25/+4", rp: "+4", maxCyl: "-2" },
      { product: "Easy Pro Rock Sapphire HR", index: "1.60", dia: "70", powerRange: "-6.25/-8", rp: "-8", maxCyl: "-2" },
      { product: "Easy Pro Rock Sapphire HR", index: "1.60", dia: "75", powerRange: "Plano/-6", rp: "-8", maxCyl: "-2" },

      { product: "Easy Pro Rock Sapphire HR (Prevencia)", index: "1.67", dia: "65", powerRange: "+0.25/+6*", rp: "+6", maxCyl: "-2" },
      { product: "Easy Pro Rock Sapphire HR (Prevencia)", index: "1.67", dia: "70", powerRange: "-7.25/-10", rp: "-10", maxCyl: "-2" },
      { product: "Easy Pro Rock Sapphire HR (Prevencia)", index: "1.67", dia: "75", powerRange: "-10.25/-12 (Only SPH)", rp: "-", maxCyl: "NA" },
      { product: "Easy Pro Rock Sapphire HR (Prevencia)", index: "1.67", dia: "75", powerRange: "-6.25/-7", rp: "-9", maxCyl: "-2" },
      { product: "Easy Pro Rock Sapphire HR (Prevencia)", index: "1.67", dia: "75", powerRange: "-7.25/-8", rp: "-9", maxCyl: "-1" },
      { product: "Easy Pro Rock Sapphire HR (Prevencia)", index: "1.67", dia: "80", powerRange: "Plano/-6", rp: "-8", maxCyl: "-2" },

      { product: "Prevencia", index: "1.56*", dia: "65", powerRange: "0.25/+5*", rp: "+5", maxCyl: "-2" },
      { product: "Prevencia", index: "1.56*", dia: "70", powerRange: "-6.25/-8", rp: "-8", maxCyl: "-2" },
      { product: "Prevencia", index: "1.56*", dia: "73", powerRange: "-4.25/-6", rp: "-8", maxCyl: "-2" },
      { product: "Prevencia", index: "1.56*", dia: "73", powerRange: "Plano/-4", rp: "-7", maxCyl: "-3" },
      { product: "Prevencia", index: "1.59", dia: "65", powerRange: "+1/+4*", rp: "+4", maxCyl: "-2" },
      { product: "Prevencia", index: "1.59", dia: "70", powerRange: "+0.25/+0.75*", rp: "+0.75", maxCyl: "-2" },
      { product: "Prevencia", index: "1.59", dia: "70", powerRange: "Plano/-8", rp: "-8", maxCyl: "-2" },

      { product: "Prevencia (1.60 / 1.67 block)", index: "1.60", dia: "65", powerRange: "+0.25/+4*", rp: "+4", maxCyl: "-2" },
      { product: "Prevencia (1.60 / 1.67 block)", index: "1.60", dia: "75", powerRange: "Plano/-6", rp: "-6", maxCyl: "-2" },
      { product: "Prevencia (1.60 / 1.67 block)", index: "1.67", dia: "65", powerRange: "+0.25/+6*", rp: "+6", maxCyl: "-2" },
      { product: "Prevencia (1.60 / 1.67 block)", index: "1.67", dia: "70", powerRange: "-7.25/-10", rp: "-10", maxCyl: "-2" },
      { product: "Prevencia (1.60 / 1.67 block)", index: "1.67", dia: "75", powerRange: "-10.25/-12 (Only SPH)", rp: "-", maxCyl: "NA" },
      { product: "Prevencia (1.60 / 1.67 block)", index: "1.67", dia: "75", powerRange: "-6.25/-7", rp: "-9", maxCyl: "-2" },
      { product: "Prevencia (1.60 / 1.67 block)", index: "1.67", dia: "75", powerRange: "-7.25/-8", rp: "-9", maxCyl: "-1" },
      { product: "Prevencia (1.60 / 1.67 block)", index: "1.67", dia: "80", powerRange: "Plano/-6", rp: "-8", maxCyl: "-2" }
    ],
    notes: [
      "Footnote: Rx to stock +1 day TAT; -2 to -3 cyl will be Rx to stock with +1 day TAT; cross compound available.",
      "Note: RP+ column reflects the exact RP values supplied in the booklet summary. Asterisk (*) markers preserved verbatim."
    ]
  },

  /* ------------------------------------------------------------------------
     TABLE D: CRIZAL CLEAR — POWER RANGE (8 Exact Rows)
     ------------------------------------------------------------------------ */
  crizalClearPowerRange: {
    title: "Crizal Clear — Power Range",
    subtitle: "Rx to stock +1 day TAT; cross compound available",
    rows: [
      { product: "Crizal Easy Pro", index: "1.56", dia: "65", powerRange: "+0.25/+4", rp: "+4", maxCyl: "-2" },
      { product: "Crizal Easy Pro", index: "1.56", dia: "70", powerRange: "-6.25/-8", rp: "-8", maxCyl: "-2" },
      { product: "Crizal Easy Pro", index: "1.56", dia: "73", powerRange: "Plano/-6", rp: "-6", maxCyl: "-2" },
      { product: "Crizal Rock", index: "1.56", dia: "65", powerRange: "+0.25/+5*", rp: "+5", maxCyl: "-2" },
      { product: "Crizal Rock", index: "1.56", dia: "70", powerRange: "-6.25/-8", rp: "-8", maxCyl: "-2" },
      { product: "Crizal Rock", index: "1.56", dia: "73", powerRange: "-6.25/-8", rp: "-8", maxCyl: "-2" },
      { product: "Crizal Rock", index: "1.56", dia: "73", powerRange: "-4.25/-6", rp: "-8", maxCyl: "-2" },
      { product: "Crizal Rock", index: "1.56", dia: "73", powerRange: "Plano/-4", rp: "-8", maxCyl: "-4" }
    ],
    notes: [
      "Rx to stock +1 day TAT; cross compound available.",
      "Clear available in 1.56 (4 cyl). Asterisk (*) marker preserved verbatim."
    ]
  },

  /* ------------------------------------------------------------------------
     TABLE E: EYEZEN START STOCK — POWER RANGE (11 Exact Rows)
     ------------------------------------------------------------------------ */
  eyezenStartPowerRange: {
    title: "Eyezen Start Stock — Power Range",
    subtitle: "Exact stock availability across indices 1.56, 1.60, and 1.67**",
    rows: [
      { index: "1.56", dia: "65", powerRange: "+0.25/+3*", rp: "+3", maxCyl: "-2" },
      { index: "1.56", dia: "70", powerRange: "-5.25/-6", rp: "-5", maxCyl: "-2" },
      { index: "1.56", dia: "73", powerRange: "Plano/-5", rp: "-5", maxCyl: "-2" },
      { index: "1.60", dia: "65", powerRange: "+0.25/+3", rp: "+3", maxCyl: "-2" },
      { index: "1.60", dia: "75", powerRange: "Plano/-6", rp: "-6", maxCyl: "-2" },
      { index: "1.67**", dia: "65", powerRange: "+0.25/+6*", rp: "+6", maxCyl: "-2" },
      { index: "1.67**", dia: "70", powerRange: "-10.25/-12 (Only SPH)", rp: "-", maxCyl: "NA" },
      { index: "1.67**", dia: "70", powerRange: "-7.25/-10", rp: "-10", maxCyl: "-2" },
      { index: "1.67**", dia: "75", powerRange: "-6.25/-7", rp: "-9", maxCyl: "-2" },
      { index: "1.67**", dia: "75", powerRange: "-7.25/-8", rp: "-9", maxCyl: "-1" },
      { index: "1.67**", dia: "80", powerRange: "Plano/-6", rp: "-8", maxCyl: "-2" }
    ],
    notes: [
      "Note: Values including 1.67**, *, (Only SPH), NA, and 1.56 DIA 70 RP (-5) are preserved verbatim as supplied."
    ]
  },

  /* ------------------------------------------------------------------------
     CRIZAL FEATURE COMPARISON MATRIX
     ------------------------------------------------------------------------ */
  crizalFeatureMatrix: [
    { key: "reducedReflection", label: "Reduced Reflection" },
    { key: "scratchResistance", label: "Scratch Resistance" },
    { key: "smudgeResistance", label: "Smudge Resistance" },
    { key: "waterRepellency", label: "Water Repellency" },
    { key: "dustRepellency", label: "Dust Repellency" },
    { key: "blueVioletFilter", label: "Blue-Violet Light Filtering" },
    { key: "essentialBlueLight", label: "Essential Blue Light" },
    { key: "uvProtection", label: "UV Protection" }
  ]
};
