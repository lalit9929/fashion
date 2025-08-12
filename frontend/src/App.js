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
  useEffect(() =&gt; {
    document.title = title ? `${title} • Tech Sleek` : "Tech Sleek";
  }, [location.pathname, title]);
}

function useFonts() {
  useEffect(() =&gt; {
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
  const half = value - full &gt;= 0.5;
  return (
    &lt;div className="flex items-center gap-1" aria-label={`Rating ${value} out of 5`}&gt;
      {Array.from({ length: 5 }).map((_, i) =&gt; (
        &lt;Star key={i} size={16} className={`${i &lt; full ? "fill-amber-400 text-amber-400" : half &amp;&amp; i === full ? "fill-amber-300 text-amber-300" : "text-slate-300"}`} /&gt;
      ))}
      &lt;span className="ml-1 text-xs text-slate-500"&gt;{value.toFixed(1)}&lt;/span&gt;
    &lt;/div&gt;
  );
}

function ProductCard({ p, onAdd }) {
  return (
    &lt;Card className="group overflow-hidden hover:shadow-md transition-shadow"&gt;
      &lt;CardHeader className="p-0"&gt;
        &lt;Link to={`/product/${p.id}`} className="block aspect-square overflow-hidden bg-slate-50"&gt;
          &lt;img src={p.images?.[0]} alt={p.name} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" /&gt;
        &lt;/Link&gt;
      &lt;/CardHeader&gt;
      &lt;CardContent className="p-4"&gt;
        &lt;div className="flex items-start justify-between gap-3"&gt;
          &lt;div&gt;
            &lt;Link to={`/product/${p.id}`} className="font-medium text-slate-900 hover:text-teal-700"&gt;{p.name}&lt;/Link&gt;
            &lt;div className="mt-1 text-sm text-slate-500"&gt;{p.category}&lt;/div&gt;
          &lt;/div&gt;
          &lt;div className="text-teal-700 font-semibold"&gt;{money(p.price)}&lt;/div&gt;
        &lt;/div&gt;
        &lt;div className="mt-2"&gt;&lt;Stars value={p.rating} /&gt;&lt;/div&gt;
      &lt;/CardContent&gt;
      &lt;CardFooter className="p-4 pt-0"&gt;
        &lt;Button onClick={() =&gt; onAdd(p)} className="w-full bg-teal-600 hover:bg-teal-700"&gt;
          &lt;ShoppingBag className="mr-2" size={18} /&gt; Add to cart
        &lt;/Button&gt;
      &lt;/CardFooter&gt;
    &lt;/Card&gt;
  );
}

function HomePage() {
  usePageTitle("Home");
  useFonts();
  const [featured, setFeatured] = useState([]);
  const { add } = useCart();
  const { toast } = useToast();

  useEffect(() =&gt; {
    getFeaturedProducts().then(setFeatured);
  }, []);

  useEffect(() =&gt; {
    // Non-blocking hello world check for backend reachability
    const helloWorldApi = async () =&gt; {
      try { const response = await axios.get(`${API}/`); console.log(response.data.message); } catch (e) { console.log("Backend not connected yet - mock mode"); }
    };
    helloWorldApi();
  }, []);

  const onAdd = (p) =&gt; {
    add(p, 1);
    toast({ title: "Added to cart", description: `${p.name} added.` });
  };

  return (
    &lt;main&gt;
      &lt;section className="bg-gradient-to-b from-slate-50 to-white border-b border-slate-200"&gt;
        &lt;div className="mx-auto max-w-6xl px-4 py-16 grid md:grid-cols-2 gap-10 items-center"&gt;
          &lt;div&gt;
            &lt;h1 className="text-4xl/tight md:text-5xl/tight font-bold text-slate-900"&gt;
              Elevate everyday essentials with a tech-sleek touch
            &lt;/h1&gt;
            &lt;p className="mt-4 text-slate-600 max-w-prose"&gt;
              A premium demo storefront built for speed, scalability, and style. Explore a curated selection across
              Electronics, Apparel, and Home &amp; Decor.
            &lt;/p&gt;
            &lt;div className="mt-6 flex gap-3"&gt;
              &lt;Button asChild className="bg-teal-600 hover:bg-teal-700"&gt;
                &lt;Link to="/shop"&gt;Shop now&lt;/Link&gt;
              &lt;/Button&gt;
              &lt;Button asChild variant="outline" className="border-slate-300"&gt;
                &lt;Link to="/about"&gt;About us&lt;/Link&gt;
              &lt;/Button&gt;
            &lt;/div&gt;
            &lt;div className="mt-8 flex gap-2"&gt;
              { ["Free returns", "Fast shipping", "Secure checkout"].map((t) =&gt; (
                &lt;Badge key={t} variant="secondary" className="bg-slate-100"&gt;{t}&lt;/Badge&gt;
              ))}
            &lt;/div&gt;
          &lt;/div&gt;
          &lt;div className="relative"&gt;
            &lt;div className="aspect-[4/3] overflow-hidden rounded-xl bg-slate-100 ring-1 ring-slate-200"&gt;
              &lt;img src={HERO_IMAGE} alt="Minimal tech arrangement" className="h-full w-full object-cover" /&gt;
            &lt;/div&gt;
          &lt;/div&gt;
        &lt;/div&gt;
      &lt;/section&gt;

      &lt;section className="mx-auto max-w-6xl px-4 py-12"&gt;
        &lt;h2 className="text-2xl font-semibold"&gt;Featured products&lt;/h2&gt;
        &lt;div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"&gt;
          {featured.map((p) =&gt; (&lt;ProductCard key={p.id} p={p} onAdd={onAdd} /&gt;))}
        &lt;/div&gt;
      &lt;/section&gt;
    &lt;/main&gt;
  );
}

function ShopFilters({ category, setCategory, price, setPrice, q, setQ, categories }) {
  return (
    &lt;div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"&gt;
      &lt;div className="flex-1 grid sm:grid-cols-2 md:grid-cols-3 gap-3"&gt;
        &lt;div className="space-y-2"&gt;
          &lt;label className="text-sm text-slate-600"&gt;Search&lt;/label&gt;
          &lt;Input value={q} onChange={(e) =&gt; setQ(e.target.value)} placeholder="Search products" /&gt;
        &lt;/div&gt;
        &lt;div className="space-y-2"&gt;
          &lt;label className="text-sm text-slate-600"&gt;Category&lt;/label&gt;
          &lt;Select value={category} onValueChange={setCategory}&gt;
            &lt;SelectTrigger&gt;
              &lt;SelectValue placeholder="Select category" /&gt;
            &lt;/SelectTrigger&gt;
            &lt;SelectContent&gt;
              {categories.map((c) =&gt; (
                &lt;SelectItem key={c} value={c}&gt;{c}&lt;/SelectItem&gt;
              ))}
            &lt;SelectContent/&gt;
          &lt;/Select&gt;
        &lt;/div&gt;
        &lt;div className="space-y-2"&gt;
          &lt;label className="text-sm text-slate-600"&gt;Price range&lt;/label&gt;
          &lt;div className="px-2"&gt;
            &lt;Slider value={price} onValueChange={setPrice} min={0} max={500} step={5} /&gt;
            &lt;div className="mt-1 text-xs text-slate-500"&gt;${price[0]} - ${price[1]}&lt;/div&gt;
          &lt;/div&gt;
        &lt;/div&gt;
      &lt;/div&gt;
    &lt;/div&gt;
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

  useEffect(() =&gt; { getCategories().then(setCategories); }, []);

  useEffect(() =&gt; {
    setLoading(true);
    getProducts({ q, category, price }).then((res) =&gt; { setList(res); setLoading(false); });
    const nextParams = new URLSearchParams();
    if (q) nextParams.set("q", q);
    if (category &amp;&amp; category !== "All") nextParams.set("category", category);
    navigate({ pathname: "/shop", search: nextParams.toString() }, { replace: true });
  }, [q, category, price, navigate]);

  const onAdd = (p) =&gt; { add(p, 1); toast({ title: "Added to cart", description: `${p.name} added.` }); };

  return (
    &lt;main className="mx-auto max-w-6xl px-4 py-10"&gt;
      &lt;h1 className="text-3xl font-semibold"&gt;Shop&lt;/h1&gt;
      &lt;div className="mt-6"&gt;
        &lt;ShopFilters category={category} setCategory={setCategory} price={price} setPrice={setPrice} q={q} setQ={setQ} categories={categories} /&gt;
      &lt;/div&gt;
      &lt;div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"&gt;
        {loading ? (
          Array.from({ length: 6 }).map((_, i) =&gt; (
            &lt;Card key={i} className="h-80 animate-pulse bg-slate-50"/&gt;
          ))
        ) : (
          list.map((p) =&gt; &lt;ProductCard key={p.id} p={p} onAdd={onAdd} /&gt;)
        )}
      &lt;/div&gt;
      { !loading &amp;&amp; list.length === 0 &amp;&amp; (&lt;p className="mt-8 text-slate-500"&gt;No products found.&lt;/p&gt;) }
    &lt;/main&gt;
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

  useEffect(() =&gt; { getProductById(id).then(setP); }, [id]);

  if (!p) return &lt;main className="mx-auto max-w-6xl px-4 py-12"&gt;Loading...&lt;/main&gt;;

  const onAdd = () =&gt; { add(p, 1); toast({ title: "Added to cart", description: `${p.name} added.` }); };

  return (
    &lt;main className="mx-auto max-w-6xl px-4 py-10 grid md:grid-cols-2 gap-10"&gt;
      &lt;div&gt;
        &lt;div className="aspect-square overflow-hidden rounded-xl bg-slate-100 ring-1 ring-slate-200"&gt;
          &lt;img src={p.images?.[img]} alt={p.name} className="h-full w-full object-cover" /&gt;
        &lt;/div&gt;
        &lt;div className="mt-3 flex gap-3"&gt;
          {p.images?.map((src, i) =&gt; (
            &lt;button key={i} onClick={() =&gt; setImg(i)} className={`h-16 w-16 overflow-hidden rounded border ${i === img ? "border-teal-600" : "border-slate-200"}`}&gt;
              &lt;img src={src} alt={`${p.name} ${i+1}`} className="h-full w-full object-cover" /&gt;
            &lt;/button&gt;
          ))}
        &lt;/div&gt;
      &lt;/div&gt;
      &lt;div&gt;
        &lt;h1 className="text-3xl font-semibold"&gt;{p.name}&lt;/h1&gt;
        &lt;div className="mt-2"&gt;&lt;Stars value={p.rating} /&gt;&lt;/div&gt;
        &lt;div className="mt-4 text-2xl font-semibold text-teal-700"&gt;{money(p.price)}&lt;/div&gt;
        &lt;p className="mt-4 text-slate-600"&gt;{p.description}&lt;/p&gt;
        &lt;div className="mt-2 text-sm text-slate-500"&gt;In stock: {p.inventory}&lt;/div&gt;
        &lt;div className="mt-4 flex gap-2"&gt;
          {p.tags?.map((t) =&gt; (&lt;Badge key={t} variant="secondary" className="bg-slate-100"&gt;{t}&lt;/Badge&gt;))}
        &lt;/div&gt;
        &lt;div className="mt-6 flex gap-3"&gt;
          &lt;Button onClick={onAdd} className="bg-teal-600 hover:bg-teal-700"&gt;Add to cart&lt;/Button&gt;
          &lt;Button variant="outline" className="border-slate-300" asChild&gt;
            &lt;Link to="/shop"&gt;Back to shop&lt;/Link&gt;
          &lt;/Button&gt;
        &lt;/div&gt;
      &lt;/div&gt;
    &lt;/main&gt;
  );
}

function CartPage() {
  usePageTitle("Cart");
  useFonts();
  const { items, remove, updateQty, clear, totals } = useCart();
  const { toast } = useToast();

  return (
    &lt;main className="mx-auto max-w-6xl px-4 py-10"&gt;
      &lt;h1 className="text-3xl font-semibold"&gt;Your cart&lt;/h1&gt;
      {items.length === 0 ? (
        &lt;p className="mt-6 text-slate-600"&gt;Your cart is empty.&lt;/p&gt;
      ) : (
        &lt;div className="mt-6 grid gap-8 md:grid-cols-[1fr_360px]"&gt;
          &lt;div className="space-y-4"&gt;
            {items.map((i) =&gt; (
              &lt;Card key={i.id}&gt;
                &lt;CardContent className="p-4 flex gap-4"&gt;
                  &lt;img src={i.image} alt={i.name} className="h-20 w-20 rounded object-cover" /&gt;
                  &lt;div className="flex-1"&gt;
                    &lt;div className="font-medium"&gt;{i.name}&lt;/div&gt;
                    &lt;div className="text-sm text-slate-500"&gt;{money(i.price)}&lt;/div&gt;
                    &lt;div className="mt-2 flex items-center gap-2"&gt;
                      &lt;label className="text-sm text-slate-600"&gt;Qty&lt;/label&gt;
                      &lt;Input type="number" min={1} max={99} value={i.qty} onChange={(e) =&gt; updateQty(i.id, Number(e.target.value))} className="w-20" /&gt;
                      &lt;Button variant="outline" className="border-slate-300" onClick={() =&gt; remove(i.id)}&gt;Remove&lt;/Button&gt;
                    &lt;/div&gt;
                  &lt;/div&gt;
                &lt;/CardContent&gt;
              &lt;/Card&gt;
            ))}
          &lt;/div&gt;

          &lt;div&gt;
            &lt;Card&gt;
              &lt;CardContent className="p-4 space-y-2"&gt;
                &lt;div className="flex justify-between"&gt;&lt;span&gt;Subtotal&lt;/span&gt;&lt;span className="font-semibold"&gt;{money(totals.subtotal)}&lt;/span&gt;&lt;/div&gt;
                &lt;div className="flex justify-between text-slate-500"&gt;&lt;span&gt;Shipping&lt;/span&gt;&lt;span&gt;Calculated at checkout&lt;/span&gt;&lt;/div&gt;
              &lt;/CardContent&gt;
              &lt;CardFooter className="p-4"&gt;
                &lt;Button className="w-full bg-teal-600 hover:bg-teal-700" onClick={() =&gt; toast({ title: "Demo only", description: "Checkout is not enabled in the demo." })}&gt;Proceed to checkout&lt;/Button&gt;
              &lt;/CardFooter&gt;
            &lt;/Card&gt;
            &lt;Button variant="ghost" className="mt-3 w-full" onClick={clear}&gt;Clear cart&lt;/Button&gt;
          &lt;/div&gt;
        &lt;/div&gt;
      )}
    &lt;/main&gt;
  );
}

function AboutPage() {
  usePageTitle("About");
  useFonts();
  return (
    &lt;main className="mx-auto max-w-6xl px-4 py-10"&gt;
      &lt;h1 className="text-3xl font-semibold"&gt;About us&lt;/h1&gt;
      &lt;p className="mt-4 text-slate-600 max-w-prose"&gt;
        Tech Sleek is a demonstration storefront built to showcase premium UI/UX, scalable architecture, and clean
        component-driven development. Designed mobile-first, it features a modern product grid, detail pages, and a demo
        cart — ready to be expanded with real APIs, auth, and payments.
      &lt;/p&gt;
    &lt;/main&gt;
  );
}

function ContactPage() {
  usePageTitle("Contact");
  useFonts();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const { toast } = useToast();

  const submit = (e) =&gt; {
    e.preventDefault();
    setName(""); setEmail(""); setMsg("");
    toast({ title: "Message sent (demo)", description: "Thank you! We'll get back to you soon." });
  };

  return (
    &lt;main className="mx-auto max-w-6xl px-4 py-10"&gt;
      &lt;h1 className="text-3xl font-semibold"&gt;Contact us&lt;/h1&gt;
      &lt;form onSubmit={submit} className="mt-6 grid gap-4 max-w-xl"&gt;
        &lt;div&gt;
          &lt;label className="text-sm text-slate-600"&gt;Name&lt;/label&gt;
          &lt;Input value={name} onChange={(e) =&gt; setName(e.target.value)} placeholder="Your name" required /&gt;
        &lt;/div&gt;
        &lt;div&gt;
          &lt;label className="text-sm text-slate-600"&gt;Email&lt;/label&gt;
          &lt;Input type="email" value={email} onChange={(e) =&gt; setEmail(e.target.value)} placeholder="you@example.com" required /&gt;
        &lt;/div&gt;
        &lt;div&gt;
          &lt;label className="text-sm text-slate-600"&gt;Message&lt;/label&gt;
          &lt;textarea value={msg} onChange={(e) =&gt; setMsg(e.target.value)} placeholder="How can we help?" className="w-full rounded-md border border-slate-300 p-2" rows={5} required /&gt;
        &lt;/div&gt;
        &lt;Button type="submit" className="bg-teal-600 hover:bg-teal-700 w-fit"&gt;Send message&lt;/Button&gt;
      &lt;/form&gt;
    &lt;/main&gt;
  );
}

function Layout() {
  return (
    &lt;div className="min-h-screen flex flex-col"&gt;
      &lt;Header /&gt;
      &lt;div className="flex-1"&gt;
        &lt;Routes&gt;
          &lt;Route path="/" element={&lt;HomePage /&gt;} /&gt;
          &lt;Route path="/shop" element={&lt;ShopPage /&gt;} /&gt;
          &lt;Route path="/product/:id" element={&lt;ProductPage /&gt;} /&gt;
          &lt;Route path="/cart" element={&lt;CartPage /&gt;} /&gt;
          &lt;Route path="/about" element={&lt;AboutPage /&gt;} /&gt;
          &lt;Route path="/contact" element={&lt;ContactPage /&gt;} /&gt;
        &lt;/Routes&gt;
      &lt;/div&gt;
      &lt;Footer /&gt;
      &lt;Toaster /&gt;
    &lt;/div&gt;
  );
}

function App() {
  return (
    &lt;div className="App"&gt;
      &lt;BrowserRouter&gt;
        &lt;CartProvider&gt;
          &lt;Layout /&gt;
        &lt;/CartProvider&gt;
      &lt;BrowserRouter/&gt;
    &lt;/div&gt;
  );
}

export default App;