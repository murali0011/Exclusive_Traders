export default function StatsCard() {
  return (
    <div className="luxury-card gold-accent rounded-2xl p-6">
      <h3 className="text-xl font-bold gold-gradient mb-4 flex items-center">
        <span className="w-10 h-10 gold-bg rounded-full flex items-center justify-center mr-3">📊</span>Our Impact
      </h3>
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Countries Served</span>
          <span className="text-yellow-400 font-bold">25+</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Annual Export</span>
          <span className="text-yellow-400 font-bold">10K+ MT</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Client Satisfaction</span>
          <span className="text-yellow-400 font-bold">98%</span>
        </div>
      </div>
    </div>
  );
}