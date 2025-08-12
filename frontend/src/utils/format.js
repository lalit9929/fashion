export function money(n) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);
}

export const HERO_IMAGE = "https://images.unsplash.com/photo-1586898633445-fc34716255b2?q=85&auto=format&fit=crop&w=1400";