import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { PortfolioItem } from '../types';

const portfolioItems: PortfolioItem[] = [
  { id: 1, title: "متجر ملابس عصري", category: "Web Design", image: "https://picsum.photos/id/1/400/300" },
  { id: 2, title: "تطبيق توصيل طلبات", category: "App Design", image: "https://picsum.photos/id/119/400/300" },
  { id: 3, title: "هوية بصرية لشركة عقارات", category: "Branding", image: "https://picsum.photos/id/180/400/300" },
  { id: 4, title: "منصة تعليمية", category: "Web Design", image: "https://picsum.photos/id/20/400/300" },
  { id: 5, title: "حملة تسويقية لمطعم", category: "Marketing", image: "https://picsum.photos/id/30/400/300" },
  { id: 6, title: "موقع شركة تقنية", category: "Web Design", image: "https://picsum.photos/id/48/400/300" },
];

const categories = ["الكل", "تصميم مواقع", "تسويق", "تطبيقات", "هوية بصرية"];

const Portfolio: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("الكل");

  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        
        {/* Header & Filter */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="text-right">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">أعمالنا المميزة</h2>
            <div className="w-16 h-1 bg-secondary-400 rounded-full"></div>
          </div>

          <div className="flex flex-wrap justify-center gap-2 md:gap-4">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-primary-600 text-white shadow-md"
                    : "bg-white text-gray-500 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <a href="#" className="hidden md:flex items-center gap-2 text-primary-600 font-bold hover:gap-3 transition-all">
            <span>عرض كل الأعمال</span>
            <ArrowLeft size={20} />
          </a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item) => (
            <div key={item.id} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2">
              <div className="relative overflow-hidden h-64">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-secondary-400 text-sm font-medium mb-1">{item.category === "Web Design" ? "تصميم مواقع" : "مشروع مميز"}</span>
                  <h3 className="text-white text-xl font-bold">{item.title}</h3>
                </div>
              </div>
              <div className="p-6 flex justify-between items-center">
                <div>
                   <h4 className="font-bold text-gray-900">{item.title}</h4>
                   <p className="text-xs text-gray-500 mt-1">اضغط للمشاهدة</p>
                </div>
                <button className="w-10 h-10 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center group-hover:bg-primary-600 group-hover:text-white transition-colors">
                  <ArrowLeft size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <a href="#" className="inline-flex items-center gap-2 text-primary-600 font-bold">
            <span>عرض كل الأعمال</span>
            <ArrowLeft size={20} />
          </a>
        </div>

      </div>
    </section>
  );
};

export default Portfolio;