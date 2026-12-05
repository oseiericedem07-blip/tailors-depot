const PRODUCTS = [
  {
    id: 1, name: "Pure Breathable Linen Fabric", category: "Fabrics & Textiles",
    price: 65, oldPrice: 78, image: "images/linfab.jpeg", featured: false,
    description: "Lightweight, crisp natural-blend linen ideal for tailored shirts, trousers, and breathable everyday wear.", hue: 35
  },
  {
    id: 2, name: "Royal Jacquard Brocade Fabric", category: "Fabrics & Textiles",
    price: 95, oldPrice: 115, image: "images/brofab.jpeg", featured: true,
    description: "Richly textured woven brocade with raised metallic patterns for traditional wear, structured gowns, and jackets.", hue: 40
  },
  {
    id: 3, name: "Ergonomic Precision Seam Ripper", category: "Cutting & Measuring Tools",
    price: 15, image: "images/searip.jpeg", featured: false,
    description: "Sharp steel-point stitch unpicker with a protective cap and comfort-grip handle for clean alterations.", hue: 215
  },
  {
    id: 4, name: "Universal Industrial Sewing Machine V-Belt", category: "Machine Spare Parts & Maintenance",
    price: 35, image: "images/macbel.jpeg", featured: false,
    description: "Durable, high-grip rubber motor drive belt built to prevent slippage on industrial sewing machines.", hue: 218
  },
  {
    id: 5, name: "Crystal-Clear Sewing Machine Oil (1L / Spout)", category: "Machine Spare Parts & Maintenance",
    price: 45, image: "images/macoil.jpeg", featured: false,
    description: "Non-staining, low-viscosity lubricating oil that keeps industrial and domestic machines running quietly.", hue: 220
  },
  {
    id: 6, name: "Multi-Purpose Presser Foot Set (Assorted)", category: "Machine Spare Parts & Maintenance",
    price: 80, oldPrice: 95, image: "images/prefoo.jpg", featured: false,
    description: "Precision steel presser feet kit including zipper, rolled hem, and standard straight-stitch attachments.", hue: 212
  },
  {
    id: 7, name: "Contoured Tailoring Shoulder Pads (Pair)", category: "Haberdashery & Garment Structure",
    price: 20, image: "images/shopad.jpeg", featured: false,
    description: "Medium-density covered foam pads engineered to give blazers, coats, and dresses crisp shoulder structure.", hue: 43
  },
  {
    id: 8, name: "Molded Sew-In Bust Cups (Pair)", category: "Haberdashery & Garment Structure",
    price: 25, image: "images/bracup.jpeg", featured: false,
    description: "Smooth, breathable contoured padding designed for seamless insertion into bridal gowns, corsets, and tops.", hue: 23
  },
  {
    id: 9, name: "Flexible Rigilene & Spiral Corset Boning (Roll)", category: "Haberdashery & Garment Structure",
    price: 50, image: "images/bone.jpg", featured: false,
    description: "High-retention support boning that shapes strapless bodices, corsets, and structured evening wear.", hue: 213
  },
  {
    id: 10, name: "100% Cotton Double-Fold Bias Binding Tape", category: "Haberdashery & Garment Structure",
    price: 18, image: "images/bias.jpeg", featured: false,
    description: "Pre-folded soft cotton binding tape for neat neckline finishes, armholes, and curved edge piping.", hue: 216
  },
  {
    id: 11, name: "Rust-Resistant Metal Eyelets & Grommets Pack", category: "Threads, Zippers & Fasteners",
    price: 30, image: "images/eyegro.jpeg", featured: false,
    description: "Heavy-duty metal ring grommets ideal for lace-up corsets, hoodie drawstrings, belts, and bags.", hue: 46
  },
  {
    id: 12, name: "Heavy-Duty Snap Fastener & Press Stud Kit", category: "Threads, Zippers & Fasteners",
    price: 95, image: "images/prestu.jpeg", featured: false,
    description: "Complete metal snap button assortment with setting tools for jackets, baby wear, and leatherwork.", hue: 212
  },
  {
    id: 13, name: "Continuous Nylon Coil Zipper Chain + Sliders", category: "Threads, Zippers & Fasteners",
    price: 40, image: "images/conzip.jpeg", featured: false,
    description: "Cut-to-length zipper roll with matching pull sliders, perfect for custom cushions, bags, and bulk production.", hue: 215
  },
  {
    id: 14, name: "Heavy-Duty Open-End Separating Jacket Zipper", category: "Threads, Zippers & Fasteners",
    price: 22, image: "images/opeend.jpeg", featured: false,
    description: "Smooth-gliding separating zipper built for bomber jackets, hoodies, cardigans, and outerwear.", hue: 215
  },
  {
    id: 15, name: "Solid Brass Heavy-Duty Denim Jeans Zipper", category: "Threads, Zippers & Fasteners",
    price: 15, image: "images/brazip.jpeg", featured: false,
    description: "Reinforced auto-lock brass zipper teeth on sturdy cotton tape, engineered for denim trousers and workwear.", hue: 40
  },
  {
    id: 16, name: "Concealed Invisible Dress Zippers (Assorted)", category: "Threads, Zippers & Fasteners",
    price: 10, image: "images/invzip.jpeg", featured: false,
    description: "Discreet hidden-coil zippers that blend seamlessly into dress seams, skirts, and formal wear.", hue: 210
  },
  {
    id: 17, name: "Extra-Strong Denim & Topstitching Thread", category: "Threads, Zippers & Fasteners",
    price: 25, image: "images/jeatop.jpeg", featured: false,
    description: "Thick, high-tensile bonded thread designed for bold decorative seams on jeans, bags, and upholstery.", hue: 35
  },
  {
    id: 18, name: "5000-Yard Industrial Polyester Thread Cones", category: "Threads, Zippers & Fasteners",
    price: 30, oldPrice: 36, image: "images/indthr.jpeg", featured: true,
    description: "Lint-free, high-speed spun polyester cones built to withstand continuous industrial lockstitch and overlock runs.", hue: 212
  },
  {
    id: 19, name: "60-Inch / 150cm Dual-Scale Tailor’s Tape", category: "Cutting & Measuring Tools",
    price: 12, image: "images/meatap.jpeg", featured: false,
    description: "Tear-resistant fiberglass measuring tape with clear inch and centimeter markings and metal tips.", hue: 45
  },
  {
    id: 20, name: "45mm Ergonomic Rotary Fabric Cutter", category: "Cutting & Measuring Tools",
    price: 75, image: "images/rotcut.jpeg", featured: false,
    description: "Razor-sharp rolling blade cutter with safety lock for effortless straight and curved multi-layer fabric cuts.", hue: 215
  },
  {
    id: 21, name: "Spring-Action Steel Thread Snips", category: "Cutting & Measuring Tools",
    price: 18, image: "images/thrsni.jpeg", featured: false,
    description: "Compact, ultra-sharp U-shaped nippers for rapid thread trimming right at the sewing machine needle.", hue: 212
  },
  {
    id: 22, name: "Stainless Steel Zig-Zag Pinking Shears", category: "Cutting & Measuring Tools",
    price: 85, image: "images/pinshe.jpeg", featured: false,
    description: "Sawtooth-blade dressmaking scissors that prevent woven fabric edges from fraying without overlocking.", hue: 218
  },
  {
    id: 23, name: "10-Inch Heavy-Duty Dressmaker Shears", category: "Cutting & Measuring Tools",
    price: 110, oldPrice: 130, image: "images/dreshe.jpeg", featured: true,
    description: "Forged high-carbon steel blades with offset ergonomic handles for smooth, accurate cutting across heavy textiles.", hue: 216
  },
  {
    id: 24, name: "Premium Corded & Guipure Lace Fabric", category: "Fabrics & Textiles",
    price: 140, oldPrice: 165, image: "images/lacgui.jpeg", featured: true,
    description: "Intricately embroidered bridal and occasion lace featuring rich floral motifs and scalloped edges.", hue: 38
  },
  {
    id: 25, name: "Sheer Crisp Silk-Touch Organza Roll", category: "Fabrics & Textiles",
    price: 45, image: "images/chiorg.jpeg", featured: false,
    description: "Lightweight, translucent woven organza ideal for structured sleeves, overlays, veils, and event decor.", hue: 210
  },
  {
    id: 26, name: "Luxury Bridal & Duchess Satin Fabric", category: "Fabrics & Textiles",
    price: 55, oldPrice: 68, image: "images/satin.jpg", featured: true,
    description: "Smooth, medium-weight satin with a luminous sheen and graceful drape for evening gowns and linings.", hue: 30
  },
  {
    id: 27, name: "Crisp 100% Cotton Poplin Shirting Fabric", category: "Fabrics & Textiles",
    price: 45, image: "images/cotpop.jpeg", featured: false,
    description: "Smooth, tightly woven breathable cotton ideal for structured button-down shirts, uniforms, and dresses.", hue: 208
  },
  {
    id: 28, name: "Single-Head Computerised Embroidery Machine", category: "Sewing Machines & Heavy Equipment",
    price: 14500, oldPrice: 15800, image: "images/comemb.jpeg", featured: true,
    description: "High-precision digital embroidery system with LCD touchscreen, USB pattern import, and automatic thread trim.", hue: 217
  },
  {
    id: 29, name: "Heavy-Duty Metal-Frame Domestic Machine", category: "Sewing Machines & Heavy Equipment",
    price: 2400, image: "images/headut.jpeg", featured: false,
    description: "High-torque portable sewing machine capable of stitching denim, canvas, and multiple layers with ease.", hue: 215
  },
  {
    id: 30, name: "Portable Multi-Stitch Electric Sewing Machine", category: "Sewing Machines & Heavy Equipment",
    price: 1650, image: "images/domele.jpeg", featured: false,
    description: "User-friendly tabletop machine featuring built-in utility/decorative stitches, automatic bobbin winder, and LED light.", hue: 212
  },
  {
    id: 31, name: "4-Thread Direct-Drive Industrial Overlocker", category: "Sewing Machines & Heavy Equipment",
    price: 5200, oldPrice: 5750, image: "images/indover.jpeg", featured: true,
    description: "High-speed commercial serger with built-in servo motor for clean seam finishing, trimming, and stretch knits.", hue: 216
  },
  {
    id: 32, name: "Direct-Drive Industrial Straight-Stitch Machine", category: "Sewing Machines & Heavy Equipment",
    price: 4800, oldPrice: 5250, image: "images/indstra.jpeg", featured: true,
    description: "Whisper-quiet commercial lockstitch machine with adjustable speed control, LED needle light, and full table stand.", hue: 214
  }
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
  return "GHc " + Number(n).toFixed(2);
}

function renderPrice(p) {
  const hasDiscount = typeof p.oldPrice === "number" && p.oldPrice > p.price;
  if (!hasDiscount) {
    return `<span class="price">${formatPrice(p.price)}</span>`;
  }
  return `
    <span class="price-wrap">
      <span class="price">${formatPrice(p.price)}</span>
      <del class="old-price">${formatPrice(p.oldPrice)}</del>
    </span>
  `;
}

function productMedia(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
  }
  return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}

function productCard(p) {
  return `
    <article class="card">
      <div class="card-media">${productMedia(p)}</div>
      <div class="card-body">
        <p class="card-cat">${p.category}</p>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          ${renderPrice(p)}
          <button class="btn btn-small" data-add="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>
  `;
}