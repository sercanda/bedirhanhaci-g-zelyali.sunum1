
import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  ArrowRight, 
  MapPin, 
  Maximize, 
  FileCheck, 
  TrendingUp, 
  Check, 
  Phone,
  Building,
  Waves,
  Navigation,
  MessageCircle,
  Instagram,
  Globe,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Camera
} from 'lucide-react';

// --- Workaround for framer-motion type errors ---
const MotionDiv = motion.div as any;
const MotionH1 = motion.h1 as any;
const MotionP = motion.p as any;
const MotionImg = motion.img as any;

// --- Components ---

const Reveal = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <MotionDiv
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-10%" }}
    transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </MotionDiv>
);

const Button = ({ children, variant = 'primary', className = '', onClick, icon }: any) => {
  const baseStyle = "px-8 py-4 text-sm tracking-widest uppercase font-bold transition-all duration-300 flex items-center justify-center gap-2 rounded-full";
  const variants = {
    primary: "bg-[#1a1a1a] text-white hover:bg-[#333] border border-[#1a1a1a] shadow-lg hover:shadow-xl",
    outline: "bg-transparent border border-[#1a1a1a] text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white",
    gold: "bg-[#C5A059] text-white hover:bg-[#b08d4b] border border-[#C5A059] shadow-[#C5A059]/30 shadow-lg",
    whatsapp: "bg-[#25D366] text-white hover:bg-[#128C7E] border border-[#25D366] shadow-green-500/30 shadow-lg",
    white: "bg-white text-black hover:bg-gray-100 border border-white"
  };

  return (
    <button onClick={onClick} className={`${baseStyle} ${variants[variant as keyof typeof variants]} ${className}`}>
      {children}
      {icon}
    </button>
  );
};

const SectionHeading = ({ title, subtitle, light = false }: { title: string, subtitle?: string, light?: boolean }) => (
  <Reveal className={`mb-16 text-center ${light ? 'text-white' : 'text-[#1a1a1a]'}`}>
    <span className={`inline-block py-1 px-3 rounded-full text-[10px] font-bold tracking-[0.3em] uppercase mb-4 border ${light ? 'border-white/20 bg-white/5 text-gray-300' : 'border-black/10 bg-black/5 text-gray-500'}`}>
      {subtitle}
    </span>
    <h2 className="text-4xl md:text-6xl font-serif mb-6 leading-tight">{title}</h2>
    <div className={`w-12 h-1 mx-auto rounded-full ${light ? 'bg-[#C5A059]' : 'bg-[#1a1a1a]'}`} />
  </Reveal>
);

