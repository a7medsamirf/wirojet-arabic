import React from 'react';
import { Monitor, Search, Share2, Megaphone, Palette, TrendingUp, ArrowLeft } from 'lucide-react';
import { Service } from '../types';

const services: Service[] = [
  {
    id: 1,
    title: "تصميم وتطوير المواقع",
    description: "نقدم حلول ويب متكاملة بتصاميم عصرية متجاوبة مع جميع الشاشات لضمان أفضل تجربة مستخدم.",
    icon: Monitor,
    color: "text-blue-500 bg-blue-50"
  },
  {
    id: 2,
    title: "تحسين محركات البحث (SEO)",
    description: "نساعد موقعك على الظهور في النتائج الأولى لمحركات البحث لزيادة الزيارات المجانية والمستهدفة.",
    icon: Search,
    color: "text-purple-500 bg-purple-50"
  },
  {
    id: 3,
    title: "التسويق عبر السوشيال ميديا",
    description: "إدارة احترافية لحسابات التواصل الاجتماعي لزيادة التفاعل وبناء قاعدة جماهيرية قوية.",
    icon: Share2,
    color: "text-pink-500 bg-pink-50"
  },
  {
    id: 4,
    title: "الإعلانات الممولة",
    description: "حملات إعلانية مدروسة على جوجل ومنصات التواصل الاجتماعي لتحقيق أعلى عائد على الاستثمار.",
    icon: Megaphone,
    color: "text-orange-500 bg-orange-50"
  },
  {
    id: 5,
    title: "الهوية البصرية والعلامة التجارية",
    description: "تصميم شعارات وهويات بصرية تعكس قيم شركتك وتترك انطباعاً قوياً لدى عملائك.",
    icon: Palette,
    color: "text-green-500 bg-green-50"
  },
  {
    id: 6,
    title: "الاستشارات التسويقية",
    description: "خطط واستراتيجيات تسويقية مخصصة تناسب طبيعة نشاطك التجاري وأهدافك المستقبلية.",
    icon: TrendingUp,
    color: "text-cyan-500 bg-cyan-50"
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary-600 font-bold tracking-wide uppercase">خدماتنا</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2 mb-4">ما هي الخدمات التي تقدمها وايروجيت؟</h2>
          <div className="w-24 h-1.5 bg-secondary-400 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.id} className="group p-8 rounded-[2rem] border border-gray-100 hover:border-primary-100 bg-white hover:bg-primary-50/30 shadow-lg shadow-gray-100 hover:shadow-xl transition-all duration-300">
              <div className={`w-16 h-16 rounded-2xl ${service.color} flex items-center justify-center mb-6 transition-transform group-hover:scale-110 duration-300`}>
                <service.icon size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-500 leading-relaxed mb-6 text-sm">{service.description}</p>
              <a href="#" className="inline-flex items-center gap-2 text-sm font-bold text-gray-900 hover:text-primary-600 transition-colors">
                <span>اقرأ المزيد</span>
                <ArrowLeft size={16} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;