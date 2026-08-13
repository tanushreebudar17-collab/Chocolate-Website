import {
  FaStar,
  FaRegStar,
  FaFacebookF,
  FaInstagram,
  FaPinterestP,
  FaTwitter,
} from "react-icons/fa";

import { useParams } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BestSellers from "../components/BestSellers";

import chocolates from "../data/chocolates";

function Product() {
  const { id } = useParams();

  // Find the exact product that was clicked
  const product = chocolates.find(
    (item) => String(item.id) === String(id)
  );

  // If product ID is wrong
  if (!product) {
    return (
      <>
        <Navbar />

        <div className="min-h-screen bg-[#FFF8F2] flex flex-col items-center justify-center">
          <h1 className="text-4xl font-bold text-[#2B1B17] mb-6">
            Product Not Found
          </h1>

          <p className="text-gray-600">
            Sorry, this product could not be found.
          </p>
        </div>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <section className="pt-36 pb-20 bg-[#FFF8F2] min-h-screen">
        <div className="max-w-7xl mx-auto px-8">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* PRODUCT IMAGE */}
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-[650px] object-cover hover:scale-105 duration-500"
              />
            </div>

            {/* PRODUCT DETAILS */}
            <div>

              {/* Product Name */}
              <h1 className="text-5xl font-bold text-[#2B1B17]">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex gap-1 mt-6 text-xl">
                {[1, 2, 3, 4, 5].map((star) =>
                  star <= product.rating ? (
                    <FaStar
                      key={star}
                      className="text-yellow-500"
                    />
                  ) : (
                    <FaRegStar
                      key={star}
                      className="text-gray-300"
                    />
                  )
                )}
              </div>

              {/* Category */}
              <p className="mt-6 text-lg text-[#B8860B] font-semibold">
                Category : {product.category}
              </p>

              {/* Description */}
              <p className="mt-8 text-lg text-gray-600 leading-8">
                {product.description}
              </p>

              {/* Social Media */}
              <div className="flex gap-5 mt-10">

                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-[#2B1B17] text-white flex items-center justify-center hover:bg-yellow-500 transition"
                >
                  <FaFacebookF />
                </a>

                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-[#2B1B17] text-white flex items-center justify-center hover:bg-yellow-500 transition"
                >
                  <FaInstagram />
                </a>

                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-[#2B1B17] text-white flex items-center justify-center hover:bg-yellow-500 transition"
                >
                  <FaPinterestP />
                </a>

                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-[#2B1B17] text-white flex items-center justify-center hover:bg-yellow-500 transition"
                >
                  <FaTwitter />
                </a>

              </div>

              {/* Price */}
              <h2 className="text-5xl font-bold text-[#B8860B] mt-14">
                {product.price}
              </h2>

              {/* Add to Cart */}
              <button
                className="mt-10 w-full bg-[#2B1B17] text-white py-5 rounded-full text-xl hover:bg-[#4E342E] transition duration-300"
              >
                Add to Cart
              </button>

            </div>
          </div>

        </div>
      </section>

      <BestSellers />

      <Footer />
    </>
  );
}

export default Product;