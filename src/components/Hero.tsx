"use client";

import { useEffect, useState } from "react";

export default function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1920&q=80"
          alt="Pilates studio session"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/75" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-transparent to-primary/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_20%_80%,rgba(232,168,56,0.15),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_80%_20%,rgba(232,168,56,0.1),transparent)]" />
      </div>

      {/* Geometric shapes */}
      <div className="absolute top-[15%] left-[10%] w-72 h-72 border border-accent/20 rounded-full animate-float-slow" />
      <div className="absolute bottom-[20%] right-[8%] w-96 h-96 border border-white/5 rounded-full animate-float" />
      <div className="absolute top-[40%] right-[25%] w-20 h-20 bg-accent/10 rounded-full animate-float-slow" />
      <div className="absolute bottom-[30%] left-[20%] w-32 h-32 border border-accent/10 rotate-45 animate-float" />
      <div className="absolute top-[20%] right-[15%] w-2 h-2 bg-accent/40 rounded-full" />
      <div className="absolute bottom-[40%] left-[40%] w-1.5 h-1.5 bg-white/20 rounded-full" />
      <div className="absolute top-[60%] left-[8%] w-1 h-1 bg-accent/30 rounded-full" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <div
          className={`transition-all duration-1000 delay-200 ${
            visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-accent text-[0.8rem] uppercase tracking-[0.2em] font-medium mb-6">
            Beşiktaş, İstanbul
          </p>
        </div>

        <h1
          className={`font-heading font-bold text-white leading-[1.05] tracking-[-0.04em] text-[2.75rem] md:text-[4rem] lg:text-[5rem] transition-all duration-1000 delay-400 ${
            visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          Flexy Pilates
          <br />
          <span className="text-accent">&</span> Yoga Stüdyosu
        </h1>

        <p
          className={`mt-8 text-white/60 text-lg md:text-xl font-body max-w-xl mx-auto leading-relaxed transition-all duration-1000 delay-600 ${
            visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          Bedeninizle uyum içinde, zihninizle barışık bir yaşam için
          profesyonel pilates ve yoga dersleri
        </p>

        <div
          className={`mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-[800ms] ${
            visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <a
            href="#services"
            className="inline-block bg-accent text-white text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full hover:scale-[1.03] hover:shadow-2xl hover:brightness-110 transition-all duration-300"
          >
            Keşfet
          </a>
          <a
            href="#contact"
            className="inline-block border border-white/20 text-white/80 text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full hover:border-white/40 hover:text-white hover:scale-[1.03] transition-all duration-300"
          >
            Bize Ulaşın
          </a>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg to-transparent" />
    </section>
  );
}
