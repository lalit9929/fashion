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
import { getCategories, getFeaturedProducts, getProductById, getProducts, HERO_IMAGE, money } from "./mock";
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
    l3.rel = "stylesheet"; l3.href = "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&amp;family=Sora:wght@400;500;600;700&amp;display=swap";
    document.head.appendChild(l1); document.head.appendChild(l2); document.head.appendChild(l3);
    document.documentElement.style.fontFamily = "Sora, ui-sans-serif, system-ui";
  }, []);
}

function Stars({ value }) {
  const full = Math.floor(value);
  const half = value - full >= 0.5;
  return (
    &lt;div className="flex items-center gap-1" aria-label={`Rating ${value} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        &lt;Star key={i} size={16} className={`${i &lt; full ? "fill-amber-400 text-amber-400" : half &amp;&amp; i === full ? "fill-amber-300 text-amber-300" : "text-slate-300"}`} />
      ))}
      &lt;span className="ml-1 text-xs text-slate-500">{value.toFixed(1)}&lt;/span>
    &lt;/div>
  );
}

function ProductCard({ p, onAdd }) {
  return (
    &lt;Card className="group overflow-hidden hover:shadow-md transition-shadow">
      &lt;CardHeader className="p-0">
        &lt;Link to={`/product/${p.id}`} className="block aspect-square overflow-hidden bg-slate-50">
          &lt;img src={p.images?.[0]} alt={p.name} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
        &lt;/Link>
      &lt;/CardHeader>
      &lt;CardContent className="p-4">
        &lt;div className="flex items-start justify-between gap-3">
          &lt;div>
            &lt;Link to={`/product/${p.id}`} className="font-medium text-slate-900 hover:text-teal-700">{p.name}&lt;/Link>
            &lt;div className="mt-1 text-sm text-slate-500">{p.category}&lt;/div>
          &lt;/div>
          &lt;div className="text-teal-700 font-semibold">{money(p.price)}&lt;/div>
        &lt;/div>
        &lt;div className="mt-2">&lt;Stars value={p.rating} />&lt;/div>
      &lt;/CardContent>
      &lt;CardFooter className="p-4 pt-0">
        &lt;Button onClick={() => onAdd(p)} className="w-full bg-teal-600 hover:bg-teal-700">
          &lt;ShoppingBag className="mr-2" size={18} /> Add to cart
        &lt;/Button>
      &lt;/CardFooter>
    &lt;/Card>
  );
}

function HomePage() {
  usePageTitle("Home");
  useFonts();
  const [featured, setFeatured] = useState([]);
  const { add } = useCart();
  const { toast } = useToast();

  useEffect(() => {
    getFeaturedProducts().then(setFeatured);
  }, []);

  useEffect(() => {
    // Non-blocking hello world check for backend reachability
    const helloWorldApi = async () => {
      try { const response = await axios.get(`${API}/`); console.log(response.data.message); } catch (e) { console.log("Backend not connected yet - mock mode"); }
    };
    helloWorldApi();
  }, []);

  const onAdd = (p) => {
    add(p, 1);
    toast({ title: "Added to cart", description: `${p.name} added.` });
  };

  return (
    &lt;main>
      &lt;section className="bg-gradient-to-b from-slate-50 to-white border-b border-slate-200">
        &lt;div className="mx-auto max-w-6xl px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
          &lt;div>
            &lt;h1 className="text-4xl/tight md:text-5xl/tight font-bold text-slate-900">
              Elevate everyday essentials with a tech-sleek touch
            &lt;/h1>
            &lt;p className="mt-4 text-slate-600 max-w-prose">
              A premium demo storefront built for speed, scalability, and style. Explore a curated selection across
              Electronics, Apparel, and Home &amp; Decor.
            &lt;/p>
            &lt;div className="mt-6 flex gap-3">
              &lt;Button asChild className="bg-teal-600 hover:bg-teal-700">
                &lt;Link to="/shop">Shop now&lt;/Link>
              &lt;/Button>
              &lt;Button asChild variant="outline" className="border-slate-300">
                &lt;Link to="/about">About us&lt;/Link>
              &lt;/Button>
            &lt;/div>
            &lt;div className="mt-8 flex gap-2">
              { ["Free returns", "Fast shipping", "Secure checkout"].map((t) => (
                &lt;Badge key={t} variant="secondary" className="bg-slate-100">{t}&lt;/Badge>
              ))}
            &lt;/div>
          &lt;/div>
          &lt;div className="relative">
            &lt;div className="aspect-[4/3] overflow-hidden rounded-xl bg-slate-100 ring-1 ring-slate-200">
              &lt;img src={HERO_IMAGE} alt="Minimal tech arrangement" className="h-full w-full object-cover" />
            &lt;/div>
          &lt;/div>
        &lt;/div>
      &lt;/section>

      &lt;section className="mx-auto max-w-6xl px-4 py-12">
        &lt;h2 className="text-2xl font-semibold">Featured products&lt;/h2>
        &lt;div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (&lt;ProductCard key={p.id} p={p} onAdd={onAdd} />))}
        &lt;/div>
      &lt;/section>
    &lt;/main>
  );
}

function ShopFilters({ category, setCategory, price, setPrice, q, setQ, categories }) {
  return (
    &lt;div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      &lt;div className="flex-1 grid sm:grid-cols-2 md:grid-cols-3 gap-3">
        &lt;div className="space-y-2">
          &lt;label className="text-sm text-slate-600">Search&lt;/label>
          &lt;Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products" />
        &lt;/div>
        &lt;div className="space-y-2">
          &lt;label className="text-sm text-slate-600">Category&lt;/label>
          &lt;Select value={category} onValueChange={setCategory}>
            &lt;SelectTrigger>
              &lt;SelectValue placeholder="Select category" />
            &lt;/SelectTrigger>
            &lt;SelectContent>
              {categories.map((c) => (
                &lt;SelectItem key={c} value={c}>{c}&lt;/SelectItem>
              ))}
            &lt;SelectContent/>
          &lt;/Select>
        &lt;/div>
        &lt;div className="space-y-2">
          &lt;label className="text-sm text-slate-600">Price range&lt;/label>
          &lt;div className="px-2">
            &lt;Slider value={price} onValueChange={setPrice} min={0} max={500} step={5} />
            &lt;div className="mt-1 text-xs text-slate-500">${price[0]} - ${price[1]}&lt;/div>
          &lt;/div>
        &lt;/div>
      &lt;/div>
    &lt;/div>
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

  useEffect(() => { getCategories().then(setCategories); }, []);

  useEffect(() => {
    setLoading(true);
    getProducts({ q, category, price }).then((res) => { setList(res); setLoading(false); });
    const nextParams = new URLSearchParams();
    if (q) nextParams.set("q", q);
    if (category &amp;&amp; category !== "All") nextParams.set("category", category);
    navigate({ pathname: "/shop", search: nextParams.toString() }, { replace: true });
  }, [q, category, price, navigate]);

  const onAdd = (p) => { add(p, 1); toast({ title: "Added to cart", description: `${p.name} added.` }); };

  return (
    &lt;main className="mx-auto max-w-6xl px-4 py-10">
      &lt;h1 className="text-3xl font-semibold">Shop&lt;/h1>
      &lt;div className="mt-6">
        &lt;ShopFilters category={category} setCategory={setCategory} price={price} setPrice={setPrice} q={q} setQ={setQ} categories={categories} />
      &lt;/div>
      &lt;div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          Array.from({ length: 6 }).map((_, i) => (
            &lt;Card key={i} className="h-80 animate-pulse bg-slate-50"/>
          ))
        ) : (
          list.map((p) => &lt;ProductCard key={p.id} p={p} onAdd={onAdd} />)
        )}
      &lt;/div>
      { !loading &amp;&amp; list.length === 0 &amp;&amp; (&lt;p className="mt-8 text-slate-500">No products found.&lt;/p>) }
    &lt;/main>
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

  useEffect(() => { getProductById(id).then(setP); }, [id]);

  if (!p) return &lt;main className="mx-auto max-w-6xl px-4 py-12">Loading...&lt;/main>;

  const onAdd = () => { add(p, 1); toast({ title: "Added to cart", description: `${p.name} added.` }); };

  return (
    &lt;main className="mx-auto max-w-6xl px-4 py-10 grid md:grid-cols-2 gap-10">
      &lt;div>
        &lt;div className="aspect-square overflow-hidden rounded-xl bg-slate-100 ring-1 ring-slate-200">
          &lt;img src={p.images?.[img]} alt={p.name} className="h-full w-full object-cover" />
        &lt;/div>
        &lt;div className="mt-3 flex gap-3">
          {p.images?.map((src, i) => (
            &lt;button key={i} onClick={() => setImg(i)} className={`h-16 w-16 overflow-hidden rounded border ${i === img ? "border-teal-600" : "border-slate-200"}`}>
              &lt;img src={src} alt={`${p.name} ${i+1}`} className="h-full w-full object-cover" />
            &lt;/button>
          ))}
        &lt;/div>
      &lt;/div>
      &lt;div>
        &lt;h1 className="text-3xl font-semibold">{p.name}&lt;/h1>
        &lt;div className="mt-2">&lt;Stars value={p.rating} />&lt;/div>
        &lt;div className="mt-4 text-2xl font-semibold text-teal-700">{money(p.price)}&lt;/div>
        &lt;p className="mt-4 text-slate-600">{p.description}&lt;/p>
        &lt;div className="mt-2 text-sm text-slate-500">In stock: {p.inventory}&lt;/div>
        &lt;div className="mt-4 flex gap-2">
          {p.tags?.map((t) => (&lt;Badge key={t} variant="secondary" className="bg-slate-100">{t}&lt;/Badge>))}
        &lt;/div>
        &lt;div className="mt-6 flex gap-3">
          &lt;Button onClick={onAdd} className="bg-teal-600 hover:bg-teal-700">Add to cart&lt;/Button>
          &lt;Button variant="outline" className="border-slate-300" asChild>
            &lt;Link to="/shop">Back to shop&lt;/Link>
          &lt;/Button>
        &lt;/div>
      &lt;/div>
    &lt;/main>
  );
}

function CartPage() {
  usePageTitle("Cart");
  useFonts();
  const { items, remove, updateQty, clear, totals } = useCart();
  const { toast } = useToast();

  return (
    &lt;main className="mx-auto max-w-6xl px-4 py-10">
      &lt;h1 className="text-3xl font-semibold">Your cart&lt;/h1>
      {items.length === 0 ? (
        &lt;p className="mt-6 text-slate-600">Your cart is empty.&lt;/p>
      ) : (
        &lt;div className="mt-6 grid gap-8 md:grid-cols-[1fr_360px]">
          &lt;div className="space-y-4">
            {items.map((i) => (
              &lt;Card key={i.id}>
                &lt;CardContent className="p-4 flex gap-4">
                  &lt;img src={i.image} alt={i.name} className="h-20 w-20 rounded object-cover" />
                  &lt;div className="flex-1">
                    &lt;div className="font-medium">{i.name}&lt;/div>
                    &lt;div className="text-sm text-slate-500">{money(i.price)}&lt;/div>
                    &lt;div className="mt-2 flex items-center gap-2">
                      &lt;label className="text-sm text-slate-600">Qty&lt;/label>
                      &lt;Input type="number" min={1} max={99} value={i.qty} onChange={(e) => updateQty(i.id, Number(e.target.value))} className="w-20" />
                      &lt;Button variant="outline" className="border-slate-300" onClick={() => remove(i.id)}>Remove&lt;/Button>
                    &lt;/div>
                  &lt;/div>
                &lt;/CardContent>
              &lt;/Card>
            ))}
          &lt;/div>

          &lt;div>
            &lt;Card>
              &lt;CardContent className="p-4 space-y-2">
                &lt;div className="flex justify-between">&lt;span>Subtotal&lt;/span>&lt;span className="font-semibold">{money(totals.subtotal)}&lt;/span>&lt;/div>
                &lt;div className="flex justify-between text-slate-500">&lt;span>Shipping&lt;/span>&lt;span>Calculated at checkout&lt;/span>&lt;/div>
              &lt;/CardContent>
              &lt;CardFooter className="p-4">
                &lt;Button className="w-full bg-teal-600 hover:bg-teal-700" onClick={() => toast({ title: "Demo only", description: "Checkout is not enabled in the demo." })}>Proceed to checkout&lt;/Button>
              &lt;/CardFooter>
            &lt;/Card>
            &lt;Button variant="ghost" className="mt-3 w-full" onClick={clear}>Clear cart&lt;/Button>
          &lt;/div>
        &lt;/div>
      )}
    &lt;/main>
  );
}

function AboutPage() {
  usePageTitle("About");
  useFonts();
  return (
    &lt;main className="mx-auto max-w-6xl px-4 py-10">
      &lt;h1 className="text-3xl font-semibold">About us&lt;/h1>
      &lt;p className="mt-4 text-slate-600 max-w-prose">
        Tech Sleek is a demonstration storefront built to showcase premium UI/UX, scalable architecture, and clean
        component-driven development. Designed mobile-first, it features a modern product grid, detail pages, and a demo
        cart — ready to be expanded with real APIs, auth, and payments.
      &lt;/p>
    &lt;/main>
  );
}

function ContactPage() {
  usePageTitle("Contact");
  useFonts();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const { toast } = useToast();

  const submit = (e) => {
    e.preventDefault();
    setName(""); setEmail(""); setMsg("");
    toast({ title: "Message sent (demo)", description: "Thank you! We'll get back to you soon." });
  };

  return (
    &lt;main className="mx-auto max-w-6xl px-4 py-10">
      &lt;h1 className="text-3xl font-semibold">Contact us&lt;/h1>
      &lt;form onSubmit={submit} className="mt-6 grid gap-4 max-w-xl">
        &lt;div>
          &lt;label className="text-sm text-slate-600">Name&lt;/label>
          &lt;Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required />
        &lt;/div>
        &lt;div>
          &lt;label className="text-sm text-slate-600">Email&lt;/label>
          &lt;Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
        &lt;/div>
        &lt;div>
          &lt;label className="text-sm text-slate-600">Message&lt;/label>
          &lt;textarea value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="How can we help?" className="w-full rounded-md border border-slate-300 p-2" rows={5} required />
        &lt;/div>
        &lt;Button type="submit" className="bg-teal-600 hover:bg-teal-700 w-fit">Send message&lt;/Button>
      &lt;/form>
    &lt;/main>
  );
}

function Layout() {
  return (
    &lt;div className="min-h-screen flex flex-col">
      &lt;Header />
      &lt;div className="flex-1">
        &lt;Routes>
          &lt;Route path="/" element={&lt;HomePage />} />
          &lt;Route path="/shop" element={&lt;ShopPage />} />
          &lt;Route path="/product/:id" element={&lt;ProductPage />} />
          &lt;Route path="/cart" element={&lt;CartPage />} />
          &lt;Route path="/about" element={&lt;AboutPage />} />
          &lt;Route path="/contact" element={&lt;ContactPage />} />
        &lt;/Routes>
      &lt;/div>
      &lt;Footer />
      &lt;Toaster />
    &lt;/div>
  );
}

function App() {
  return (
    &lt;div className="App">
      &lt;BrowserRouter>
        &lt;CartProvider>
          &lt;Layout />
        &lt;/CartProvider>
      &lt;BrowserRouter/>
    &lt;/div>
  );
}

export default App;