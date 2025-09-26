import { useState } from "react";

export default function App() {
  const products = {
    basmati: [
      {
        id: 1,
        title: "1401 Steam (Conventional) Basmati",
        validity: "11/4/2025",
        status: "active",
        quantity: "50 MT",
        packing: "50kg PP Bags",
        price: "$1095 FOB Mundra",
        posted: "09-04-2024 | 06:00 PM",
        specs: {
          length: "7.85+ MM",
          moisture: "12.3%",
          broken: "Under 1%",
          kett: "28-30",
        },
        description:
          "Premium quality basmati rice with excellent cooking results",
        location: "Haryana",
      },
      {
        id: 2,
        title: "1121 Creamy Parboiled (Conventional) Basmati",
        validity: "29/2/2024",
        status: "expired",
        quantity: "50 MT",
        packing: "50kg PP Bags",
        price: "$1020 FOB Mundra",
        posted: "15-02-2024 | 10:30 AM",
        specs: {
          length: "8.10+ MM",
          moisture: "11.8%",
          broken: "Under 1.5%",
          kett: "30-32",
        },
        description: "High-quality creamy parboiled basmati rice",
        location: "Punjab",
      },
    ],
    "non-basmati": [
      {
        id: 3,
        title: "Sharbati Creamy Parboiled Non-Basmati",
        validity: "11/5/2023",
        status: "expired",
        quantity: "50 MT",
        packing: "50kg PP Bags",
        price: "$850 FOB Mundra",
        posted: "01-05-2023 | 09:15 AM",
        specs: {
          length: "6.50+ MM",
          moisture: "13.0%",
          broken: "Under 2%",
          kett: "25-27",
        },
        description:
          "Fine quality non-basmati rice with good cooking properties",
        location: "Madhya Pradesh",
      },
    ],
  };

  const [category, setCategory] = useState("basmati");
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);

  const filteredProducts = products[category].filter((p) =>
    filter === "all" ? true : p.status === filter
  );

  return (
    <div className="tw-bg-black tw-min-h-screen tw-w-full tw-p-4 sm:tw-p-6">
      <style>
        {`
          .no-scrollbar::-webkit-scrollbar {
            display: none;
          }
          .no-scrollbar {
            -ms-overflow-style: none;  /* IE and Edge */
            scrollbar-width: none;  /* Firefox */
          }
        `}
      </style>
      {/* Categories */}
      <div className="tw-flex tw-border-b tw-border-yellow-600 tw-mb-4">
        {["basmati", "non-basmati"].map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setCategory(cat);
              setSelected(null);
            }}
            className={`tw-px-4 sm:tw-px-6 tw-py-2 tw-font-semibold tw-border tw-border-yellow-600 tw-rounded-t-lg tw-mr-2 tw-transition-all tw-duration-300 tw-transform hover:tw-scale-105
              ${
                category === cat
                  ? "tw-bg-yellow-400 tw-text-black"
                  : "tw-bg-gray-900 tw-text-yellow-400 hover:tw-bg-gray-800 hover:tw-text-yellow-300"
              }`}
          >
            {cat === "basmati" ? "Basmati Rice" : "Non-Basmati Rice"}
          </button>
        ))}
      </div>

      <div className="tw-grid md:tw-grid-cols-2 tw-gap-4 sm:tw-gap-6 tw-h-full">
        {/* Trade List */}
        <section className="tw-bg-gray-900 tw-shadow-lg tw-rounded-md tw-flex tw-flex-col">
          <div className="tw-bg-gradient-to-r tw-from-yellow-400 tw-to-yellow-600 tw-p-4 tw-flex tw-justify-between tw-items-center">
            <h2 className="tw-font-bold tw-text-black tw-text-base sm:tw-text-lg">
              📋 Active Trade Listings
            </h2>
            <span className="tw-text-black">{filteredProducts.length} Items</span>
          </div>

          {/* Filters */}
          <div className="tw-flex tw-gap-2 tw-bg-gray-800 tw-p-3 tw-border-b tw-border-yellow-600">
            {["all", "active", "expired", "sold"].map((f) => (
              <button
                key={f}
                className={`tw-px-4 tw-py-1 tw-rounded-full tw-border tw-border-yellow-600 tw-transition-all tw-duration-300 tw-transform hover:tw-scale-105
                  ${
                    filter === f
                      ? "tw-bg-yellow-400 tw-text-black"
                      : "tw-bg-gray-900 tw-text-yellow-400 hover:tw-bg-gray-700 hover:tw-text-yellow-300"
                  }`}
                onClick={() => setFilter(f)}
              >
                {f.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Items */}
          <div className="tw-max-h-[500px] tw-overflow-y-hidden no-scrollbar tw-flex-1">
            {filteredProducts.length === 0 ? (
              <div className="tw-text-center tw-p-6 tw-text-yellow-400">
                <span className="tw-text-3xl">📦</span>
                <p>No products found</p>
              </div>
            ) : (
              filteredProducts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => setSelected(p)}
                  className={`tw-p-4 tw-border-b tw-border-yellow-600 tw-cursor-pointer tw-transition-all tw-duration-300 hover:tw-bg-gray-800 hover:tw-scale-105
                    ${selected?.id === p.id ? "tw-bg-yellow-900/20 tw-scale-105" : ""}`}
                >
                  <h3 className="tw-font-semibold tw-text-yellow-400 tw-text-base sm:tw-text-lg">{p.title}</h3>
                  <div className="tw-flex tw-justify-between tw-text-sm tw-text-yellow-400">
                    <span>Valid Till: {p.validity}</span>
                    <span className="tw-uppercase">{p.status}</span>
                  </div>
                  <div className="tw-flex tw-justify-between tw-text-sm tw-text-yellow-400">
                    <span>{p.quantity}</span>
                    <span>{p.location}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Product Details */}
        <section className={`tw-bg-gray-900 tw-shadow-lg tw-rounded-md tw-p-4 tw-transition-all tw-duration-300 ${selected ? 'tw-opacity-100 tw-translate-y-0' : 'tw-opacity-50 tw-translate-y-2'} tw-flex tw-flex-col`}>
          {!selected ? (
            <div className="tw-text-center tw-text-yellow-400 tw-flex-1 tw-flex tw-items-center tw-justify-center">
              <div>
                <span className="tw-text-3xl">ℹ️</span>
                <p>Select a product to view details</p>
              </div>
            </div>
          ) : (
            <>
              <h2 className="tw-text-xl tw-font-bold tw-text-yellow-400">{selected.title}</h2>
              <p className="tw-text-yellow-400">{selected.description}</p>

              <div className="tw-bg-gray-800 tw-p-3 tw-my-3 tw-rounded tw-flex tw-items-center">
                <span className="tw-text-red-500 tw-mr-2">🕒</span>
                <span className="tw-text-yellow-400">Valid Till: {selected.validity}</span>
              </div>

              <div className="tw-bg-gradient-to-r tw-from-gray-800 tw-to-gray-700 tw-p-3 tw-rounded tw-mb-3">
                <span className="tw-text-yellow-400 tw-mr-2">🏷️</span>
                <span className="tw-font-semibold tw-text-yellow-400">{selected.price}</span>
                <p className="tw-text-sm tw-text-yellow-400">Minimum order: {selected.quantity}</p>
              </div>

              <h3 className="tw-font-semibold tw-border-b tw-border-yellow-600 tw-mb-2 tw-text-yellow-400">
                Product Details
              </h3>
              <p className="tw-text-yellow-400">
                <strong>Packing:</strong> {selected.packing}
              </p>
              <p className="tw-text-yellow-400">
                <strong>Location:</strong> {selected.location}
              </p>
              <p className="tw-text-yellow-400">
                <strong>Posted:</strong> {selected.posted}
              </p>

              {/* Specs */}
              <h3 className="tw-font-semibold tw-border-b tw-border-yellow-600 tw-mt-4 tw-mb-2 tw-text-yellow-400">
                Specifications
              </h3>
              <div className="tw-grid tw-grid-cols-2 tw-gap-3">
                {Object.entries(selected.specs).map(([key, val]) => (
                  <div key={key} className="tw-bg-gray-800 tw-p-2 tw-rounded">
                    <p className="tw-text-sm tw-text-yellow-400">{key}</p>
                    <p className="tw-font-semibold tw-text-yellow-400">{val}</p>
                  </div>
                ))}
              </div>

              {/* Buttons */}
              <div className="tw-grid tw-grid-cols-2 tw-gap-3 tw-mt-4">
                <button className="tw-bg-yellow-400 tw-hover:bg-yellow-300 tw-text-black tw-py-2 tw-rounded tw-col-span-2 tw-transition-all tw-duration-300 tw-transform hover:tw-scale-105">
                  📞 Call Now
                </button>
                <button className="tw-bg-yellow-400 tw-hover:bg-yellow-300 tw-text-black tw-py-2 tw-rounded tw-transition-all tw-duration-300 tw-transform hover:tw-scale-105">
                  ❤️ Interested
                </button>
                <button className="tw-bg-yellow-400 tw-hover:bg-yellow-300 tw-text-black tw-py-2 tw-rounded tw-transition-all tw-duration-300 tw-transform hover:tw-scale-105">
                  🔗 Share
                </button>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}