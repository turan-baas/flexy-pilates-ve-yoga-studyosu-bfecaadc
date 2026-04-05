"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function About() {
  const ref = useScrollReveal();

  return (
    <section id="about" className="py-28 lg:py-36 bg-bg">
      <div ref={ref} className="reveal max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-16 lg:gap-24 items-center">
          {/* Text */}
          <div className="lg:col-span-3">
            <p className="text-accent text-[0.8rem] uppercase tracking-[0.2em] font-medium mb-4">
              Hakkımızda
            </p>
            <h2 className="font-heading font-semibold text-text text-[2rem] md:text-[2.75rem] leading-[1.15] tracking-[-0.02em] mb-8">
              Hareketi Sanata,
              <br />
              Sağlığı Yaşam Biçimine Dönüştürüyoruz
            </h2>
            <div className="space-y-6 text-[1.125rem] leading-[1.8] text-text-muted">
              <p>
                Beşiktaş&apos;ın dinamik Esentepe semtinde, Yıldız Posta
                Caddesi üzerinde kapılarımızı açtığımız ilk günden bu yana
                tek bir misyonla yola çıktık: beden ve zihin uyumunu herkes
                için erişilebilir kılmak. Flexy Stüdyo olarak her yaştan ve
                seviyeden öğrencimize kişiye özel programlar sunuyoruz.
              </p>
              <p>
                Deneyimli eğitmenlerimiz, uluslararası sertifikalara sahip
                profesyonellerden oluşuyor. Her bir dersimiz, klasik pilates
                prensiplerini modern yaklaşımlarla harmanlayarak bedeninize
                en doğru şekilde hitap ediyor. Yoga derslerimizde ise iç
                huzuru keşfederken esnekliğinizi ve gücünüzü artırıyorsunuz.
              </p>
              <p>
                İstanbul&apos;un kalbinde, günün stresinden uzaklaşıp
                kendinize vakit ayırabileceğiniz huzurlu bir alan yarattık.
                Sıcak ve samimi atmosferimizle sizi de Flexy ailesine
                bekliyoruz.
              </p>
            </div>
          </div>

          {/* Studio photo */}
          <div className="lg:col-span-2 flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Main image */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?auto=format&fit=crop&w=800&q=80"
                  alt="Flexy Pilates stüdyosunda reformer dersi"
                  className="w-full h-[400px] lg:h-[480px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
              </div>

              {/* Floating rating card */}
              <div className="absolute -bottom-6 -left-4 lg:-left-8 z-10 bg-white rounded-2xl shadow-xl p-5 text-center">
                <p className="font-heading font-bold text-[2.5rem] leading-none text-text">
                  4.0
                </p>
                <div className="flex items-center justify-center gap-0.5 mt-2 mb-1">
                  {[1, 2, 3, 4].map((i) => (
                    <svg
                      key={i}
                      className="w-4 h-4 text-accent"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <svg
                    className="w-4 h-4 text-text-muted/30"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <p className="text-text-muted text-xs">Google Puan</p>
              </div>

              {/* Accent border decoration */}
              <div className="absolute -top-3 -right-3 w-full h-full border-2 border-accent/20 rounded-2xl -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
