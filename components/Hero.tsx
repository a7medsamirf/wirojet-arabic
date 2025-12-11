import React from 'react';
import { Play, ArrowLeft } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 to-white pt-10 pb-20 md:pt-20 md:pb-32">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-purple-200 rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary-200 rounded-full blur-3xl opacity-30 translate-y-1/3 -translate-x-1/3"></div>

      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Text Content */}
        <div className="text-right space-y-6">
          <div className="inline-block bg-gray-900 text-white px-4 py-1.5 rounded-full text-sm font-medium mb-2 shadow-lg shadow-gray-300">
            نمو الأعمال والاستثمار
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            <span className="text-primary-600">وايروجيت،</span> <br/>
            وكالة التسويق الرقمي المتكاملة
          </h1>
          
          <p className="text-gray-500 text-lg md:text-xl leading-relaxed max-w-lg ml-auto">
            نساعدك في بناء حضور رقمي قوي من خلال حلول تسويقية مبتكرة وتصاميم عصرية تناسب تطلعات عملائك وتزيد من مبيعاتك.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-lg shadow-primary-200 flex items-center gap-2 transition transform hover:-translate-y-1">
              <span>خدماتنا</span>
              <ArrowLeft size={20} />
            </button>
            
            <button className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 px-8 py-4 rounded-2xl font-bold text-lg shadow-sm flex items-center gap-2 transition transform hover:-translate-y-1">
              <Play size={20} className="fill-current text-secondary-500" />
              <span>فيديو تعريفي</span>
            </button>
          </div>
        </div>

        {/* Image/Illustration */}
        <div className="relative">
          <div className="relative z-10 animate-float">
             {/* Using a placeholder that resembles 3D rocket/illustration */}
            <img 
              src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop" 
              alt="Digital Marketing Rocket" 
              className="w-full max-w-lg mx-auto object-cover rounded-3xl shadow-2xl transform rotate-3 hover:rotate-0 transition duration-500"
            />
            {/* Overlay icons to mimic the floating elements in original design */}
            <div className="absolute -top-10 -right-10 bg-white p-4 rounded-2xl shadow-xl animate-bounce-slow hidden md:block">
              <span className="text-4xl">🚀</span>
            </div>
            <div className="absolute bottom-10 -left-10 bg-white p-4 rounded-2xl shadow-xl animate-bounce-slow delay-700 hidden md:block">
              <span className="text-4xl">🎯</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;