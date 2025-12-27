import React, { useState, useEffect } from 'react';
import { 
  Scissors, 
  MapPin, 
  Menu, 
  X, 
  Star, 
  Clock, 
  Instagram, 
  MessageCircle, 
  Navigation,
  Sparkles,
  Wallet,
  Armchair
} from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Data Constants based on Design Doc
  const WHATSAPP_LINK = "https://wa.me/6281378865995?text=Halo%20Sultan's%20Barbershop,%20saya%20ingin%20reservasi";
  const MAPS_LINK = "https://maps.app.goo.gl/HVQjR7Vjt8zGYUaS8";
  
  // Updated Images - Using generated AI image for Hero and reliable Unsplash IDs for Gallery
  const HERO_IMAGE = "http://googleusercontent.com/image_generation_content/0"; 
  
  const GALLERY_IMAGES = [
    "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=2074", // Interior Classic
    "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&q=80&w=2070", // Barber Styling
    "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&q=80&w=2070", // Barber Chair (Updated)
    "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=2070", // Tools/Clippers
    "https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&q=80&w=2070", // Shaving Detail (FIXED)
    "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&q=80&w=1976"  // Customer Satisfaction
  ];

  const services = [
    { name: "Premium Haircut", desc: "Potong rambut + Cuci + Styling Pomade + Pijat Ringan.", price: "Mulai Rp 40.000" },
    { name: "Gentlemen's Facial", desc: "Pembersihan wajah, scrub, masker khusus pria.", price: "Mulai Rp 50.000" },
    { name: "Shaving & Grooming", desc: "Cukur kumis/jenggot rapi dengan handuk hangat.", price: "Mulai Rp 20.000" },
    { name: "Kids Haircut", desc: "Potongan rapi dan sabar untuk anak-anak.", price: "Mulai Rp 35.000" }
  ];

  const reviews = [
    { name: "Rezka Putriyani", text: "Tempat skincare buat para cowo terkeren di Pekanbaru. Dan kualitas alat serta produknya gak usah diraguin lagi.", rating: 5 },
    { name: "Bayu Tamara Hasibuan", text: "Pelayanan sangat memuaskan. Potongan juga rapi dan yang paling penting harga bersahabat buat dompet mahasiswa khususnya.", rating: 5 },
    { name: "Wilda Ramadhani", text: "Tempatnya nyaman, bersih serta pelayanan yang baik. Cabang kedua dengan kualitas yang semakin baik.", rating: 5 }
  ];

  const faqs = [
    { q: "Jam berapa Sultan's Barbershop buka?", a: "Kami buka setiap hari hingga pukul 22.00 WIB." },
    { q: "Apakah harus booking dulu?", a: "Anda bisa langsung datang (walk-in), namun kami sarankan booking via WhatsApp agar tidak antre." },
    { q: "Apakah melayani potong rambut anak?", a: "Ya, kapster kami berpengalaman menangani potongan rambut anak-anak." },
    { q: "Selain potong rambut, ada layanan apa?", a: "Kami memiliki layanan unggulan skincare/facial khusus pria, shaving, dan styling pomade." }
  ];

  const scrollToSection = (id) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="font-sans text-gray-800 bg-[#F9F9F9] min-h-screen relative pb-16 md:pb-0">
      
      {/* A. HEADER */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-neutral-900 shadow-lg py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#D4AF37] rounded-full flex items-center justify-center text-black font-bold">
              <Scissors size={20} />
            </div>
            <span className="text-white font-bold text-lg md:text-xl tracking-wide uppercase">Sultan's <span className="text-[#D4AF37]">Paus</span></span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {['Beranda', 'Layanan', 'Ulasan', 'Lokasi', 'FAQ'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-gray-300 hover:text-[#D4AF37] text-sm font-medium uppercase tracking-wider transition-colors"
              >
                {item}
              </button>
            ))}
            <a 
              href={WHATSAPP_LINK} 
              target="_blank" 
              rel="noreferrer"
              className="bg-[#D4AF37] text-black px-5 py-2 rounded-lg font-bold text-sm hover:bg-yellow-500 transition-colors"
            >
              Reservasi via WA
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-neutral-900 shadow-xl border-t border-neutral-800 animate-fadeIn">
            <div className="flex flex-col p-4 gap-4">
              {['Beranda', 'Layanan', 'Ulasan', 'Lokasi', 'FAQ'].map((item) => (
                <button 
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-left text-gray-300 hover:text-[#D4AF37] py-2 border-b border-neutral-800"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* B. HERO SECTION */}
      <section id="beranda" className="relative h-screen min-h-[600px] flex items-center justify-center bg-black overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={HERO_IMAGE} 
            alt="Sultan's Barbershop Interior" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/30"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <div className="inline-block px-3 py-1 border border-[#D4AF37] text-[#D4AF37] rounded-full text-xs font-bold tracking-widest mb-4 uppercase bg-black/50 backdrop-blur-sm">
            Pekanbaru's Finest Grooming
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
            Tampil Percaya Diri dengan <br/>
            <span className="text-[#D4AF37]">Potongan Premium</span>
          </h1>
          <p className="text-gray-200 text-lg md:text-xl mb-8 max-w-2xl mx-auto font-light drop-shadow-md">
            Solusi grooming lengkap pria mulai dari potong rambut hingga perawatan wajah (skincare). Lokasi strategis di Jl. Paus Ujung.
          </p>
          
          <div className="flex items-center justify-center gap-2 mb-8 bg-black/40 p-2 rounded-lg inline-flex mx-auto backdrop-blur-sm">
             <div className="flex text-[#D4AF37]">
               {[1,2,3,4,5].map(i => <Star key={i} size={20} fill="#D4AF37" />)}
             </div>
             <span className="text-white font-medium">4.8/5.0 (88 Ulasan Google)</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="bg-[#D4AF37] text-black px-8 py-3 rounded-lg font-bold hover:bg-yellow-500 transition-transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg shadow-yellow-900/20"
            >
              <MessageCircle size={20} />
              Chat WhatsApp
            </a>
            <a 
              href={MAPS_LINK}
              target="_blank"
              rel="noreferrer"
              className="border-2 border-[#D4AF37] text-[#D4AF37] bg-black/30 backdrop-blur-sm px-8 py-3 rounded-lg font-bold hover:bg-[#D4AF37] hover:text-black transition-colors flex items-center justify-center gap-2"
            >
              <MapPin size={20} />
              Lihat Lokasi
            </a>
          </div>
        </div>
      </section>

      {/* C. HIGHLIGHTS */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#1A1A1A] mb-4">Kenapa Harus ke Sultan's?</h2>
            <div className="w-20 h-1 bg-[#D4AF37] mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: <Sparkles size={40} />, 
                title: "Spesialis Skincare Pria", 
                desc: "Tidak hanya potong rambut, kami menyediakan perawatan wajah khusus cowok agar kulit lebih bersih dan segar." 
              },
              { 
                icon: <Wallet size={40} />, 
                title: "Harga Bersahabat", 
                desc: "Layanan kualitas sultan dengan harga yang tetap ramah di kantong, cocok untuk pelajar dan mahasiswa." 
              },
              { 
                icon: <Armchair size={40} />, 
                title: "Tempat Nyaman", 
                desc: "Nikmati suasana barbershop yang bersih, ber-AC, dan pelayanan ramah yang bikin betah." 
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-[#F9F9F9] p-8 rounded-2xl hover:shadow-lg transition-shadow border border-gray-100 text-center group">
                <div className="w-20 h-20 mx-auto bg-black rounded-full flex items-center justify-center text-[#D4AF37] mb-6 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-[#1A1A1A]">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D. LAYANAN */}
      <section id="layanan" className="py-16 md:py-24 bg-[#1A1A1A] text-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4 text-white">Menu Perawatan</h2>
            <p className="text-gray-400">Pilih paket grooming terbaik untuk penampilanmu</p>
          </div>

          <div className="space-y-4">
            {services.map((service, idx) => (
              <div key={idx} className="flex flex-col md:flex-row justify-between items-start md:items-center p-6 border-b border-gray-800 hover:bg-gray-900 transition-colors rounded-lg">
                <div className="mb-4 md:mb-0">
                  <h3 className="text-xl font-bold text-[#D4AF37] mb-1">{service.name}</h3>
                  <p className="text-gray-400 text-sm">{service.desc}</p>
                </div>
                <div className="text-right w-full md:w-auto">
                  <span className="block text-xl font-bold text-white">{service.price}</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <a href={WHATSAPP_LINK} className="text-[#D4AF37] hover:text-white text-sm font-semibold flex items-center justify-center gap-2">
              Ingin lihat daftar harga lengkap? Hubungi Admin <Navigation size={14}/>
            </a>
          </div>
        </div>
      </section>

      {/* E. GALERI */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#1A1A1A] mb-8 text-center">Galeri Sultan</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {GALLERY_IMAGES.map((src, i) => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden group relative bg-gray-200">
                <img 
                  src={src} 
                  alt={`Galeri Sultan's Barbershop ${i+1}`} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. ULASAN */}
      <section id="ulasan" className="py-16 md:py-24 bg-[#F9F9F9]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#1A1A1A] mb-4">Kata Mereka</h2>
            <p className="text-gray-600">Berdasarkan ulasan asli di Google Maps</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((review, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col h-full border-t-4 border-[#D4AF37]">
                <div className="flex text-[#D4AF37] mb-4">
                  {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} fill="#D4AF37" />)}
                </div>
                <p className="text-gray-600 italic mb-6 flex-grow">"{review.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-500">
                    {review.name.charAt(0)}
                  </div>
                  <span className="font-bold text-[#1A1A1A]">{review.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* G. LOKASI */}
      <section id="lokasi" className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row gap-12 items-center">
          <div className="w-full md:w-1/2">
             <h2 className="text-3xl font-bold text-[#1A1A1A] mb-6">Lokasi Kami</h2>
             <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-[#D4AF37] p-2 rounded-lg text-black mt-1">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Alamat</h3>
                    <p className="text-gray-600">Jl. Paus Ujung No.124 E, Tengkerang Bar., Kec. Marpoyan Damai, Kota Pekanbaru, Riau 28125</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#D4AF37] p-2 rounded-lg text-black mt-1">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Jam Operasional</h3>
                    <p className="text-gray-600">Buka setiap hari: 09.00 - 22.00 WIB</p>
                  </div>
                </div>

                <a 
                  href={MAPS_LINK} 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-block bg-[#1A1A1A] text-white px-8 py-3 rounded-lg font-bold mt-4 hover:bg-gray-800 transition-colors"
                >
                  Buka di Google Maps
                </a>
             </div>
          </div>
          
          <div className="w-full md:w-1/2 h-[400px] rounded-2xl overflow-hidden shadow-lg bg-gray-200">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.658793092289!2d101.4287513!3d0.4947918!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31d5aec116040001%3A0xf6702c2f21156828!2sSultan's%20Premium%20Barbershop%20Paus!5e0!3m2!1sen!2sid!4v1714200000000!5m2!1sen!2sid" 
              width="100%" 
              height="100%" 
              style={{border:0}} 
              allowFullScreen="" 
              loading="lazy" 
              title="Map Lokasi"
            ></iframe>
          </div>
        </div>
      </section>

      {/* H. FAQ */}
      <section id="faq" className="py-16 bg-[#F9F9F9]">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#1A1A1A] mb-8 text-center">Tanya Jawab (FAQ)</h2>
          <div className="space-y-4">
            {faqs.map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="font-bold text-lg mb-2 text-[#1A1A1A] flex items-center gap-2">
                  <span className="text-[#D4AF37]">Q:</span> {item.q}
                </h3>
                <p className="text-gray-600 pl-6">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* I. FOOTER */}
      <footer className="bg-[#1A1A1A] text-white py-12 border-t border-gray-800 pb-24 md:pb-12">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <div>
             <h2 className="text-2xl font-bold tracking-wider mb-2">SULTAN'S <span className="text-[#D4AF37]">PAUS</span></h2>
             <p className="text-gray-400 text-sm">Pekanbaru's Finest Grooming Destination.</p>
          </div>
          <div className="flex gap-6">
             <a href="#" className="hover:text-[#D4AF37] transition-colors"><Instagram /></a>
             <a href={WHATSAPP_LINK} className="hover:text-[#D4AF37] transition-colors"><MessageCircle /></a>
             <a href={MAPS_LINK} className="hover:text-[#D4AF37] transition-colors"><MapPin /></a>
          </div>
          <div className="text-gray-500 text-sm">
            © 2024 Sultan's Premium Barbershop.
          </div>
        </div>
      </footer>

      {/* MOBILE STICKY BOTTOM BAR */}
      <div className="md:hidden fixed bottom-0 left-0 w-full z-50 flex shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
        <a 
          href={MAPS_LINK} 
          target="_blank" 
          rel="noreferrer"
          className="w-1/2 bg-white text-gray-800 py-4 flex items-center justify-center gap-2 font-bold border-t border-gray-200 active:bg-gray-100"
        >
          <MapPin size={20} /> Petunjuk Arah
        </a>
        <a 
          href={WHATSAPP_LINK} 
          target="_blank" 
          rel="noreferrer"
          className="w-1/2 bg-[#25D366] text-white py-4 flex items-center justify-center gap-2 font-bold active:bg-green-600"
        >
          <MessageCircle size={20} /> Booking WA
        </a>
      </div>

    </div>
  );
};

export default App;
