import React, { useEffect, useMemo, useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, useLocation, Link, useNavigate, useSearchParams, useParams } from "react-router-dom";
import axios from "axios";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { CartProvider, useCart } from "./context/CartContext";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "./components/ui/card";
import { Input } from "./components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./components/ui/select";
import { Slider } from "./components/ui/slider";
import { Badge } from "./components/ui/badge";
import { useToast } from "./hooks/use-toast";
import { Toaster } from "./components/ui/toaster";
import { getCategories, getFeaturedProducts, getProductById, getProducts, postContact } from "./api";
import { HERO_IMAGE, money } from "./utils/format";
import { ShoppingBag, Star } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

function usePageTitle(title) {
  const location = useLocation();
  useEffect(() => {
    document.title = title ? `${title} • Tech Sleek` : "Tech Sleek";
  }, [location.pathname, title]);
}

function useFonts() {
  useEffect(() => {
    const l1 = document.createElement("link");
    l1.rel = "preconnect"; l1.href = "https://fonts.googleapis.com";
    const l2 = document.createElement("link");
    l2.rel = "preconnect"; l2.href = "https://fonts.gstatic.com"; l2.crossOrigin = "";
    const l3 = document.createElement("link");
    l3.rel = "stylesheet"; l3.href = "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&family=Sora:wght@400;500;600;700&display=swap";
    document.head.appendChild(l1); document.head.appendChild(l2); document.head.appendChild(l3);
    document.documentElement.style.fontFamily = "Sora, ui-sans-serif, system-ui";
  }, []);
}

