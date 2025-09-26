export default function LogisticsCard() {
  return (
    <div className="luxury-card gold-accent rounded-2xl p-6">
      <h3 className="text-xl font-bold gold-gradient mb-4 flex items-center">
        <span className="w-10 h-10 gold-bg rounded-full flex items-center justify-center mr-3">🚛</span>Smart Logistics
      </h3>
      <p className="text-sm text-gray-300">
        Advanced container tracking, intelligent freight calculation, and comprehensive delivery analytics across global markets.
      </p>
      <div className="mt-4 text-xs text-yellow-400 flex items-center">
        <span className="w-2 h-2 bg-yellow-400 rounded-full mr-2"></span> Real-time tracking available
      </div>
    </div>
  );
}