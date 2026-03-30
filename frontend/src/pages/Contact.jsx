import React from "react";
import Title from "../components/Title";
import { assets } from "../forever-assets/assets/frontend_assets/assets";

const Contact = () => {
  return (
    <div className="px-6 md:px-16 lg:px-24 py-16">

      {/* Title */}
      <div className="mb-16">
        <Title tex1={"CONTACT"} tex2={"US"} />
      </div>

      <div className="flex flex-col md:flex-row gap-12 items-center">

        {/* Image */}
        <img
          src={assets.contact_img}
          alt="contact"
          className="w-full md:w-1/3 rounded-xl shadow-lg"
        />

        {/* Contact Info + Form */}
        <div className="md:w-1/2 space-y-6">

          <div className="text-gray-600 space-y-2">
            <p className="text-xl font-semibold text-black">
              Our Store
            </p>

            <p>
              54709 Willms Station <br />
              Suite 350, Washington, USA
            </p>

            <p>
              Tel: +1 (555) 123-4567
            </p>

            <p>
              Email: admin@forever.com
            </p>
          </div>

          {/* Contact Form */}
          <form className="flex flex-col gap-4 mt-6">

            <input
              type="text"
              placeholder="Your Name"
              className="border p-3 rounded-lg outline-none focus:border-black"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="border p-3 rounded-lg outline-none focus:border-black"
            />

            <textarea
              placeholder="Your Message"
              rows="4"
              className="border p-3 rounded-lg outline-none focus:border-black"
            />

            <button className="bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition">
              Send Message
            </button>

          </form>

        </div>
      </div>

    </div>
  );
};

export default Contact;