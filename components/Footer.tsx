import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, Send } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-20 pb-10 rounded-t-[3rem] mt-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 border-b border-gray-800 pb-12">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="text-2xl font-bold text-white flex items-center gap-2">
               <span className="bg-primary-600 text-white p-1 rounded-lg">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path>
                    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path>
                    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path>
                    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path>
                </svg>
               </span>
               وايروجيت
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              شريكك الاستراتيجي في العالم الرقمي. نقدم حلولاً مبتكرة لتنمية أعمالك وتحقيق أهدافك التسويقية بأعلى معايير الجودة.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors"><Instagram size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors"><Twitter size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-800 hover:text-white transition-colors"><Linkedin size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-700 hover:text-white transition-colors"><Facebook size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">صفحات تهمك</h3>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-primary-500 transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary-500"></span> الرئيسية</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-gray-600"></span> من نحن</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-gray-600"></span> خدماتنا</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-gray-600"></span> المدونة</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-gray-600"></span> اتصل بنا</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">خدماتنا</h3>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-primary-500 transition-colors">تصميم المواقع والتطبيقات</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">تحسين محركات البحث SEO</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">التسويق عبر التواصل الاجتماعي</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">كتابة المحتوى الإبداعي</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">تحليل البيانات والتقارير</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">تواصل معنا</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary-500 mt-1" size={20} />
                <span>طهران، الأقدسية، شارع الزهور، مبنى رقم ١٢، الطابق الرابع</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-primary-500" size={20} />
                <span dir="ltr">+98 912 345 6789</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-primary-500" size={20} />
                <span>info@wirojet.com</span>
              </li>
            </ul>
            
            <div className="mt-6 relative">
               <input 
                 type="email" 
                 placeholder="اشترك في نشرتنا البريدية" 
                 className="w-full bg-gray-800 border border-gray-700 rounded-lg py-3 pr-4 pl-12 text-sm focus:outline-none focus:border-primary-500 transition"
               />
               <button className="absolute top-1/2 left-2 -translate-y-1/2 text-primary-500 hover:text-white transition">
                  <Send size={18} />
               </button>
            </div>
          </div>

        </div>

        <div className="text-center text-sm text-gray-500 pt-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>جميع الحقوق محفوظة © ٢٠٢٣ وايروجيت. </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">سياسة الخصوصية</a>
            <a href="#" className="hover:text-white">شروط الاستخدام</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;