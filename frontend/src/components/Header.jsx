import React, { useEffect, useState } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { ShoppingCart, Search, Menu, X } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { useCart } from "../context/CartContext";

const Brand = () =&gt; (
  &lt;Link to="/" className="flex items-center gap-2 font-semibold text-slate-900" aria-label="Tech Sleek Home"&gt;
    &lt;div className="h-8 w-8 rounded-lg bg-teal-600 text-white grid place-items-center font-bold"&gt;TS&lt;/div&gt;
    &lt;span className="tracking-tight text-lg"&gt;Tech Sleek&lt;/span&gt;
  &lt;/Link&gt;
);

export default function Header() {
  const { totals } = useCart();
  const [open, setOpen] = useState(false);
  const [term, setTerm] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() =&gt; {
    setOpen(false);
  }, [location.pathname]);

  const goSearch = (e) =&gt; {
    e.preventDefault();
    const q = term.trim();
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  };

  const linkCls = ({ isActive }) =&gt; `px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-100 ${
    isActive ? "text-teal-700" : "text-slate-700"
  }`;

  return (
    &lt;header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/80 backdrop-blur"&gt;
      &lt;div className="mx-auto max-w-6xl px-4"&gt;
        &lt;div className="flex h-16 items-center justify-between"&gt;
          &lt;div className="flex items-center gap-6"&gt;
            &lt;Brand /&gt;
            &lt;nav className="hidden md:flex"&gt;
              &lt;NavLink to="/" className={linkCls}&gt;Home&lt;/NavLink&gt;
              &lt;NavLink to="/shop" className={linkCls}&gt;Shop&lt;/NavLink&gt;
              &lt;NavLink to="/about" className={linkCls}&gt;About&lt;/NavLink&gt;
              &lt;NavLink to="/contact" className={linkCls}&gt;Contact&lt;/NavLink&gt;
            &lt;/nav&gt;
          &lt;/div&gt;

          &lt;form onSubmit={goSearch} className="hidden md:flex items-center gap-2 w-[420px]" role="search"&gt;
            &lt;div className="relative flex-1"&gt;
              &lt;Input
                value={term}
                onChange={(e) =&gt; setTerm(e.target.value)}
                placeholder="Search products"
                className="pl-9"
                aria-label="Search products"
              /&gt;
              &lt;Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" /&gt;
            &lt;/div&gt;
            &lt;Button type="submit" className="bg-teal-600 hover:bg-teal-700"&gt;Search&lt;/Button&gt;
          &lt;/form&gt;

          &lt;div className="flex items-center gap-2"&gt;
            &lt;Button variant="ghost" asChild className="relative" aria-label="Open cart"&gt;
              &lt;Link to="/cart"&gt;
                &lt;ShoppingCart /&gt;
                {totals.count &gt; 0 &amp;&amp; (
                  &lt;span className="absolute -right-1 -top-1 rounded-full bg-teal-600 text-white text-xs px-1.5"&gt;
                    {totals.count}
                  &lt;/span&gt;
                )}
              &lt;/Link&gt;
            &lt;/Button&gt;
            &lt;Button variant="ghost" className="md:hidden" onClick={() =&gt; setOpen((o) =&gt; !o)} aria-label="Toggle menu"&gt;
              {open ? &lt;X /&gt; : &lt;Menu /&gt;}
            &lt;/Button&gt;
          &lt;/div&gt;
        &lt;/div&gt;

        {open &amp;&amp; (
          &lt;div className="md:hidden pb-4"&gt;
            &lt;form onSubmit={goSearch} className="flex items-center gap-2"&gt;
              &lt;div className="relative flex-1"&gt;
                &lt;Input value={term} onChange={(e) =&gt; setTerm(e.target.value)} placeholder="Search products" className="pl-9" /&gt;
                &lt;Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" /&gt;
              &lt;/div&gt;
              &lt;Button type="submit" className="bg-teal-600 hover:bg-teal-700"&gt;Search&lt;/Button&gt;
            &lt;/form&gt;
            &lt;nav className="mt-3 grid gap-2"&gt;
              &lt;NavLink to="/" className={linkCls}&gt;Home&lt;/NavLink&gt;
              &lt;NavLink to="/shop" className={linkCls}&gt;Shop&lt;/NavLink&gt;
              &lt;NavLink to="/about" className={linkCls}&gt;About&lt;/NavLink&gt;
              &lt;NavLink to="/contact" className={linkCls}&gt;Contact&lt;/NavLink&gt;
            &lt;/nav&gt;
          &lt;/div&gt;
        )}
      &lt;/div&gt;
    &lt;/header&gt;
  );
}