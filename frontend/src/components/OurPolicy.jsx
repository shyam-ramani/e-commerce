import React from 'react'
import { assets } from '../forever-assets/assets/frontend_assets/assets'

const OurPolicy = () => {
  return (
    <section className="bg-gray-50 py-16 px-4 sm:px-8 lg:px-16">
      
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-10 text-center">

        {/* Policy 1 */}
        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition duration-300">
          <img 
            src={assets.exchange_icon} 
            alt="Exchange Policy" 
            className="w-12 mx-auto mb-5"
          />
          <h3 className="font-semibold text-lg text-gray-800">
            Easy Exchange Policy
          </h3>
          <p className="text-gray-500 mt-3 text-sm">
            Hassle-free exchange within 7 days of purchase.
          </p>
        </div>

        {/* Policy 2 */}
        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition duration-300">
          <img 
            src={assets.quality_icon} 
            alt="Quality Guarantee" 
            className="w-12 mx-auto mb-5"
          />
          <h3 className="font-semibold text-lg text-gray-800">
            100% Quality Guarantee
          </h3>
          <p className="text-gray-500 mt-3 text-sm">
            Premium materials and strict quality checks.
          </p>
        </div>

        {/* Policy 3 */}
        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition duration-300">
          <img 
            src={assets.support_img} 
            alt="Customer Support" 
            className="w-12 mx-auto mb-5"
          />
          <h3 className="font-semibold text-lg text-gray-800">
            24/7 Customer Support
          </h3>
          <p className="text-gray-500 mt-3 text-sm">
            Our team is here to assist you anytime.
          </p>
        </div>

      </div>

    </section>
  )
}

export default OurPolicy