import PriceTable from '../components/PriceTable'

export default function Prices() {
  return (
    <div className="tw-min-h-screen tw-w-full tw-py-8 sm:tw-py-10 tw-px-4 sm:tw-px-6 tw-bg-black">
      <h1 className="tw-text-2xl sm:tw-text-3xl tw-font-bold tw-text-yellow-400 tw-mb-4 tw-transition-all tw-duration-300 hover:tw-scale-105 hover:tw-text-yellow-300">
        Basmati Price Board
      </h1>

      <p className="tw-text-base sm:tw-text-lg tw-text-yellow-400 tw-mb-6 tw-transition-all tw-duration-300 hover:tw-scale-105 hover:tw-text-yellow-300">
        Live-style sample data. Replace with your API when ready.
      </p>

      <div className="tw-overflow-x-auto">
        <PriceTable />
      </div>
    </div>
  )
}
