export default function Contact() {
  return (
    <div id="contact" className=" tw-min-h-screen tw-w-full tw-py-8 sm:tw-py-10 tw-px-4 sm:tw-px-6">
      <h1 className="tw-text-2xl sm:tw-text-3xl tw-font-bold tw-text-yellow-400 tw-mb-4">Request a Quote</h1>
      <p className="tw-text-base sm:tw-text-lg tw-text-yellow-400 tw-mb-6">Share your requirements — variety, grade, packaging, destination port.</p>

      <form id="quote" className="tw-space-y-3">
        <div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-2 tw-gap-3 sm:tw-gap-4">
          <div>
            <label className="tw-block tw-text-sm sm:tw-text-base tw-text-yellow-400 tw-mb-1 tw-transition-all tw-duration-300 hover:tw-text-yellow-300">Your Name</label>
            <input
              className="tw-w-full tw-px-4 tw-py-2 tw-bg-gray-900 tw-text-yellow-400 tw-border tw-border-yellow-600 tw-rounded-lg tw-text-sm sm:tw-text-base tw-transition-all tw-duration-300 tw-transform hover:tw-scale-105 focus:tw-outline-none focus:tw-ring-2 focus:tw-ring-yellow-400"
              required
              placeholder="Full Name"
            />
          </div>
          <div>
            <label className="tw-block tw-text-sm sm:tw-text-base tw-text-yellow-400 tw-mb-1 tw-transition-all tw-duration-300 hover:tw-text-yellow-300">Email</label>
            <input
              type="email"
              className="tw-w-full tw-px-4 tw-py-2 tw-bg-gray-900 tw-text-yellow-400 tw-border tw-border-yellow-600 tw-rounded-lg tw-text-sm sm:tw-text-base tw-transition-all tw-duration-300 tw-transform hover:tw-scale-105 focus:tw-outline-none focus:tw-ring-2 focus:tw-ring-yellow-400"
              required
              placeholder="email@company.com"
            />
          </div>
          <div>
            <label className="tw-block tw-text-sm sm:tw-text-base tw-text-yellow-400 tw-mb-1 tw-transition-all tw-duration-300 hover:tw-text-yellow-300">Phone / WhatsApp</label>
            <input
              className="tw-w-full tw-px-4 tw-py-2 tw-bg-gray-900 tw-text-yellow-400 tw-border tw-border-yellow-600 tw-rounded-lg tw-text-sm sm:tw-text-base tw-transition-all tw-duration-300 tw-transform hover:tw-scale-105 focus:tw-outline-none focus:tw-ring-2 focus:tw-ring-yellow-400"
              required
              placeholder="+91 98765 43210"
            />
          </div>
          <div>
            <label className="tw-block tw-text-sm sm:tw-text-base tw-text-yellow-400 tw-mb-1 tw-transition-all tw-duration-300 hover:tw-text-yellow-300">Destination Country</label>
            <input
              className="tw-w-full tw-px-4 tw-py-2 tw-bg-gray-900 tw-text-yellow-400 tw-border tw-border-yellow-600 tw-rounded-lg tw-text-sm sm:tw-text-base tw-transition-all tw-duration-300 tw-transform hover:tw-scale-105 focus:tw-outline-none focus:tw-ring-2 focus:tw-ring-yellow-400"
              placeholder="UAE, USA, UK, ..."
            />
          </div>
          <div className="md:tw-col-span-2">
            <label className="tw-block tw-text-sm sm:tw-text-base tw-text-yellow-400 tw-mb-1 tw-transition-all tw-duration-300 hover:tw-text-yellow-300">Requirements</label>
            <textarea
              className="tw-w-full tw-px-4 tw-py-2 tw-bg-gray-900 tw-text-yellow-400 tw-border tw-border-yellow-600 tw-rounded-lg tw-text-sm sm:tw-text-base tw-transition-all tw-duration-300 tw-transform hover:tw-scale-105 focus:tw-outline-none focus:tw-ring-2 focus:tw-ring-yellow-400"
              rows={4}
              placeholder="Variety, grade, quantity, packaging, incoterms..."
            ></textarea>
          </div>
        </div>
        <button
          type="submit"
          className="tw-px-6 tw-py-2 tw-bg-yellow-400 tw-text-black tw-rounded-lg tw-text-sm sm:tw-text-base tw-font-semibold tw-transition-all tw-duration-300 tw-transform hover:tw-scale-105 hover:tw-bg-yellow-300"
        >
          Send Request
        </button>
      </form>
    </div>
  )
}