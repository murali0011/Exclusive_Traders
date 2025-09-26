import { Link } from 'react-router-dom'
import heroImg from '../assets/Kalizeera_rice.jpg'
import PriceTable from '../components/PriceTable'
import Products from './Products'
import PriceTrends from './PriceTrends'
import About from './About'
import Contact from './Contact'

export default function Home() {
  return (
    <>
      {/* Hero Section with Glass Background (No gradient) */}
      <section className="relative tw-text-yellow-600 tw-py-16">
        <div className="container">
          <div className="row align-items-center gy-4 tw-bg-white/10 tw-backdrop-blur-md tw-rounded-2xl tw-shadow-lg tw-p-8">
            <div className="col-lg-6">
              <h1 className="tw-text-4xl tw-font-bold tw-leading-tight">
                Basmati Prices & Export — Pure,Fresh,Trusted Rice From India
              </h1>
              <p className="tw-mt-3 tw-text-yellow-600/90">
                Trusted by buyers worldwide for 1121, Pusa, and more — with transparent pricing and quality certifications.
              </p>
              <div className="tw-mt-5 tw-flex tw-gap-3">
                <Link to="/products" className="btn btn-light">See Prices</Link>
                <Link to="/contact" className="btn btn-outline-light">Get a Quote</Link>
              </div>
            </div>
            <div className="col-lg-6">
              <img 
                src={heroImg} 
                alt="Basmati fields" 
                className="tw-rounded-2xl tw-shadow-lg tw-w-full tw-border tw-border-white/20" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section with Glass Effect */}
      <section className="tw-my-12">
        <div className="container tw-bg-white/10 tw-backdrop-blur-lg tw-rounded-2xl tw-shadow-md tw-p-8">
          <About />
        </div>
      </section>

      {/* Products Section */}
      <section className="tw-my-12">
        <div className="container tw-bg-white/10 tw-backdrop-blur-lg tw-rounded-2xl tw-shadow-md tw-p-8">
          <Products />
        </div>
      </section>

      {/* Price Table Section */}
      <section className="tw-py-6">
        <div className="container tw-bg-white/10 tw-backdrop-blur-md tw-rounded-2xl tw-shadow-lg tw-p-8">
          <h2 className="tw-text-2xl tw-font-semibold tw-mb-4">Today’s Spot Prices (Sample Data)</h2>
          <PriceTable compact />
          <div className="">
            <Link to="/prices" className="btn btn-primary">Go to full prices</Link>
          </div>
        </div>
      </section>

      {/* Price Trends Section */}
      <section className="tw-my-12">
        <div className="container tw-bg-white/10 tw-backdrop-blur-lg tw-rounded-2xl tw-shadow-md tw-p-8">
          <PriceTrends />
        </div>
      </section>

      {/* Contact Section */}
      <section className="tw-my-12">
        <div className="container tw-bg-white/10 tw-backdrop-blur-lg tw-rounded-2xl tw-shadow-md tw-p-8">
          <Contact />
        </div>
      </section>
    </>
  )
}
