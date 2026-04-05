export default function ImageBand() {
  return (
    <section className="relative h-64 md:h-80 lg:h-96 overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1588286840104-8957b019727f?auto=format&fit=crop&w=1920&q=80"
        alt="Yoga dersi sırasında öğrenciler"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-primary/50" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center px-6">
          <p className="font-heading font-semibold text-white text-2xl md:text-4xl lg:text-5xl tracking-[-0.02em]">
            Kendinize Yatırım Yapın
          </p>
          <p className="text-white/70 mt-4 text-base md:text-lg max-w-xl mx-auto">
            Her seviyeye uygun profesyonel eğitmenlerle bedeninizi ve zihninizi dönüştürün
          </p>
        </div>
      </div>
    </section>
  );
}
