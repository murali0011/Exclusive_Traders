export default function Products() {
  return (
    <div className=" tw-min-h-screen tw-w-full tw-py-8 sm:tw-py-12 tw-px-4 sm:tw-px-8 tw-flex tw-flex-col">
      <h1 className="tw-text-3xl sm:tw-text-4xl tw-font-extrabold tw-text-yellow-400 tw-mb-10 tw-text-center">
        ✨ Our Products ✨
      </h1>

      <div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-3 tw-gap-6 sm:tw-gap-10 tw-flex-1">
        {/* Product Card 1 */}
        <div className="tw-bg-white/20 tw-border tw-border-white/30 tw-backdrop-blur-xl tw-rounded-2xl tw-shadow-2xl hover:tw-shadow-yellow-400/50 tw-transition-all tw-duration-500 tw-transform hover:tw-scale-105 tw-flex tw-flex-col">
          <img
            src="/api/placeholder/300/200"
            className="tw-w-full tw-h-52 tw-object-cover tw-rounded-t-2xl"
            alt="Premium Basmati 1121"
          />
          <div className="tw-p-6 tw-flex-1">
            <h3 className="tw-text-2xl tw-font-bold tw-text-yellow-400 tw-mb-3 hover:tw-text-yellow-300">
              Premium Basmati 1121
            </h3>
            <p className="tw-text-base sm:tw-text-lg tw-text-yellow-100">
              Long grain aromatic basmati rice with exceptional length and fragrance.
            </p>
            <div className="tw-mt-5">
              <span className="tw-text-2xl sm:tw-text-3xl tw-font-extrabold tw-text-yellow-400">
                $1200/ton
              </span>
            </div>
          </div>
        </div>

        {/* Product Card 2 */}
        <div className="tw-bg-white/20 tw-border tw-border-white/30 tw-backdrop-blur-xl tw-rounded-2xl tw-shadow-2xl hover:tw-shadow-yellow-400/50 tw-transition-all tw-duration-500 tw-transform hover:tw-scale-105 tw-flex tw-flex-col">
          <img
            src="/api/placeholder/300/200"
            className="tw-w-full tw-h-52 tw-object-cover tw-rounded-t-2xl"
            alt="Organic Basmati"
          />
          <div className="tw-p-6 tw-flex-1">
            <h3 className="tw-text-2xl tw-font-bold tw-text-yellow-400 tw-mb-3 hover:tw-text-yellow-300">
              Organic Basmati
            </h3>
            <p className="tw-text-base sm:tw-text-lg tw-text-yellow-100">
              Certified organic basmati rice grown without pesticides or chemicals.
            </p>
            <div className="tw-mt-5">
              <span className="tw-text-2xl sm:tw-text-3xl tw-font-extrabold tw-text-yellow-400">
                $1500/ton
              </span>
            </div>
          </div>
        </div>

        {/* Product Card 3 */}
        <div className="tw-bg-white/20 tw-border tw-border-white/30 tw-backdrop-blur-xl tw-rounded-2xl tw-shadow-2xl hover:tw-shadow-yellow-400/50 tw-transition-all tw-duration-500 tw-transform hover:tw-scale-105 tw-flex tw-flex-col">
          <img
            src="/api/placeholder/300/200"
            className="tw-w-full tw-h-52 tw-object-cover tw-rounded-t-2xl"
            alt="Pusa Basmati"
          />
          <div className="tw-p-6 tw-flex-1">
            <h3 className="tw-text-2xl tw-font-bold tw-text-yellow-400 tw-mb-3 hover:tw-text-yellow-300">
              Pusa Basmati
            </h3>
            <p className="tw-text-base sm:tw-text-lg tw-text-yellow-100">
              High-yielding variety with excellent cooking quality and aroma.
            </p>
            <div className="tw-mt-5">
              <span className="tw-text-2xl sm:tw-text-3xl tw-font-extrabold tw-text-yellow-400">
                $1100/ton
              </span>
            </div>
          </div>
        </div>
        {/* Product Card 4 */}
        <div className="tw-bg-white/20 tw-border tw-border-white/30 tw-backdrop-blur-xl tw-rounded-2xl tw-shadow-2xl hover:tw-shadow-yellow-400/50 tw-transition-all tw-duration-500 tw-transform hover:tw-scale-105 tw-flex tw-flex-col">
          <img
            src="/api/placeholder/300/200"
            className="tw-w-full tw-h-52 tw-object-cover tw-rounded-t-2xl"
            alt="Premium Basmati 1121"
          />
          <div className="tw-p-6 tw-flex-1">
            <h3 className="tw-text-2xl tw-font-bold tw-text-yellow-400 tw-mb-3 hover:tw-text-yellow-300">
              Premium Basmati 1121
            </h3>
            <p className="tw-text-base sm:tw-text-lg tw-text-yellow-100">
              Long grain aromatic basmati rice with exceptional length and fragrance.
            </p>
            <div className="tw-mt-5">
              <span className="tw-text-2xl sm:tw-text-3xl tw-font-extrabold tw-text-yellow-400">
                $1200/ton
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="tw-mt-12 tw-text-center tw-mb-0">
        <button className="tw-bg-white/20 tw-backdrop-blur-lg tw-border tw-border-yellow-400/50 tw-text-yellow-300 tw-px-8 tw-py-4 tw-rounded-xl tw-text-lg sm:tw-text-xl tw-font-bold tw-transition-all tw-duration-500 hover:tw-scale-110 hover:tw-bg-yellow-400 hover:tw-text-black">
          🚀 View All Products
        </button>
      </div>
    </div>
  )
}
