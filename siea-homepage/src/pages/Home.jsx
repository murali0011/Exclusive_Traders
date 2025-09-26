import Navbar from "../components/Navbar";
import AboutSection from "../components/AboutSection";
import VideoAds from "../components/VideoAds";
import NewsCard from "../components/NewsCard";
import LogisticsCard from "../components/LogisticsCard";
import StatsCard from "../components/StatsCard";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="bg-black text-gray-100 flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow px-6 py-12">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12">
          <AboutSection />
          <section className="lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-8">
            <VideoAds />
            <NewsCard />
            <LogisticsCard />
            <StatsCard />
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}