function Stars({ value }) {
  const full = Math.floor(value);
  const half = value - full >= 0.5;
  return (
    <div className="flex items-center gap-1" aria-label={`Rating ${value} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={16} className={`${i < full ? "fill-amber-400 text-amber-400" : half && i === full ? "fill-amber-300 text-amber-300" : "text-slate-300"}`} />
      ))}
      <span className="ml-1 text-xs text-slate-500">{value.toFixed(1)}</span>
    </div>
  );
}

function ProductCard({ p, onAdd }) {
  return (
    <Card className="group overflow-hidden hover:shadow-md transition-shadow">
      <CardHeader className="p-0">
        <Link to={`/product/${p.id}`} className="block aspect-square overflow-hidden bg-slate-50">
          <img src={p.images?.[0]} alt={p.name} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
        </Link>
      </CardHeader>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link to={`/product/${p.id}`} className="font-medium text-slate-900 hover:text-teal-700">{p.name}</Link>
            <div className="mt-1 text-sm text-slate-500">{p.category}</div>
          </div>
          <div className="text-teal-700 font-semibold">{money(p.price)}</div>
        </div>
        <div className="mt-2"><Stars value={p.rating} /></div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button onClick={() => onAdd(p)} className="w-full bg-teal-600 hover:bg-teal-700">
          <ShoppingBag className="mr-2" size={18} /> Add to cart
        </Button>
      </CardFooter>
    </Card>
  );
}

function HomePage() {
  usePageTitle("Home");
  useFonts();
  const [featured, setFeatured] = useState([]);
  const { add } = useCart();
  const { toast } = useToast();

  useEffect(() => {
    getFeaturedProducts().then(setFeatured).catch(() => setFeatured([]));
  }, []);

  useEffect(() => {
    // Non-blocking hello world check for backend reachability
    const helloWorldApi = async () => {
      try { const response = await axios.get(`${API}/`); console.log(response.data.message); } catch (e) { console.log("Backend not reachable"); }
    };
    helloWorldApi();
  }, []);

  const onAdd = (p) => {
    add(p, 1);
    toast({ title: "Added to cart", description: `${p.name} added.` });
  };

  return (
    <main>
      <section className="bg-gradient-to-b from-slate-50 to-white border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl/tight md:text-5xl/tight font-bold text-slate-900">
              Elevate everyday essentials with a tech-sleek touch
            </h1>
            <p className="mt-4 text-slate-600 max-w-prose">
              A premium demo storefront built for speed, scalability, and style. Explore a curated selection across
              Electronics, Apparel, and Home & Decor.
            </p>
            <div className="mt-6 flex gap-3">
              <Button asChild className="bg-teal-600 hover:bg-teal-700">
                <Link to="/shop">Shop now</Link>
              </Button>
              <Button asChild variant="outline" className="border-slate-300">
                <Link to="/about">About us</Link>
              </Button>
            </div>
            <div className="mt-8 flex gap-2">
              { ["Free returns", "Fast shipping", "Secure checkout"].map((t) => (
                <Badge key={t} variant="secondary" className="bg-slate-100">{t}</Badge>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] overflow-hidden rounded-xl bg-slate-100 ring-1 ring-slate-200">
              <img src={HERO_IMAGE} alt="Minimal tech arrangement" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-semibold">Featured products</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (<ProductCard key={p.id} p={p} onAdd={onAdd} />))}
        </div>
      </section>
    </main>
  );
}

function ShopFilters({ category, setCategory, price, setPrice, q, setQ, categories }) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="flex-1 grid sm:grid-cols-2 md:grid-cols-3 gap-3">
        <div className="space-y-2">
          <label className="text-sm text-slate-600">Search</label>
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products" />
        </div>
        <div className="space-y-2">
          <label className="text-sm text-slate-600">Category</label>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((c) => (
                <SelectItem key={c} value={c}>{c}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <label className="text-sm text-slate-600">Price range</label>
          <div className="px-2">
            <Slider value={price} onValueChange={setPrice} min={0} max={500} step={5} />
            <div className="mt-1 text-xs text-slate-500">${price[0]} - ${price[1]}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ShopPage() {
  usePageTitle("Shop");
  useFonts();
  const { add } = useCart();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const initialCategory = params.get("category") || "All";
  const initialQ = params.get("q") || "";

  const [categories, setCategories] = useState(["All"]);
  const [q, setQ] = useState(initialQ);
  const [category, setCategory] = useState(initialCategory);
  const [price, setPrice] = useState([0, 500]);
  const [loading, setLoading] = useState(false);
  const [list, setList] = useState([]);

  useEffect(() => { getCategories().then(setCategories).catch(() => setCategories(["All"])); }, []);

  useEffect(() => {
    setLoading(true);
    getProducts({ q, category, price }).then((res) => { setList(res); setLoading(false); }).catch(() => { setList([]); setLoading(false); });
    const nextParams = new URLSearchParams();
    if (q) nextParams.set("q", q);
    if (category && category !== "All") nextParams.set("category", category);
    navigate({ pathname: "/shop", search: nextParams.toString() }, { replace: true });
  }, [q, category, price, navigate]);

  const onAdd = (p) => { add(p, 1); toast({ title: "Added to cart", description: `${p.name} added.` }); };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-semibold">Shop</h1>
      <div className="mt-6">
        <ShopFilters category={category} setCategory={setCategory} price={price} setPrice={setPrice} q={q} setQ={setQ} categories={categories} />
      </div>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="h-80 animate-pulse bg-slate-50"/>
          ))
        ) : (
          list.map((p) => <ProductCard key={p.id} p={p} onAdd={onAdd} />)
        )}
      </div>
      { !loading && list.length === 0 && (<p className="mt-8 text-slate-500">No products found.</p>) }
    </main>
  );
}

function ProductPage() {
  usePageTitle("Product");
  useFonts();
  const { id } = useParams();
  const [p, setP] = useState(null);
  const [img, setImg] = useState(0);
  const { add } = useCart();
  const { toast } = useToast();

  useEffect(() => { getProductById(id).then(setP).catch(() => setP(null)); }, [id]);

  if (!p) return <main className="mx-auto max-w-6xl px-4 py-12">Loading...</main>;

  const onAdd = () => { add(p, 1); toast({ title: "Added to cart", description: `${p.name} added.` }); };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 grid md:grid-cols-2 gap-10">
      <div>
        <div className="aspect-square overflow-hidden rounded-xl bg-slate-100 ring-1 ring-slate-200">
          <img src={p.images?.[img]} alt={p.name} className="h-full w-full object-cover" />
        </div>
        <div className="mt-3 flex gap-3">
          {p.images?.map((src, i) => (
            <button key={i} onClick={() => setImg(i)} className={`h-16 w-16 overflow-hidden rounded border ${i === img ? "border-teal-600" : "border-slate-200"}`}>
              <img src={src} alt={`${p.name} ${i+1}`} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>
      <div>
        <h1 className="text-3xl font-semibold">{p.name}</h1>
        <div className="mt-2"><Stars value={p.rating} /></div>
        <div className="mt-4 text-2xl font-semibold text-teal-700">{money(p.price)}</div>
        <p className="mt-4 text-slate-600">{p.description}</p>
        <div className="mt-2 text-sm text-slate-500">In stock: {p.inventory}</div>
        <div className="mt-4 flex gap-2">
          {p.tags?.map((t) => (<Badge key={t} variant="secondary" className="bg-slate-100">{t}</Badge>))}
        </div>
        <div className="mt-6 flex gap-3">
          <Button onClick={onAdd} className="bg-teal-600 hover:bg-teal-700">Add to cart</Button>
          <Button variant="outline" className="border-slate-300" asChild>
            <Link to="/shop">Back to shop</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}

function CartPage() {
  usePageTitle("Cart");
  useFonts();
  const { items, remove, updateQty, clear, totals } = useCart();
  const { toast } = useToast();

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-semibold">Your cart</h1>
      {items.length === 0 ? (
        <p className="mt-6 text-slate-600">Your cart is empty.</p>
      ) : (
        <div className="mt-6 grid gap-8 md:grid-cols-[1fr_360px]">
          <div className="space-y-4">
            {items.map((i) => (
              <Card key={i.id}>
                <CardContent className="p-4 flex gap-4">
                  <img src={i.image} alt={i.name} className="h-20 w-20 rounded object-cover" />
                  <div className="flex-1">
                    <div className="font-medium">{i.name}</div>
                    <div className="text-sm text-slate-500">{money(i.price)}</div>
                    <div className="mt-2 flex items-center gap-2">
                      <label className="text-sm text-slate-600">Qty</label>
                      <Input type="number" min={1} max={99} value={i.qty} onChange={(e) => updateQty(i.id, Number(e.target.value))} className="w-20" />
                      <Button variant="outline" className="border-slate-300" onClick={() => remove(i.id)}>Remove</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div>
            <Card>
              <CardContent className="p-4 space-y-2">
                <div className="flex justify-between"><span>Subtotal</span><span className="font-semibold">{money(totals.subtotal)}</span></div>
                <div className="flex justify-between text-slate-500"><span>Shipping</span><span>Calculated at checkout</span></div>
              </CardContent>
              <CardFooter className="p-4">
                <Button className="w-full bg-teal-600 hover:bg-teal-700" onClick={() => toast({ title: "Demo only", description: "Checkout is not enabled in the demo." })}>Proceed to checkout</Button>
              </CardFooter>
            </Card>
            <Button variant="ghost" className="mt-3 w-full" onClick={clear}>Clear cart</Button>
          </div>
        </div>
      )}
    </main>
  );
}

function AboutPage() {
  usePageTitle("About");
  useFonts();
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-semibold">About us</h1>
      <p className="mt-4 text-slate-600 max-w-prose">
        Tech Sleek is a demonstration storefront built to showcase premium UI/UX, scalable architecture, and clean
        component-driven development. Designed mobile-first, it features a modern product grid, detail pages, and a demo
        cart — ready to be expanded with real APIs, auth, and payments.
      </p>
    </main>
  );
}

function ContactPage() {
  usePageTitle("Contact");
  useFonts();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const { toast } = useToast();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await postContact({ name, email, message: msg });
      toast({ title: "Message sent", description: "Thank you! We'll get back to you soon." });
      setName(""); setEmail(""); setMsg("");
    } catch (err) {
      toast({ title: "Failed to send", description: "Please check details and try again.", variant: "destructive" });
    }
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-semibold">Contact us</h1>
      <form onSubmit={submit} className="mt-6 grid gap-4 max-w-xl">
        <div>
          <label className="text-sm text-slate-600">Name</label>
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required />
        </div>
        <div>
          <label className="text-sm text-slate-600">Email</label>
          <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
        </div>
        <div>
          <label className="text-sm text-slate-600">Message</label>
          <textarea value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="How can we help?" className="w-full rounded-md border border-slate-300 p-2" rows={5} required />
        </div>
        <Button type="submit" className="bg-teal-600 hover:bg-teal-700 w-fit">Send message</Button>
      </form>
    </main>
  );
}

function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </div>
      <Footer />
      <Toaster />
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <CartProvider>
          <Layout />
        </CartProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;