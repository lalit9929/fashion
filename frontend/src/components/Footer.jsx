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
    &lt;footer className="border-t border-slate-200 bg-white">
      &lt;div className="mx-auto max-w-6xl px-4 py-12 grid gap-8 md:grid-cols-4">
        &lt;div>
          &lt;div className="flex items-center gap-2 font-semibold text-slate-900">
            &lt;div className="h-8 w-8 rounded-lg bg-teal-600 text-white grid place-items-center font-bold">TS&lt;/div>
            &lt;span className="tracking-tight text-lg">Tech Sleek&lt;/span>
          &lt;/div>
          &lt;p className="mt-3 text-sm text-slate-600 max-w-sm">A modern demo store showcasing a premium, scalable e-commerce experience.&lt;/p>
        &lt;/div>
        &lt;div>
          &lt;h4 className="font-semibold mb-3">Shop&lt;/h4>
          &lt;ul className="space-y-2 text-sm">
            &lt;li>&lt;Link className="hover:text-teal-700" to="/shop?category=Electronics">Electronics&lt;/Link>&lt;/li>
            &lt;li>&lt;Link className="hover:text-teal-700" to="/shop?category=Apparel">Apparel&lt;/Link>&lt;/li>
            &lt;li>&lt;Link className="hover:text-teal-700" to="/shop?category=Home%20%26%20Decor">Home &amp; Decor&lt;/Link>&lt;/li>
          &lt;/ul>
        &lt;/div>
        &lt;div>
          &lt;h4 className="font-semibold mb-3">Company&lt;/h4>
          &lt;ul className="space-y-2 text-sm">
            &lt;li>&lt;Link className="hover:text-teal-700" to="/about">About&lt;/Link>&lt;/li>
            &lt;li>&lt;Link className="hover:text-teal-700" to="/contact">Contact&lt;/Link>&lt;/li>
            &lt;li>&lt;a className="hover:text-teal-700" href="#" onClick={(e) => e.preventDefault()}>Privacy&lt;/a>&lt;/li>
          &lt;/ul>
        &lt;/div>
        &lt;div>
          &lt;h4 className="font-semibold mb-3">Stay in the loop&lt;/h4>
          &lt;form onSubmit={subscribe} className="flex gap-2">
            &lt;Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" />
            &lt;Button type="submit" className="bg-teal-600 hover:bg-teal-700">Subscribe&lt;/Button>
          &lt;/form>
        &lt;/div>
      &lt;/div>
      &lt;div className="border-t border-slate-200 py-4 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Tech Sleek. Demo store.
      &lt;/div>
    &lt;/footer>
  );
}