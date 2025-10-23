import { useState, useEffect } from 'react';
import { Menu, X, ShoppingCart, Info, ChevronDown, Zap, Shield, Rocket, Sparkles, Globe, Lock, Cpu, Network, Database, Cloud, Users, Star, Award, TrendingUp, Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  description: string;
  icon: any;
  features: string[];
}

const products: Product[] = [
  {
    id: 1,
    name: 'Custom Setup',
    description: 'Tamamen özelleştirilmiş sistem kurulumu ve optimizasyonu. İhtiyaçlarınıza özel hazırlanan yapılandırmalar.',
    icon: Cpu,
    features: ['Özel yapılandırma', 'Hızlı kurulum', 'Memnuniyet', 'Garanti']
  },
  {
    id: 2,
    name: 'Tear Client',
    description: 'Ultra gelişmiş ve stabil ağ manipülasyon ve sekmeme hilesi',
    icon: Rocket,
    features: ['Düşük gecikme', 'FPS boost', 'Anti-cheat koruması', 'Otomatik güncelleme']
  },
  {
    id: 3,
    name: 'X-Method',
    description: 'İnternet bağlantınızı olağanüstü şekilde optimize eden devrim niteliğinde teknoloji. Gecikmeyi azaltır, hızı artırır.',
    icon: Zap,
    features: ['Ping optimizasyonu', 'Bant genişliği iyileştirme', 'Akıllı yönlendirme', 'Gerçek zamanlı analiz']
  },
  {
    id: 6,
    name: 'Proud-Tweaker',
    description: 'Ağ bağlantınızı minecraft sonoyuncu ve craftrise için en iyi hale getirir..',
    icon: Network,
    features: ['En az sekme', 'En iyi hit reg', 'Önceliklendirme', 'Bant genişliği kontrolü']
  },
  {
    id: 8,
    name: 'FPS Tweaks',
    description: 'Sistem performansını maksimuma çıkaran güçlendirici. Anında hissedilir fark.',
    icon: Sparkles,
    features: ['Gpu Tweaks', 'CPU Tweaks', 'Ram Tweaks', 'Startup Tweaks']
  },
  {
    id: 9,
    name: 'Global Connect',
    description: 'Dünya çapında sunucularla bağlantı kurun. En yakın ve en hızlı rotayı otomatik seçer.',
    icon: Globe,
    features: ['50+ ülkede sunucu', 'Otomatik sunucu seçimi', 'Düşük ping garantisi', 'Coğrafi erişim']
  },
  {
    id: 10,
    name: 'Data Center',
    description: 'Kişisel veri merkeziniz. Güçlü altyapı ve yönetim araçları.',
    icon: Database,
    features: ['Yüksek uptime', 'Yük dengeleme', 'Veri analizi', 'API erişimi']
  }
];

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [expandedProduct, setExpandedProduct] = useState<number | null>(null);
  const [scrollY, setScrollY] = useState(0);
  const [glitchText, setGlitchText] = useState('569');

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`569';
    const originalText = '569';
    let interval: NodeJS.Timeout;

    const startGlitch = () => {
      let iterations = 0;
      interval = setInterval(() => {
        setGlitchText(current => {
          if (iterations < 8) {
            return current.split('').map(() =>
              glitchChars[Math.floor(Math.random() * glitchChars.length)]
            ).join('');
          } else if (iterations < 12) {
            return originalText.split('').map((char, index) =>
              Math.random() > 0.5 ? char : glitchChars[Math.floor(Math.random() * glitchChars.length)]
            ).join('');
          } else {
            return originalText;
          }
        });
        iterations++;
        if (iterations >= 15) {
          clearInterval(interval);
          setTimeout(startGlitch, 3000);
        }
      }, 80);
    };

    startGlitch();

    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    setIsMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrollY > 50 ? 'bg-slate-900/95 backdrop-blur-glass shadow-lg' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2">
              <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent font-mono">
                {glitchText}
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <button
                onClick={() => scrollToSection('home')}
                className={`transition-colors duration-300 hover:text-cyan-400 ${
                  activeSection === 'home' ? 'text-cyan-400' : ''
                }`}
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('products')}
                className={`transition-colors duration-300 hover:text-cyan-400 ${
                  activeSection === 'products' ? 'text-cyan-400' : ''
                }`}
              >
                Products
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className={`transition-colors duration-300 hover:text-cyan-400 ${
                  activeSection === 'about' ? 'text-cyan-400' : ''
                }`}
              >
                About Us
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className={`transition-colors duration-300 hover:text-cyan-400 ${
                  activeSection === 'contact' ? 'text-cyan-400' : ''
                }`}
              >
                Contact
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-slate-800 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900/98 backdrop-blur-glass border-t border-slate-700">
            <div className="px-4 py-4 space-y-3">
              <button
                onClick={() => scrollToSection('home')}
                className="block w-full text-left py-2 px-4 rounded-lg hover:bg-slate-800 transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('products')}
                className="block w-full text-left py-2 px-4 rounded-lg hover:bg-slate-800 transition-colors"
              >
                Products
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="block w-full text-left py-2 px-4 rounded-lg hover:bg-slate-800 transition-colors"
              >
                About Us
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="block w-full text-left py-2 px-4 rounded-lg hover:bg-slate-800 transition-colors"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated 569 Background */}
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
          <div
            className="text-[40vw] font-black text-cyan-500/20 select-none transition-transform duration-1000 font-mono"
            style={{ transform: `translateY(${scrollY * 0.3}px) scale(${1 + scrollY * 0.0002})` }}
          >
            {glitchText}
          </div>
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-slate-900"></div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pt-20">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-6 animate-fade-in">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent font-mono tracking-wider">
              <span className="inline-block" style={{ textShadow: '0 0 20px rgba(6, 182, 212, 0.5)' }}>{glitchText}</span> Premium
            </span>
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl text-slate-300 mb-12 animate-fade-in animation-delay-200">
            Teknolojinin Geleceği Burada
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in animation-delay-400">
            <button
              onClick={() => scrollToSection('products')}
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-cyan-500/50 transform hover:scale-105 transition-all duration-300"
            >
              Ürünleri Keşfet
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="px-8 py-4 bg-slate-800/50 backdrop-blur-glass rounded-full font-semibold text-lg border border-slate-700 hover:bg-slate-700/50 transform hover:scale-105 transition-all duration-300"
            >
              Hakkımızda
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown size={32} className="text-cyan-400" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 bg-slate-800/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-slate-800/50 backdrop-blur-glass rounded-2xl border border-slate-700 hover:border-cyan-500/50 transition-all duration-300">
              <Users className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
              <div className="text-4xl font-bold text-white mb-2">50K+</div>
              <div className="text-slate-400">Aktif Kullanıcı</div>
            </div>
            <div className="text-center p-6 bg-slate-800/50 backdrop-blur-glass rounded-2xl border border-slate-700 hover:border-cyan-500/50 transition-all duration-300">
              <Star className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
              <div className="text-4xl font-bold text-white mb-2">4.9/5</div>
              <div className="text-slate-400">Müşteri Puanı</div>
            </div>
            <div className="text-center p-6 bg-slate-800/50 backdrop-blur-glass rounded-2xl border border-slate-700 hover:border-cyan-500/50 transition-all duration-300">
              <Award className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
              <div className="text-4xl font-bold text-white mb-2">100+</div>
              <div className="text-slate-400">Ödül</div>
            </div>
            <div className="text-center p-6 bg-slate-800/50 backdrop-blur-glass rounded-2xl border border-slate-700 hover:border-cyan-500/50 transition-all duration-300">
              <TrendingUp className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
              <div className="text-4xl font-bold text-white mb-2">99.9%</div>
              <div className="text-slate-400">Uptime</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Neden Bizi Seçmelisiniz?
            </h2>
            <p className="text-xl text-slate-400">Rakipsiz avantajlar</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-gradient-to-br from-cyan-500/10 to-blue-600/10 rounded-2xl p-8 border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/20">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">Yıldırım Hızı</h3>
              <p className="text-slate-400 leading-relaxed">
                Optimize edilmiş altyapımız sayesinde işlemleriniz anında gerçekleşir. Gecikme sıfıra yakın.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-500/10 to-pink-600/10 rounded-2xl p-8 border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/20">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">Maksimum Güvenlik</h3>
              <p className="text-slate-400 leading-relaxed">
                Askeri seviye şifreleme ve çok katmanlı güvenlik protokolleri ile verileriniz her zaman korunur.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-500/10 to-emerald-600/10 rounded-2xl p-8 border border-green-500/20 hover:border-green-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-green-500/20">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">7/24 Destek</h3>
              <p className="text-slate-400 leading-relaxed">
                Uzman ekibimiz her an yanınızda. Her türlü sorunuza hızlı ve etkili çözümler sunuyoruz.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Ürünlerimiz
            </h2>
            <p className="text-xl text-slate-400">Premium teknoloji çözümleri</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, index) => {
              const Icon = product.icon;
              const isExpanded = expandedProduct === product.id;

              return (
                <div
                  key={product.id}
                  className="group relative bg-slate-800/50 backdrop-blur-glass rounded-2xl p-6 border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10 transform hover:-translate-y-2"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-xl group-hover:from-cyan-500/30 group-hover:to-blue-600/30 transition-all duration-300">
                      <Icon size={32} className="text-cyan-400" />
                    </div>
                    <button
                      onClick={() => setExpandedProduct(isExpanded ? null : product.id)}
                      className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
                    >
                      <ChevronDown
                        size={20}
                        className={`text-slate-400 transition-transform duration-300 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors">
                    {product.name}
                  </h3>

                  <p className="text-slate-400 mb-4 leading-relaxed">
                    {product.description}
                  </p>

                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="pt-4 border-t border-slate-700">
                      <h4 className="text-sm font-semibold text-cyan-400 mb-3">Özellikler:</h4>
                      <ul className="space-y-2">
                        {product.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-sm text-slate-300">
                            <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-2"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <button className="mt-4 w-full py-3 bg-gradient-to-r from-cyan-500/10 to-blue-600/10 border border-cyan-500/30 rounded-xl font-semibold hover:from-cyan-500/20 hover:to-blue-600/20 transition-all duration-300 flex items-center justify-center gap-2 group">
                    <ShoppingCart size={18} className="group-hover:scale-110 transition-transform" />
                    Satın Al
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Müşterilerimiz Ne Diyor?
            </h2>
            <p className="text-xl text-slate-400">Gerçek deneyimler</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-800/50 backdrop-blur-glass rounded-2xl p-8 border border-slate-700 hover:border-cyan-500/50 transition-all duration-300">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                </div>
              </div>
              <p className="text-slate-300 mb-6 leading-relaxed">
                "X-Method ile ping değerlerim yarı yarıya düştü. Oyun deneyimim inanılmaz derecede gelişti. Kesinlikle tavsiye ederim!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                  AY
                </div>
                <div>
                  <div className="font-semibold text-white">Ahmet Yılmaz</div>
                  <div className="text-sm text-slate-400">Pro Gamer</div>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-glass rounded-2xl p-8 border border-slate-700 hover:border-cyan-500/50 transition-all duration-300">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                </div>
              </div>
              <p className="text-slate-300 mb-6 leading-relaxed">
                "Secure Vault sayesinde tüm önemli verilerim güvende. Arayüz çok kullanıcı dostu. Mükemmel bir ürün!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                  ZK
                </div>
                <div>
                  <div className="font-semibold text-white">Zeynep Kaya</div>
                  <div className="text-sm text-slate-400">İş İnsanı</div>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-glass rounded-2xl p-8 border border-slate-700 hover:border-cyan-500/50 transition-all duration-300">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                </div>
              </div>
              <p className="text-slate-300 mb-6 leading-relaxed">
                "Custom Setup ile sistemim artık roket gibi. Destek ekibi çok ilgili ve profesyonel. 5 yıldız az bile!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                  MD
                </div>
                <div>
                  <div className="font-semibold text-white">Mehmet Demir</div>
                  <div className="text-sm text-slate-400">Yazılım Geliştirici</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/30">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Hakkımızda
            </h2>
            <p className="text-xl text-slate-400">Teknolojide yeni standartlar belirliyoruz</p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-glass rounded-3xl p-8 md:p-12 border border-slate-700">
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-cyan-500/20 rounded-xl">
                    <Rocket size={24} className="text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Misyonumuz</h3>
                    <p className="text-slate-400">
                      En son teknolojileri kullanarak kullanıcılarımıza premium deneyim sunmak.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-500/20 rounded-xl">
                    <Sparkles size={24} className="text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Vizyonumuz</h3>
                    <p className="text-slate-400">
                      Teknoloji dünyasında lider marka olmak ve yenilikçi çözümler üretmek.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-purple-500/20 rounded-xl">
                    <Shield size={24} className="text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Güvenilirlik</h3>
                    <p className="text-slate-400">
                      7/24 kesintisiz hizmet ve güvenlik standartlarında asla taviz vermiyoruz.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-green-500/20 rounded-xl">
                    <Info size={24} className="text-green-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Destek</h3>
                    <p className="text-slate-400">
                      Uzman ekibimiz her zaman yanınızda. Sorularınız için buradayız.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center pt-8 border-t border-slate-700">
              <p className="text-lg text-slate-300 leading-relaxed">
                569, yılların deneyimi ve tutkusuyla ortaya çıkmış, teknoloji meraklıları için özel olarak tasarlanmış premium bir platformdur.
                Müşteri memnuniyeti bizim önceliğimizdir.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Sık Sorulan Sorular
            </h2>
            <p className="text-xl text-slate-400">Merak ettikleriniz</p>
          </div>

          <div className="space-y-4">
            <details className="bg-slate-800/50 backdrop-blur-glass rounded-xl border border-slate-700 overflow-hidden group hover:border-cyan-500/50 transition-all duration-300">
              <summary className="cursor-pointer p-6 font-semibold text-lg text-white flex items-center justify-between">
                Ürünleriniz nasıl çalışır?
                <ChevronDown className="w-5 h-5 text-cyan-400 group-open:rotate-180 transition-transform" />
              </summary>
              <div className="px-6 pb-6 text-slate-400 leading-relaxed">
                Tüm ürünlerimiz en son teknolojilerle geliştirilmiştir. Kurulum süreci son derece basittir ve 5 dakika içinde başlayabilirsiniz.
              </div>
            </details>

            <details className="bg-slate-800/50 backdrop-blur-glass rounded-xl border border-slate-700 overflow-hidden group hover:border-cyan-500/50 transition-all duration-300">
              <summary className="cursor-pointer p-6 font-semibold text-lg text-white flex items-center justify-between">
                Ödeme yöntemleriniz nelerdir?
                <ChevronDown className="w-5 h-5 text-cyan-400 group-open:rotate-180 transition-transform" />
              </summary>
              <div className="px-6 pb-6 text-slate-400 leading-relaxed">
                Kredi kartı, banka havalesi ve kripto para ile ödeme kabul ediyoruz. Tüm işlemler SSL ile şifrelenir.
              </div>
            </details>

            <details className="bg-slate-800/50 backdrop-blur-glass rounded-xl border border-slate-700 overflow-hidden group hover:border-cyan-500/50 transition-all duration-300">
              <summary className="cursor-pointer p-6 font-semibold text-lg text-white flex items-center justify-between">
                İade politikanız nasıl?
                <ChevronDown className="w-5 h-5 text-cyan-400 group-open:rotate-180 transition-transform" />
              </summary>
              <div className="px-6 pb-6 text-slate-400 leading-relaxed">
                30 gün içinde koşulsuz iade hakkı sunuyoruz. Memnuniyetiniz bizim için önceliklidir.
              </div>
            </details>

            <details className="bg-slate-800/50 backdrop-blur-glass rounded-xl border border-slate-700 overflow-hidden group hover:border-cyan-500/50 transition-all duration-300">
              <summary className="cursor-pointer p-6 font-semibold text-lg text-white flex items-center justify-between">
                Destek nasıl alırım?
                <ChevronDown className="w-5 h-5 text-cyan-400 group-open:rotate-180 transition-transform" />
              </summary>
              <div className="px-6 pb-6 text-slate-400 leading-relaxed">
                7/24 canlı destek hattımız, Discord kanalımız ve e-posta desteğimiz mevcuttur. Ortalama yanıt süremiz 5 dakikadır.
              </div>
            </details>

            <details className="bg-slate-800/50 backdrop-blur-glass rounded-xl border border-slate-700 overflow-hidden group hover:border-cyan-500/50 transition-all duration-300">
              <summary className="cursor-pointer p-6 font-semibold text-lg text-white flex items-center justify-between">
                Güncellemeler ücretsiz mi?
                <ChevronDown className="w-5 h-5 text-cyan-400 group-open:rotate-180 transition-transform" />
              </summary>
              <div className="px-6 pb-6 text-slate-400 leading-relaxed">
                Evet! Tüm güncellemeler ve yeni özellikler mevcut kullanıcılara tamamen ücretsizdir.
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              İletişime Geçin
            </h2>
            <p className="text-xl text-slate-400">Size nasıl yardımcı olabiliriz?</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-slate-800/50 backdrop-blur-glass rounded-2xl p-6 border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 flex items-start gap-4">
                <div className="p-3 bg-cyan-500/20 rounded-xl">
                  <Mail className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-2">E-posta</h3>
                  <p className="text-slate-400">support@569premium.com</p>
                  <p className="text-slate-400">info@569premium.com</p>
                </div>
              </div>

              <div className="bg-slate-800/50 backdrop-blur-glass rounded-2xl p-6 border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 flex items-start gap-4">
                <div className="p-3 bg-blue-500/20 rounded-xl">
                  <Phone className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-2">Telefon</h3>
                  <p className="text-slate-400">+90 (555) 569-5690</p>
                  <p className="text-slate-400 text-sm">Pazartesi - Cuma: 09:00 - 18:00</p>
                </div>
              </div>

              <div className="bg-slate-800/50 backdrop-blur-glass rounded-2xl p-6 border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 flex items-start gap-4">
                <div className="p-3 bg-purple-500/20 rounded-xl">
                  <MessageCircle className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-2">Canlı Destek</h3>
                  <p className="text-slate-400">7/24 Aktif</p>
                  <button className="mt-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg text-sm font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300">
                    Sohbet Başlat
                  </button>
                </div>
              </div>

              <div className="bg-slate-800/50 backdrop-blur-glass rounded-2xl p-6 border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 flex items-start gap-4">
                <div className="p-3 bg-green-500/20 rounded-xl">
                  <MapPin className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-2">Adres</h3>
                  <p className="text-slate-400">Teknokent A Blok No:569</p>
                  <p className="text-slate-400">İstanbul, Türkiye</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-glass rounded-2xl p-8 border border-slate-700">
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">İsim</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 transition-all"
                    placeholder="Adınız Soyadınız"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-white mb-2">E-posta</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 transition-all"
                    placeholder="email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Mesajınız</label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 transition-all resize-none"
                    placeholder="Mesajınızı buraya yazın..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-cyan-500/50 transform hover:scale-105 transition-all duration-300"
                >
                  Gönder
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-4 font-mono">
              {glitchText}
            </div>
            <p className="text-slate-400 mb-2">Premium teknoloji çözümleri</p>
            <p className="text-slate-500 text-sm">© 2024 569. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
