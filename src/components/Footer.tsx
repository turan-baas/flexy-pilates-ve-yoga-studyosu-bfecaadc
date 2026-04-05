export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
          {/* Brand */}
          <div>
            <p className="font-heading font-bold text-2xl mb-4">
              Flexy<span className="text-accent"> .</span>
            </p>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Beşiktaş&apos;ın kalbinde profesyonel pilates ve yoga
              dersleriyle bedeninizi ve zihninizi dönüştürün.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-[0.8rem] uppercase tracking-[0.15em] font-medium text-white/40 mb-6">
              Hızlı Bağlantılar
            </p>
            <ul className="space-y-3">
              {[
                { label: "Ana Sayfa", href: "#hero" },
                { label: "Hakkımızda", href: "#about" },
                { label: "Hizmetler", href: "#services" },
                { label: "Yorumlar", href: "#reviews" },
                { label: "İletişim", href: "#contact" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-accent text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[0.8rem] uppercase tracking-[0.15em] font-medium text-white/40 mb-6">
              İletişim Bilgileri
            </p>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="tel:+905301181453"
                  className="text-white/60 hover:text-accent transition-colors duration-200"
                >
                  +90 530 118 14 53
                </a>
              </li>
              <li className="text-white/60 leading-relaxed">
                Esentepe, Muzaffer Göksenin Sk. No:33,
                <br />
                34394 Beşiktaş/İstanbul
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs">
            &copy; 2026 Flexy Pilates ve Yoga Stüdyosu. Tüm hakları
            saklıdır.
          </p>
          <p className="text-white/30 text-xs">
            Beşiktaş, İstanbul
          </p>
        </div>
      </div>
    </footer>
  );
}
