"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const reviews = [
  {
    name: "Elif Kaya",
    initials: "EK",
    text: "Flexy Stüdyo'ya başladığımdan beri hayatım değişti. Reformer pilates dersleri inanılmaz profesyonel ve eğitmenler çok ilgili. Bel ağrılarım tamamen geçti, duruşum düzeldi. Herkese gönül rahatlığıyla tavsiye ederim.",
    rating: 5,
  },
  {
    name: "Merve Yılmaz",
    initials: "MY",
    text: "Yoga derslerine başlamadan önce çok stresli bir dönemdeydim. Şimdi haftada üç kez geliyorum ve hem fiziksel hem zihinsel olarak kendimi çok daha iyi hissediyorum. Stüdyonun atmosferi muhteşem, kendimi evimde gibi hissediyorum.",
    rating: 5,
  },
  {
    name: "Ahmet Demir",
    initials: "AD",
    text: "Erkek olarak pilates yapmaya biraz çekinerek başladım ama ne kadar doğru bir karar verdiğimi ilk dersten sonra anladım. Esnekliğim ve gücüm gözle görülür şekilde arttı. Eğitmenler her seviyeye göre programı uyarlıyor.",
    rating: 4,
  },
];

function Stars({ count = 5 }: { count?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < count ? "text-accent" : "text-text-muted/20"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  const ref = useScrollReveal();

  return (
    <section id="reviews" className="py-28 lg:py-36 bg-surface">
      <div ref={ref} className="reveal max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-accent text-[0.8rem] uppercase tracking-[0.2em] font-medium mb-4">
            Yorumlar
          </p>
          <h2 className="font-heading font-semibold text-text text-[2rem] md:text-[2.75rem] leading-[1.15] tracking-[-0.02em] mb-6">
            Öğrencilerimiz Ne Diyor?
          </h2>
          {/* Compact rating summary */}
          <div className="inline-flex items-center gap-3 bg-white rounded-full px-6 py-3 shadow-sm">
            <span className="font-heading font-bold text-2xl text-text">4.0</span>
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4].map((i) => (
                <svg
                  key={i}
                  className="w-5 h-5 text-accent"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
              <svg
                className="w-5 h-5 text-text-muted/20"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
            <span className="text-text-muted text-sm">Google</span>
          </div>
        </div>

        {/* Review cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div
              key={review.name}
              className={`reveal reveal-delay-${i + 1} relative bg-white rounded-2xl shadow-sm border border-neutral-100 p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
            >
              {/* Decorative quote */}
              <svg
                className="absolute top-6 right-6 w-10 h-10 text-accent/10"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
              </svg>

              {/* Stars at top */}
              <div className="mb-5">
                <Stars count={review.rating} />
              </div>

              <p className="italic text-text-muted leading-[1.8] text-[0.95rem] mb-8">
                &ldquo;{review.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-accent/10 flex items-center justify-center text-accent font-semibold text-sm shrink-0">
                  {review.initials}
                </div>
                <div>
                  <p className="font-medium text-text text-sm">
                    {review.name}
                  </p>
                  <p className="text-text-muted text-xs mt-0.5">
                    Google Yorumu
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
