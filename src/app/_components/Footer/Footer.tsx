import React from 'react'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-pink-700 text-gray-300 py-10 px-6 mt-auto border-t-4 border-gray-500">
      
      {/* Logo & Motto */}
      <div className="flex flex-col items-center justify-center text-center mb-8">
        <h2 className="text-4xl font-bold text-white">
          <Link href="/">
            <i className="fa-solid fa-cart-shopping"></i> Walmart
          </Link>
        </h2>
        <p className="text-sm text-gray-400 mt-2">Your Partner in Innovation</p>
      </div>

      <div className="container mx-auto flex flex-wrap justify-between">
        {/* About */}
        <div className="w-full md:w-1/4 p-5">
          <h3 className="text-xl font-bold text-blue-500 mb-4">About Us</h3>
          <p className="text-sm leading-relaxed">
            We are a company dedicated to providing high-quality solutions for our clients.
            Feel free to explore our services and products.
          </p>
        </div>
        
        {/* Quick Links */}
        <div className="w-full md:w-1/4 p-5">
          <h3 className="text-xl font-bold text-blue-500 mb-4">Quick Links</h3>
          <ul className="text-sm flex flex-col">
            <li className="mb-2"><Link href="/Cart" className="hover:text-white transition-colors duration-300">Cart</Link></li>
            <li className="mb-2"><Link href="/Products" className="hover:text-white transition-colors duration-300">Products</Link></li>
            <li className="mb-2"><Link href="/Catogories" className="hover:text-white transition-colors duration-300">Categories</Link></li>
            <li className="mb-2"><Link href="/Brands" className="hover:text-white transition-colors duration-300">Brands</Link></li>
          </ul>
        </div>
        
        {/* Contact */}
        <div className="w-full md:w-1/4 p-5">
          <h3 className="text-xl font-bold text-blue-500 mb-4">Contact Us</h3>
          <p className="text-sm">
            Email: <a href="mailto:info@example.com" className="hover:text-white transition-colors duration-300">info@example.com</a>
          </p>
          <p className="text-sm mt-1">Phone: +123 456 7890</p>
          <div className="flex gap-4 mt-4">
            <a href="#" aria-label="Facebook" className="text-2xl hover:text-blue-500 transition-colors duration-300"><i className="fab fa-facebook"></i></a>
            <a href="#" aria-label="Twitter" className="text-2xl hover:text-blue-500 transition-colors duration-300"><i className="fab fa-twitter"></i></a>
            <a href="#" aria-label="LinkedIn" className="text-2xl hover:text-blue-500 transition-colors duration-300"><i className="fab fa-linkedin"></i></a>
          </div>
        </div>
      </div>
      
      {/* CopyRight */}
      <div className="text-center mt-8 pt-4 border-t border-gray-900 text-gray-200 text-xs">
        <p>&copy; {new Date().getFullYear()} My Company. All Rights Reserved.</p>
      </div>
    </footer>
  )
}
