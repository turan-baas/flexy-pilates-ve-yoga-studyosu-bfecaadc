"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Contact() {
  const ref = useScrollReveal();

  return (
    <section id="contact" className="py-28 lg:py-36 bg-bg">
      <div ref={ref} className="reveal max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <p className="text-accent text-[0.8rem] uppercase tracking-[0.2em] font-medium mb-4">
            İletişim
          </p>
          <h2 className="font-heading font-semibold text-text text-[2rem] md:text-[2.75rem] leading-[1.15] tracking-[-0.02em]">
            Bizimle İletişime Geçin
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: contact info + form */}
          <div>
            {/* Contact info cards */}
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {/* Phone */}
              <div className="flex items-start gap-4 bg-white rounded-xl p-5 border border-neutral-100 shadow-sm">
                <div className="w-11 h-11 bg-accent/10 rounded-xl flex items-center justify-center text-accent shrink-0">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-text-muted mb-1">Telefon</p>
                  <a
                    href="tel:+905301181453"
                    className="text-text font-medium text-sm hover:text-accent transition-colors"
                  >
                    +90 530 118 14 53
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4 bg-white rounded-xl p-5 border border-neutral-100 shadow-sm">
                <div className="w-11 h-11 bg-accent/10 rounded-xl flex items-center justify-center text-accent shrink-0">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-text-muted mb-1">Adres</p>
                  <p className="text-text font-medium text-sm leading-relaxed">
                    Esentepe, Muzaffer Göksenin Sk. No:33, 34394 Beşiktaş/İstanbul
                  </p>
                </div>
              </div>
            </div>

            {/* Contact form */}
            <div className="bg-white rounded-2xl border border-neutral-100 shadow-sm p-8">
              <h3 className="font-heading font-semibold text-text text-lg mb-6">
                Bize Mesaj Gönderin
              </h3>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="space-y-5"
              >
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-text mb-2">
                    Adınız Soyadınız
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Adınızı giriniz"
                    className="w-full px-5 py-3.5 bg-surface border border-neutral-200 rounded-xl text-text placeholder:text-text-muted/50 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-text mb-2">
                    E-posta Adresiniz
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="ornek@email.com"
                    className="w-full px-5 py-3.5 bg-surface border border-neutral-200 rounded-xl text-text placeholder:text-text-muted/50 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-text mb-2">
                    Mesajınız
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Mesajınızı buraya yazın..."
                    className="w-full px-5 py-3.5 bg-surface border border-neutral-200 rounded-xl text-text placeholder:text-text-muted/50 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all resize-none text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-accent text-white text-sm uppercase tracking-[0.15em] font-medium py-4 rounded-full hover:scale-[1.02] hover:shadow-xl hover:brightness-110 transition-all duration-300"
                >
                  Mesaj Gönder
                </button>
              </form>
            </div>
          </div>

          {/* Right: Google Maps embed */}
          <div className="flex flex-col gap-4">
            <div className="relative rounded-2xl overflow-hidden shadow-lg border border-neutral-200 flex-1 min-h-[400px] lg:min-h-0">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3008.5!2d29.0135!3d41.0665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDA0JzAwLjAiTiAyOcKwMDAnNDguNiJF!5e0!3m2!1str!2str!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "400px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Flexy Pilates ve Yoga Stüdyosu konum"
                className="w-full h-full"
              />
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Flexy+Pilates+ve+Yoga+Stüdyosu+Beşiktaş+İstanbul"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-primary text-white text-sm font-medium px-6 py-3.5 rounded-full hover:bg-primary/90 hover:scale-[1.02] transition-all duration-200"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                />
              </svg>
              Google Maps&apos;te Aç
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
