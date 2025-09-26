export default function NewsCard() {
  return (
    <div className="luxury-card gold-accent rounded-2xl p-6">
      <h3 className="text-xl font-bold gold-gradient mb-4 flex items-center">
        <span className="w-10 h-10 gold-bg rounded-full flex items-center justify-center mr-3">📢</span>Latest News
      </h3>
      <ul className="space-y-3 text-gray-300">
        <li className="hover:text-yellow-400 cursor-pointer">🌾 India exports record rice this year</li>
        <li className="hover:text-yellow-400 cursor-pointer">📈 Global rice demand rising significantly</li>
        <li className="hover:text-yellow-400 cursor-pointer">🚢 Port delays & logistics updates</li>
      </ul>
    </div>
  );
}