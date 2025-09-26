export default function AboutSection() {
  return (
    <section className="lg:w-1/2">
      <div className="luxury-card gold-accent p-10 rounded-2xl floating-animation relative">
        <h2 className="text-5xl font-extrabold gold-gradient mb-8 brand leading-tight">
          About Sai Import Export Agro
        </h2>
        <div className="w-20 h-1 gold-bg mb-6 rounded"></div>
        <p className="text-xl leading-relaxed text-gray-300 mb-6">
          <span className="gold-gradient font-bold text-2xl">SIEA</span> stands as a distinguished global leader in
          exporting premium basmati rice and agricultural excellence.
        </p>
        <p className="text-lg leading-relaxed text-gray-400">
          We seamlessly connect mill owners, traders, HoReCa buyers, and international importers through our
          innovative digital platform, delivering real-time market intelligence, advanced logistics solutions, and
          comprehensive market insights.
        </p>
        <div className="mt-8 flex items-center space-x-4">
          <div className="w-12 h-12 gold-bg rounded-full flex items-center justify-center">
            <span className="text-black font-bold">🌾</span>
          </div>
          <span className="text-yellow-400 font-semibold">Premium Quality Guaranteed</span>
        </div>
      </div>
    </section>
  );
}