import React from 'react';
import { User, Phone, LayoutGrid, ArrowLeft } from 'lucide-react';

const ContactSection: React.FC = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-[3rem] p-8 md:p-16 relative overflow-hidden shadow-2xl">
            
            {/* Background decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
                 <svg viewBox="0 0 100 100" className="absolute top-0 right-0 w-96 h-96 transform translate-x-1/3 -translate-y-1/3">
                    <circle cx="50" cy="50" r="50" fill="white" />
                 </svg>
                 <svg viewBox="0 0 100 100" className="absolute bottom-0 left-0 w-64 h-64 transform -translate-x-1/3 translate-y-1/3">
                    <circle cx="50" cy="50" r="50" fill="white" />
                 </svg>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
                {/* Illustration Area */}
                <div className="hidden md:block">
                     <img 
                        src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1000&auto=format&fit=crop" 
                        alt="Consultation" 
                        className="rounded-3xl shadow-2xl transform -rotate-2 border-4 border-white/20"
                     />
                     <div className="absolute -bottom-6 -right-6 bg-secondary-400 p-6 rounded-2xl shadow-xl text-gray-900 font-bold max-w-xs animate-bounce-slow">
                        <p>هل تحتاج إلى مساعدة في تنمية مشروعك؟ 🚀</p>
                     </div>
                </div>

                {/* Form Area */}
                <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl">
                    <div className="bg-gray-900 text-white text-sm font-bold px-4 py-2 rounded-full inline-block mb-4">
                        بحاجة لاستشارة؟
                    </div>
                    <h2 className="text-3xl font-extrabold text-gray-900 mb-8">احصل على استشارة مجانية الآن</h2>
                    
                    <form className="space-y-4">
                        <div className="relative">
                            <div className="absolute top-1/2 right-4 -translate-y-1/2 text-gray-400">
                                <User size={20} />
                            </div>
                            <input 
                                type="text" 
                                placeholder="الاسم الكامل" 
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-4 pr-12 pl-4 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
                            />
                        </div>

                        <div className="relative">
                            <div className="absolute top-1/2 right-4 -translate-y-1/2 text-gray-400">
                                <Phone size={20} />
                            </div>
                            <input 
                                type="tel" 
                                placeholder="رقم الهاتف" 
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-4 pr-12 pl-4 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
                            />
                        </div>

                        <div className="relative">
                            <div className="absolute top-1/2 right-4 -translate-y-1/2 text-gray-400">
                                <LayoutGrid size={20} />
                            </div>
                            <select className="w-full bg-gray-50 border border-gray-200 rounded-xl py-4 pr-12 pl-4 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition appearance-none text-gray-500">
                                <option>اختر نوع الخدمة</option>
                                <option>تصميم مواقع</option>
                                <option>تسويق الكتروني</option>
                                <option>تحسين محركات البحث</option>
                            </select>
                        </div>

                        <div className="grid grid-cols-2 gap-2 mt-4 text-sm font-medium text-gray-600 mb-4">
                            <label className="flex items-center gap-2 cursor-pointer p-2 rounded-lg hover:bg-gray-50">
                                <input type="radio" name="service" className="w-4 h-4 text-primary-600 focus:ring-primary-500 border-gray-300" />
                                <span>تصميم موقع</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer p-2 rounded-lg hover:bg-gray-50">
                                <input type="radio" name="service" className="w-4 h-4 text-primary-600 focus:ring-primary-500 border-gray-300" />
                                <span>سيو وتهيئة</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer p-2 rounded-lg hover:bg-gray-50">
                                <input type="radio" name="service" className="w-4 h-4 text-primary-600 focus:ring-primary-500 border-gray-300" />
                                <span>تسويق</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer p-2 rounded-lg hover:bg-gray-50">
                                <input type="radio" name="service" className="w-4 h-4 text-primary-600 focus:ring-primary-500 border-gray-300" />
                                <span>إعلانات</span>
                            </label>
                        </div>

                        <button type="button" className="w-full bg-gray-900 text-white font-bold py-4 rounded-xl hover:bg-gray-800 transition flex items-center justify-center gap-2 shadow-lg">
                            <span>إرسال الطلب</span>
                            <ArrowLeft size={20} />
                        </button>
                    </form>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;