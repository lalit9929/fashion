import React, { useEffect, useState } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { ShoppingCart, Search, Menu, X } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { useCart } from "../context/CartContext";

const Brand = () => (
  <Link to="/" className="flex items-center gap-2 font-semibold text-slate-900" aria-label="Tech Sleek Home">
    <div className="h-8 w-8 rounded-lg bg-teal-600 text-white grid place-items-center font-bold">TS</div>
    <span className="tracking-tight text-lg">Tech Sleek</span>
  </Link>
);

export default function Header() {
  const { totals } = useCart();
  const [open, setOpen] = useState(false);
  const [term, setTerm] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const goSearch = (e) => {
    e.preventDefault();
    const q = term.trim();
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  };

  const linkCls = ({ isActive }) => `px-3 py-2 rounded-md text-sm font-medium hover:bg-slate-100 ${
    isActive ? "text-teal-700" : "text-slate-700"
  }`;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-6">
            <Brand />
            <nav className="hidden md:flex">
              <NavLink to="/" className={linkCls}>Home</NavLink>
              <NavLink to="/shop" className={linkCls}>Shop</NavLink>
              <NavLink to="/about" className={linkCls}>About</NavLink>
              <NavLink to="/contact" className={linkCls}>Contact</NavLink>
            </nav>
          </div>

          <form onSubmit={goSearch} className="hidden md:flex items-center gap-2 w-[420px]" role="search">
            <div className="relative flex-1">
              <Input
                value={term}
                onChange={(e) => setTerm(e.target.value)}
                placeholder="Search products"
                className="pl-9"
                aria-label="Search products"
              />
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            </div>
            <Button type="submit" className="bg-teal-600 hover:bg-teal-700">Search</Button>
          </form>

          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild className="relative" aria-label="Open cart">
              <Link to="/cart">
                <ShoppingCart />
                {totals.count > 0 &amp;&amp; (
                  <span className="absolute -right-1 -top-1 rounded-full bg-teal-600 text-white text-xs px-1.5">
                    {totals.count}
                  </span>
                )}
              </Link>
            </Button>
            <Button variant="ghost" className="md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        {open &amp;&amp; (
          <div className="md:hidden pb-4">
            <form onSubmit={goSearch} className="flex items-center gap-2">
              <div className="relative flex-1">
                <Input value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Search products" className="pl-9" />
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              </div>
              <Button type="submit" className="bg-teal-600 hover:bg-teal-700">Search</Button>
            </form>
            <nav className="mt-3 grid gap-2">
              <NavLink to="/" className={linkCls}>Home</NavLink>
              <NavLink to="/shop" className={linkCls}>Shop</NavLink>
              <NavLink to="/about" className={linkCls}>About</NavLink>
              <NavLink to="/contact" className={linkCls}>Contact</NavLink>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}