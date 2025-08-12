import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

export default function Footer() {
  const [email, setEmail] = useState("");
  const subscribe = (e) =&gt; {
    e.preventDefault();
    setEmail("");
    alert("Subscribed (demo)");
  };

  return (
    &lt;footer className="border-t border-slate-200 bg-white"&gt;
      &lt;div className="mx-auto max-w-6xl px-4 py-12 grid gap-8 md:grid-cols-4"&gt;
        &lt;div&gt;
          &lt;div className="flex items-center gap-2 font-semibold text-slate-900"&gt;
            &lt;div className="h-8 w-8 rounded-lg bg-teal-600 text-white grid place-items-center font-bold"&gt;TS&lt;/div&gt;
            &lt;span className="tracking-tight text-lg"&gt;Tech Sleek&lt;/span&gt;
          &lt;/div&gt;
          &lt;p className="mt-3 text-sm text-slate-600 max-w-sm"&gt;A modern demo store showcasing a premium, scalable e-commerce experience.&lt;/p&gt;
        &lt;/div&gt;
        &lt;div&gt;
          &lt;h4 className="font-semibold mb-3"&gt;Shop&lt;/h4&gt;
          &lt;ul className="space-y-2 text-sm"&gt;
            &lt;li&gt;&lt;Link className="hover:text-teal-700" to="/shop?category=Electronics"&gt;Electronics&lt;/Link&gt;&lt;/li&gt;
            &lt;li&gt;&lt;Link className="hover:text-teal-700" to="/shop?category=Apparel"&gt;Apparel&lt;/Link&gt;&lt;/li&gt;
            &lt;li&gt;&lt;Link className="hover:text-teal-700" to="/shop?category=Home%20%26%20Decor"&gt;Home &amp; Decor&lt;/Link&gt;&lt;/li&gt;
          &lt;/ul&gt;
        &lt;/div&gt;
        &lt;div&gt;
          &lt;h4 className="font-semibold mb-3"&gt;Company&lt;/h4&gt;
          &lt;ul className="space-y-2 text-sm"&gt;
            &lt;li&gt;&lt;Link className="hover:text-teal-700" to="/about"&gt;About&lt;/Link&gt;&lt;/li&gt;
            &lt;li&gt;&lt;Link className="hover:text-teal-700" to="/contact"&gt;Contact&lt;/Link&gt;&lt;/li&gt;
            &lt;li&gt;&lt;a className="hover:text-teal-700" href="#" onClick={(e) =&gt; e.preventDefault()}&gt;Privacy&lt;/a&gt;&lt;/li&gt;
          &lt;/ul&gt;
        &lt;/div&gt;
        &lt;div&gt;
          &lt;h4 className="font-semibold mb-3"&gt;Stay in the loop&lt;/h4&gt;
          &lt;form onSubmit={subscribe} className="flex gap-2"&gt;
            &lt;Input type="email" required value={email} onChange={(e) =&gt; setEmail(e.target.value)} placeholder="Email address" /&gt;
            &lt;Button type="submit" className="bg-teal-600 hover:bg-teal-700"&gt;Subscribe&lt;/Button&gt;
          &lt;/form&gt;
        &lt;/div&gt;
      &lt;/div&gt;
      &lt;div className="border-t border-slate-200 py-4 text-center text-sm text-slate-500"&gt;
        © {new Date().getFullYear()} Tech Sleek. Demo store.
      &lt;/div&gt;
    &lt;/footer&gt;
  );
}