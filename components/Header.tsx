import React, { useState } from 'react';
import { Menu, X, Search, Phone } from 'lucide-react';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        
        {/* Logo Section */}
        <div className="flex items-center gap-2">
          <div className="text-2xl font-bold text-primary-700 flex items-center gap-2">
            <span className="bg-primary-100 text-primary-700 p-1 rounded-lg">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path>
                <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path>
                <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path>
                <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path>
              </svg>
            </span>
            وايروجيت
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 font-medium text-gray-600">
          <a href="#" className="text-primary-600 font-bold hover:text-primary-700 transition">الرئيسية</a>
          <a href="#services" className="hover:text-primary-700 transition">خدماتنا</a>
          <a href="#portfolio" className="hover:text-primary-700 transition">أعمالنا</a>
          <a href="#blog" className="hover:text-primary-700 transition">المدونة</a>
          <a href="#about" className="hover:text-primary-700 transition">من نحن</a>
        </nav>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button className="p-2 text-gray-500 hover:text-primary-600 transition">
            <Search size={20} />
          </button>
          <button className="flex items-center gap-2 bg-gray-800 text-white px-5 py-2.5 rounded-xl hover:bg-gray-900 transition shadow-lg shadow-gray-200">
            <span>تواصل معنا</span>
            <Phone size={16} />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-gray-700" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white border-t p-4 flex flex-col gap-4 shadow-lg absolute w-full">
          <a href="#" className="text-primary-600 font-bold">الرئيسية</a>
          <a href="#services" className="text-gray-600">خدماتنا</a>
          <a href="#portfolio" className="text-gray-600">أعمالنا</a>
          <a href="#blog" className="text-gray-600">المدونة</a>
          <a href="#about" className="text-gray-600">من نحن</a>
          <button className="flex justify-center items-center gap-2 bg-gray-800 text-white px-5 py-3 rounded-xl w-full">
            <span>تواصل معنا</span>
            <Phone size={16} />
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;