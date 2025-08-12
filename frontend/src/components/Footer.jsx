import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

export default function Footer() {
  const [email, setEmail] = useState("");
  const subscribe = (e) => {
    e.preventDefault();
    setEmail("");
    alert("Subscribed (demo)");
  };

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 grid gap-8 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-semibold text-slate-900">
            <div className="h-8 w-8 rounded-lg bg-teal-600 text-white grid place-items-center font-bold">TS</div>
            <span className="tracking-tight text-lg">Tech Sleek</span>
          </div>
          <p className="mt-3 text-sm text-slate-600 max-w-sm">A modern demo store showcasing a premium, scalable e-commerce experience.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Shop</h4>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-teal-700" to="/shop?category=Electronics">Electronics</Link></li>
            <li><Link className="hover:text-teal-700" to="/shop?category=Apparel">Apparel</Link></li>
            <li><Link className="hover:text-teal-700" to="/shop?category=Home%20%26%20Decor">Home &amp; Decor</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Company</h4>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-teal-700" to="/about">About</Link></li>
            <li><Link className="hover:text-teal-700" to="/contact">Contact</Link></li>
            <li><a className="hover:text-teal-700" href="#" onClick={(e) => e.preventDefault()}>Privacy</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Stay in the loop</h4>
          <form onSubmit={subscribe} className="flex gap-2">
            <Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" />
            <Button type="submit" className="bg-teal-600 hover:bg-teal-700">Subscribe</Button>
          </form>
        </div>
      </div>
      <div className="border-t border-slate-200 py-4 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Tech Sleek. Demo store.
      </div>
    </footer>
  );
}