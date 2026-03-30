import React from 'react'

const NewsLetterBox = () => {
    const onSubmitHandler = (e) => {
        e.preventDefault();
        console.log(e.target[0].value);
    }
  return (
    <section className="bg-gray-50 py-20 px-4 sm:px-8 lg:px-16">
      
      <div className="max-w-3xl mx-auto text-center">

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">
          Stay Updated
        </h2>

        {/* Subtext */}
        <p className="text-gray-500 mt-4">
          Subscribe now and get 10% off on your first order, plus exclusive access to new arrivals and special offers.
        </p>

        {/* Input + Button */}
        <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 justify-center">
          
          <form onSubmit={onSubmitHandler}>
            <input
            type="email"
            placeholder="Enter your email address"
            className="w-full sm:w-80 px-5 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-black transition"
          />

          <button className="px-8 py-3 rounded-full bg-black text-white font-medium hover:bg-gray-800 transition cursor-pointer">
            Subscribe
          </button>
          </form>

        </div>

      </div>

    </section>
  )
}

export default NewsLetterBox