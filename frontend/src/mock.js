/*
  Frontend-only mock data and helpers for demo e-commerce.
  Note: This replaces backend calls for now. Will be swapped with real API later.
*/

export const CATEGORIES = ["Electronics", "Apparel", "Home & Decor"];

const heroImages = {
  tech: "https://images.unsplash.com/photo-1586898633445-fc34716255b2?q=85&amp;auto=format&amp;fit=crop&amp;w=1400",
};

export const HERO_IMAGE = heroImages.tech;

function uid(prefix = "p") {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

const imgByCategory = (category) => {
  const base = {
    Electronics: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&amp;auto=format&amp;fit=crop&amp;w=1000",
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&amp;auto=format&amp;fit=crop&amp;w=1000",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&amp;auto=format&amp;fit=crop&amp;w=1000",
    ],
    Apparel: [
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&amp;auto=format&amp;fit=crop&amp;w=1000",
      "https://images.unsplash.com/photo-1514996937319-344454492b37?q=80&amp;auto=format&amp;fit=crop&amp;w=1000",
      "https://images.unsplash.com/photo-1503342217505-b0a15cf70489?q=80&amp;auto=format&amp;fit=crop&amp;w=1000",
    ],
    "Home & Decor": [
      "https://images.unsplash.com/photo-1493666438817-866a91353ca9?q=80&amp;auto=format&amp;fit=crop&amp;w=1000",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&amp;auto=format&amp;fit=crop&amp;w=1000",
      "https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?q=80&amp;auto=format&amp;fit=crop&amp;w=1000",
    ],
  };
  return base[category] || base.Electronics;
};

const namesByCategory = {
  Electronics: [
    "Aurora Wireless Headphones",
    "PulseFit Smartwatch",
    "Nebula Bluetooth Speaker",
    "Orbit USB-C Hub",
    "Volt Power Bank",
    "Lumen LED Desk Lamp",
    "Atlas Mechanical Keyboard",
    "Nova 4K Action Cam",
  ],
  Apparel: [
    "Luxe Cotton Tee",
    "Aero Performance Hoodie",
    "Sculpt Denim Jacket",
    "Flow Joggers",
    "Terra Canvas Tote",
    "Stride Running Shorts",
    "Breeze Linen Shirt",
    "Halo Baseball Cap",
  ],
  "Home & Decor": [
    "Forma Ceramic Vase",
    "Calm Soy Candle",
    "Drift Woven Throw",
    "Arc Table Clock",
    "Nest Storage Baskets",
    "Quartz Wall Art",
    "Echo Plant Pot",
    "Slate Coaster Set",
  ],
};

function generateProducts() {
  const products = [];
  for (const cat of CATEGORIES) {
    const names = namesByCategory[cat];
    for (let i = 0; i &lt; 8; i++) {
      const id = uid();
      const price = Number((Math.random() * (cat === "Electronics" ? 399 : 129) + (cat === "Electronics" ? 49 : 12)).toFixed(2));
      const rating = Math.round(Math.random() * 20) / 4 + 3; // 3 - 8
      const imgs = imgByCategory(cat);
      const images = [imgs[0], imgs[1], imgs[2]].map((src, idx) =&gt; `${src}&amp;ixid=${id}${idx}`);
      products.push({
        id,
        name: names[i % names.length],
        category: cat,
        price,
        rating: Number(rating.toFixed(1)),
        images,
        description:
          "Premium quality with a modern, minimalist aesthetic. Designed for everyday use with durable materials and a clean silhouette.",
        inventory: Math.floor(Math.random() * 30) + 5,
        tags: [cat.split(" ")[0], "New", "Trending"],
      });
    }
  }
  return products;
}

const PRODUCT_DB = generateProducts();

// Simulated network latency
const delay = (ms = 400) =&gt; new Promise((res) =&gt; setTimeout(res, ms));

export async function getProducts({ q = "", category = "All", price = [0, 1000] } = {}) {
  await delay();
  const [min, max] = price;
  const text = q.trim().toLowerCase();
  return PRODUCT_DB.filter((p) =&gt; {
    const matchText = !text || p.name.toLowerCase().includes(text) || p.description.toLowerCase().includes(text);
    const matchCat = category === "All" || p.category === category;
    const matchPrice = p.price &gt;= min &amp;&amp; p.price &lt;= max;
    return matchText &amp;&amp; matchCat &amp;&amp; matchPrice;
  });
}

export async function getFeaturedProducts() {
  await delay();
  return PRODUCT_DB.slice(0, 8);
}

export async function getProductById(id) {
  await delay();
  return PRODUCT_DB.find((p) =&gt; p.id === id) || null;
}

export async function getCategories() {
  await delay(150);
  return ["All", ...CATEGORIES];
}

export function money(n) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);
}