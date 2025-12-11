import React from 'react';
import { Star } from 'lucide-react';
import { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "علي الأحمد",
    role: "مدير تسويق - شركة صبا فيجن",
    content: "تجربة رائعة مع فريق وايروجيت. الاحترافية في العمل والالتزام بالمواعيد هو ما يميزهم. ساعدونا في زيادة مبيعاتنا بنسبة 200% خلال 6 أشهر.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 5
  },
  {
    id: 2,
    name: "سارة خالد",
    role: "صاحبة متجر إلكتروني",
    content: "التصميم الذي قدموه لمتجري كان مذهلاً. سهولة الاستخدام وتجربة المستخدم كانت أولويتهم، وهذا انعكس إيجابياً على رضاء عملائي.",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 5
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            لماذا يثق العملاء في <span className="text-primary-600 relative inline-block">
              وايروجيت
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-secondary-400 opacity-50" viewBox="0 0 100 10" preserveAspectRatio="none">
                 <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
              </svg>
            </span>؟
          </h2>
          <p className="text-gray-500">نحن لا نقدم مجرد خدمات، بل نبني شراكات نجاح طويلة الأمد مع عملائنا من خلال النتائج الحقيقية.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-gray-50 p-8 md:p-10 rounded-[2rem] relative border border-gray-100 hover:border-primary-100 transition duration-300">
               <div className="absolute top-8 left-8 text-primary-200">
                  <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z" />
                  </svg>
               </div>
               
               <div className="flex gap-1 mb-6 text-secondary-500">
                  {[...Array(testimonial.rating)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
               </div>

               <p className="text-gray-600 text-lg leading-relaxed mb-8 relative z-10">"{testimonial.content}"</p>

               <div className="flex items-center gap-4">
                  <img src={testimonial.avatar} alt={testimonial.name} className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md" />
                  <div>
                     <h4 className="font-bold text-gray-900 text-lg">{testimonial.name}</h4>
                     <p className="text-primary-600 text-sm font-medium">{testimonial.role}</p>
                  </div>
               </div>
            </div>
          ))}
        </div>
        
        {/* Navigation Dots (Visual Only) */}
        <div className="flex justify-center gap-2 mt-12">
           <button className="w-3 h-3 rounded-full bg-primary-600"></button>
           <button className="w-3 h-3 rounded-full bg-gray-300 hover:bg-primary-400 transition"></button>
           <button className="w-3 h-3 rounded-full bg-gray-300 hover:bg-primary-400 transition"></button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;