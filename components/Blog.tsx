import React from 'react';
import { Clock, ArrowLeft } from 'lucide-react';
import { BlogPost } from '../types';

const posts: BlogPost[] = [
  {
    id: 1,
    title: "نكات ذهبية لزيادة مبيعات متجرك الإلكتروني",
    date: "٢٤ ديسمبر ٢٠٢٣",
    readTime: "١٠ دقائق",
    category: "تجارة إلكترونية",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "أفضل استراتيجيات تحسين محركات البحث لعام 2024",
    date: "٢٠ ديسمبر ٢٠٢٣",
    readTime: "١٥ دقيقة",
    category: "SEO",
    image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "كيف تبني هوية بصرية قوية لشركتك الناشئة",
    date: "١٥ ديسمبر ٢٠٢٣",
    readTime: "٨ دقائق",
    category: "تصميم",
    image: "https://images.unsplash.com/photo-1626785774573-4b799314346d?q=80&w=600&auto=format&fit=crop"
  }
];

const Blog: React.FC = () => {
  return (
    <section id="blog" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
            <div>
                <span className="text-secondary-500 font-bold uppercase tracking-wider">المدونة</span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2">مقالاتنا الأخيرة</h2>
            </div>
            <a href="#" className="hidden md:flex items-center gap-2 text-gray-600 hover:text-primary-600 font-bold transition">
                <span>مشاهدة الكل</span>
                <ArrowLeft size={20} />
            </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
                <div key={post.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
                    <div className="relative h-60 overflow-hidden">
                        <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg text-xs font-bold text-primary-700">
                            {post.category}
                        </div>
                        <div className="absolute bottom-4 left-4 bg-primary-600 rounded-full p-2 text-white transform translate-y-12 group-hover:translate-y-0 transition-transform duration-300">
                            <ArrowLeft size={20} />
                        </div>
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-3 leading-snug group-hover:text-primary-600 transition-colors">
                            {post.title}
                        </h3>
                        <div className="flex items-center justify-between text-gray-400 text-sm mt-4 pt-4 border-t border-gray-100">
                            <span>{post.date}</span>
                            <div className="flex items-center gap-1">
                                <Clock size={14} />
                                <span>{post.readTime}</span>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
            <a href="#" className="inline-flex items-center gap-2 text-primary-600 font-bold">
                <span>مشاهدة كل المقالات</span>
                <ArrowLeft size={20} />
            </a>
        </div>
      </div>
    </section>
  );
};

export default Blog;