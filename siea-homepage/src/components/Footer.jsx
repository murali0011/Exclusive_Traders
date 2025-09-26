export default function Footer() {
  return (
    <footer className="black-gold-gradient border-t border-yellow-600 p-6">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-6">
        <div className="flex items-center space-x-3">
          <div className="w-14 h-14 rounded-full flex items-center justify-center shine-effect">
            <img src="/icon.png" alt="SIEA Logo" />
          </div>
          <div>
            <p className="text-xl gold-gradient font-bold brand">SIEA</p>
            <p className="text-xs text-gray-500">© 2025 Sai Import Export Agro</p>
          </div>
        </div>
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <span className="text-yellow-400">📞</span>
            <span className="text-gray-300 text-sm">+91 8595827184</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-yellow-400">📧</span>
            <span className="text-gray-300 text-sm">saiimportexportagro0@gmail.com</span>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <a href="https://instagram.com" target="_blank" className="flex items-center hover:text-yellow-400 transition">
            <img src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png" width="20" height="20" alt="Instagram" />
            <span className="ml-2">Instagram</span>
          </a>
          <a href="https://wa.me/+918595827184" target="_blank" className="flex items-center hover:text-yellow-400 transition">
            <img src="https://cdn-icons-png.flaticon.com/512/733/733585.png" width="20" height="20" alt="WhatsApp" />
            <span className="ml-2">WhatsApp</span>
          </a>
          <a href="#" className="text-xs text-gray-400 hover:text-yellow-400 transition">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}