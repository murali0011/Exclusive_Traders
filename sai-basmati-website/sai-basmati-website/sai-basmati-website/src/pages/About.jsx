export default function About() {
  return (
    <div className=" tw-w-full tw-py-12 tw-px-24" >
      <h1 className="tw-text-2xl sm:tw-text-3xl tw-font-bold tw-text-yellow-400 tw-mb-4">
        About Sai Import Exports & Agro
      </h1>
      <p className="tw-text-base sm:tw-text-lg tw-text-yellow-400 tw-leading-7">
        We source premium basmati rice (1121, Pusa, Traditional) from verified millers across Punjab, Haryana, and Uttar Pradesh. 
        Our focus is consistent quality, transparent pricing, and reliable logistics.
      </p>
      <ul className="tw-list-disc tw-list-outside tw-ml-6 tw-mt-4 tw-space-y-2">
        <li className="tw-text-sm sm:tw-text-base tw-text-yellow-400 tw-transition-all tw-duration-300 tw-transform hover:tw-scale-105 hover:tw-text-yellow-300">
          ISO & FSSAI compliant supply chain
        </li>
        <li className="tw-text-sm sm:tw-text-base tw-text-yellow-400 tw-transition-all tw-duration-300 tw-transform hover:tw-scale-105 hover:tw-text-yellow-300">
          Moisture, broken %, and grain length reports per lot
        </li>
        <li className="tw-text-sm sm:tw-text-base tw-text-yellow-400 tw-transition-all tw-duration-300 tw-transform hover:tw-scale-105 hover:tw-text-yellow-300">
          Private labeling and custom packaging
        </li>
      </ul>
      <style>
        {`
          ul > li::marker {
            color: #facc15; /* Tailwind yellow-400 */
          }
        `}
      </style>
    </div>
  )
}