// --- Sections ---

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-[#0a0a0a] text-white">
      <MotionDiv style={{ y: y1 }} className="absolute inset-0 z-0">
        <img 
          src="https://i.hizliresim.com/b4vqmka.jpeg" 
          alt="Atakum Portfolio Hero" 
          className="w-full h-full object-cover opacity-60 scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/20 to-transparent" />
        <div className="absolute inset-0 bg-black/20" />
      </MotionDiv>

      <MotionDiv 
        style={{ opacity }}
        initial="hidden"
        animate="visible"
        className="relative z-10 container mx-auto px-6 text-center max-w-5xl mt-20"
      >
        <MotionDiv 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8 flex justify-center"
        >
          <div className="flex items-center gap-3 px-6 py-2 border border-[#C5A059]/50 bg-black/40 backdrop-blur-xl rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#C5A059] animate-pulse" />
            <span className="text-xs tracking-[0.2em] uppercase text-[#C5A059] font-bold">
              Premium Portföy
            </span>
          </div>
        </MotionDiv>
        
        <MotionH1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif leading-[1] mb-8 tracking-tight"
        >
          Atakum'un <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C5A059] to-[#F3E5AB]">Altın Oranı</span>
        </MotionH1>
        
        <MotionP 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-300 mb-12 max-w-2xl mx-auto font-light leading-relaxed"
        >
          Güzelyalı Mahallesi'nde, sahil ile bulvar arasında sıkışmış, <span className="text-white font-medium">3 Kat İmarlı</span> nadir kalan son arsa parseli.
        </MotionP>
      </MotionDiv>

      <MotionDiv 
        style={{ opacity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 cursor-pointer z-20 group"
        onClick={() => document.getElementById('stats')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-white/50 group-hover:text-[#C5A059]">Keşfet</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-[#C5A059] to-transparent animate-pulse" />
      </MotionDiv>
    </section>
  );
};

const Snapshot = () => {
  const stats = [
    { label: "Arsa Alanı", value: "159 m²", sub: "Tam Müstakil", icon: <Maximize className="w-6 h-6" /> },
    { label: "İmar Durumu", value: "3 Kat", sub: "Konut İmarlı", icon: <Building className="w-6 h-6" /> },
    { label: "Konum", value: "Sahil Hattı", sub: "Denize 150m", icon: <Waves className="w-6 h-6" /> },
    { label: "Hukuki Durum", value: "Satışa Hazır", sub: "Tek Tapu", icon: <FileCheck className="w-6 h-6" /> },
  ];

  return (
    <section id="stats" className="relative z-20 -mt-24 px-4">
      <div className="container mx-auto max-w-7xl">
        <Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, idx) => (
              <div key={idx} className="bg-white/90 backdrop-blur-md p-8 md:p-10 shadow-2xl rounded-2xl border border-white/20 hover:transform hover:-translate-y-2 transition-all duration-300 group">
                <div className="mb-6 text-[#1a1a1a] flex justify-between items-start">
                  <div className="p-3 bg-gray-100 rounded-2xl group-hover:bg-[#C5A059] group-hover:text-white transition-colors duration-300">
                    {stat.icon}
                  </div>
                </div>
                <div className="text-3xl md:text-4xl font-serif text-[#1a1a1a] font-medium mb-2">{stat.value}</div>
                <div className="text-xs font-bold tracking-widest uppercase text-gray-500 mb-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

const StructuralEfficiency = () => (
  <section className="py-24 bg-gray-50 border-t border-gray-200">
    <div className="container mx-auto px-6 max-w-4xl">
      <Reveal>
        <div className="text-center mb-12">
           <span className="inline-block py-1 px-3 rounded-full text-[10px] font-bold tracking-[0.3em] uppercase mb-4 border border-black/10 bg-black/5 text-gray-500">
             Teknik Analiz
           </span>
           <h2 className="text-3xl md:text-4xl font-serif mb-6 text-[#1a1a1a]">Kat Alanı & Yapısal Verimlilik</h2>
           <div className="w-12 h-1 mx-auto rounded-full bg-[#C5A059]" />
        </div>
        
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100">
           <p className="text-lg text-gray-600 leading-relaxed mb-8 text-center">
             Binanın kullanım alanını maksimize etmek için plan optimizasyonu yapılmıştır. İmar yönetmeliğinin izin verdiği <strong>%15 çıkma payı (konsol)</strong> hakkı kullanılarak, zemin katta <strong>79 m²</strong> olan taban oturumu, üst katlarda <strong>91 m²</strong>'ye çıkarılmaktadır.
           </p>
           
           <div className="grid md:grid-cols-2 gap-6 mb-8">
             {[
               { title: "Akıllı Genişleme", value: "+12 m²", desc: "Yasal çıkmalar sayesinde üst katlarda 12 m² ekstra premium kullanım alanı." },
               { title: "Optimize Taban", value: "79 m² → 91 m²", desc: "Zemin kat bahçe için kompakt tutulurken, yaşam alanları genişletilmiştir." },
               { title: "Maliyet Etkinliği", value: "Yüksek ROI", desc: "Yapısal konsollar kullanılarak birim m² başına düşen arsa maliyeti azaltılmıştır." },
               { title: "İmar Uyumluluğu", value: "%100 Yasal", desc: "Yönetmeliklere tam uygun projelendirme ile güvenli tapu değeri." }
             ].map((item, i) => (
               <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                  <div className="p-2 bg-[#1a1a1a] text-white rounded-lg mt-1 shrink-0">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1a1a1a] mb-1">{item.title}</h4>
                    <div className="text-[#C5A059] font-serif font-bold text-sm mb-1">{item.value}</div>
                    <p className="text-xs text-gray-500 leading-snug">{item.desc}</p>
                  </div>
               </div>
             ))}
           </div>

           <div className="bg-[#1a1a1a] text-white p-6 md:p-8 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#C5A059] blur-[80px] opacity-20 pointer-events-none" />
              <h4 className="relative z-10 font-serif text-xl mb-3">Yatırımcı İçin Neden Önemli?</h4>
              <p className="relative z-10 text-gray-300 font-light text-sm leading-relaxed">
                Bu yapısal verimlilik, yatırım geri dönüşünüzü doğrudan etkiler. Üst katları yasal olarak genişleterek, ek arsa satın almadan, havadan "satılabilir" veya "kiralanabilir" ekstra metrekare yaratmış olursunuz.
              </p>
           </div>
        </div>
      </Reveal>
    </div>
  </section>
);

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  const categories = [
    { id: 'exterior', label: 'Dış Görünüm', cover: 'https://i.hizliresim.com/3p4rw83.jpeg' },
    { id: 'interior', label: 'İç Mekan', cover: 'https://i.hizliresim.com/9tvg78q.jpeg' },
    { id: 'land', label: 'Bahçe & Arsa', cover: 'https://i.hizliresim.com/pjtw52l.jpeg' },
    { id: 'surroundings', label: 'Çevre & Konum', cover: 'https://i.hizliresim.com/jvuqtzk.jpeg' },
  ];

  const images: Record<string, string[]> = {
    exterior: ['https://i.hizliresim.com/3p4rw83.jpeg', 'https://i.hizliresim.com/b4vqmka.jpeg', 'https://i.hizliresim.com/7n4dbo0.jpeg', 'https://i.hizliresim.com/1yfurp9.jpeg', 'https://i.hizliresim.com/8hzvlgz.jpeg', 'https://i.hizliresim.com/hphlwoc.jpeg', 'https://i.hizliresim.com/i8h7io7.jpeg', 'https://i.hizliresim.com/c7wqvoq.jpeg'],
    interior: ['https://i.hizliresim.com/9tvg78q.jpeg', 'https://i.hizliresim.com/cxoa1ko.jpeg', 'https://i.hizliresim.com/fblqfst.jpeg', 'https://i.hizliresim.com/105dgac.jpeg', 'https://i.hizliresim.com/rbf4j4a.jpeg', 'https://i.hizliresim.com/hthq4t4.jpeg', 'https://i.hizliresim.com/ielstn4.jpeg', 'https://i.hizliresim.com/t251ehq.jpeg'],
    land: ['https://i.hizliresim.com/pjtw52l.jpeg', 'https://i.hizliresim.com/hphlwoc.jpeg', 'https://i.hizliresim.com/b4vqmka.jpeg', 'https://i.hizliresim.com/i8h7io7.jpeg', 'https://i.hizliresim.com/c7wqvoq.jpeg'],
    surroundings: ['https://i.hizliresim.com/jvuqtzk.jpeg', 'https://i.hizliresim.com/7h7v4sk.jpeg', 'https://i.hizliresim.com/d2p456g.jpeg', 'https://i.hizliresim.com/kq6dy9k.jpeg']
  };

  const openCategory = (id: string) => {
    setActiveCategory(id);
    setCurrentImgIndex(0);
    document.body.style.overflow = 'hidden';
  };

  const closeCategory = () => {
    setActiveCategory(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <section id="gallery" className="py-32 relative bg-white">
      <div className="container mx-auto px-6">
        <SectionHeading title="Görsel Portföy" subtitle="Detaylı Mülk İncelemesi" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Reveal key={cat.id}>
              <div 
                onClick={() => openCategory(cat.id)}
                className="group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer shadow-xl hover:-translate-y-2 transition-all duration-500"
              >
                <img src={cat.cover} alt={cat.label} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                  <div className="flex items-center gap-3 mb-2 text-[#C5A059]">
                    <Camera className="w-4 h-4" />
                    <span className="text-[10px] uppercase tracking-widest font-bold">Kategori</span>
                  </div>
                  <h3 className="text-2xl font-serif text-white mb-4">{cat.label}</h3>
                  <div className="flex items-center gap-2 text-white/60 text-xs font-bold uppercase tracking-widest group-hover:text-[#C5A059] transition-colors">
                    Galeriyi Aç <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeCategory && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black backdrop-blur-2xl flex flex-col"
          >
            <div className="flex items-center justify-between p-6 md:p-10 text-white z-10">
              <div>
                <h4 className="text-2xl font-serif">{categories.find(c => c.id === activeCategory)?.label}</h4>
                <p className="text-xs text-white/40 uppercase tracking-widest mt-1">Görsel Sunum Modu</p>
              </div>
              <button onClick={closeCategory} className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 relative flex items-center overflow-hidden">
               {/* Yatay Kaydırılabilir Şerit */}
               <div className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide gap-8 px-10 md:px-20 w-full">
                  {images[activeCategory].map((src, idx) => (
                    <div key={idx} className="flex-shrink-0 w-[85vw] md:w-[60vw] h-[60vh] md:h-[70vh] snap-center rounded-3xl overflow-hidden shadow-2xl relative group">
                        <img src={src} className="w-full h-full object-cover" />
                        <div className="absolute bottom-6 left-6 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full text-white/60 text-[10px] uppercase tracking-widest">
                          Görsel {idx + 1} / {images[activeCategory].length}
                        </div>
                    </div>
                  ))}
               </div>
               
               <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-4 text-white/40 text-xs uppercase tracking-[0.3em]">
                 <