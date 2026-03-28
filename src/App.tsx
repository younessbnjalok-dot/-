/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { 
  Youtube, 
  Instagram, 
  Moon, 
  Sun, 
  Eye, 
  Download, 
  Send, 
  Star, 
  Bolt, 
  X,
  Smartphone,
  Monitor,
  Laptop
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
type Language = 'en' | 'ar' | 'es' | 'pt' | 'de';
type Theme = 'dark' | 'light';

interface Game {
  id: string;
  titleKey: string;
  image: string;
  features: string[];
  downloadUrl: string;
}

interface Review {
  id: number;
  name: string;
  game: string;
  rating: number;
  text: string;
}

// --- Translations ---
const translations = {
  en: {
    'site.title': 'Roblox Scripts',
    'viewCounter.liveViews': 'Live Views',
    'notification.title': 'Live Download',
    'notification.from': 'from',
    'notification.justGot': 'just got the',
    'notification.script': 'script.',
    'notification.time': 'a few seconds ago',
    'button.download': 'DOWNLOAD',
    'device.select': 'Select Device',
    'device.windows': 'Windows PC',
    'device.android': 'Android',
    'device.mac': 'Mac',
    'review.addTitle': 'Add Your Review',
    'review.name': 'Your Name',
    'review.selectGame': 'Game',
    'review.rating': 'Rating',
    'review.yourReview': 'Review',
    'review.submit': 'Submit',
    'review.playerReviews': 'Player Reviews',
    'footer.copyright': '© 2026 Roblox Scripts Hub. All rights reserved.',
    'games.dungeon.title': 'Dungeon Hunters',
    'games.dungeon.feature1': 'Random Rooms',
    'games.dungeon.feature2': 'Gacha & Collect',
    'games.dungeon.feature3': 'Upgrade & Conquer',
    'games.tsunami.title': 'Escape Tsunami',
    'games.tsunami.feature1': 'Collect Brainrots',
    'games.tsunami.feature2': 'Survive Waves',
    'games.tsunami.feature3': 'Buy Upgrades',
    'games.adoptme.title': 'Adopt Me!',
    'games.adoptme.feature1': 'Adopt & Raise',
    'games.adoptme.feature2': 'Trade Pets',
    'games.adoptme.feature3': 'Decorate Home',
    'alert.fillFields': 'Please fill all fields',
    'alert.selectDevice': 'Please select a device'
  },
  ar: {
    'site.title': 'سكربتات روبلوكس',
    'viewCounter.liveViews': 'مشاهدة مباشرة',
    'notification.title': 'تحميل مباشر',
    'notification.from': 'من',
    'notification.justGot': 'حصل للتو على سكربت',
    'notification.script': '.',
    'notification.time': 'منذ ثوانٍ قليلة',
    'button.download': 'تحميل',
    'device.select': 'اختر الجهاز',
    'device.windows': 'كمبيوتر ويندوز',
    'device.android': 'أندرويد',
    'device.mac': 'ماك',
    'review.addTitle': 'أضف تقييمك',
    'review.name': 'اسمك',
    'review.selectGame': 'اللعبة',
    'review.rating': 'التقييم',
    'review.yourReview': 'التقييم',
    'review.submit': 'إرسال',
    'review.playerReviews': 'تقييمات اللاعبين',
    'footer.copyright': '© 2026 محور سكربتات روبلوكس. جميع الحقوق محفوظة.',
    'games.dungeon.title': 'صائدو الزنزانات',
    'games.dungeon.feature1': 'غرف عشوائية',
    'games.dungeon.feature2': 'جمع الجوائز',
    'games.dungeon.feature3': 'ترقية وغزو',
    'games.tsunami.title': 'الهروب من التسونامي',
    'games.tsunami.feature1': 'جمع العناصر',
    'games.tsunami.feature2': 'نجاة من الأمواج',
    'games.tsunami.feature3': 'شراء ترقيات',
    'games.adoptme.title': 'تبناني!',
    'games.adoptme.feature1': 'تبني وتربية',
    'games.adoptme.feature2': 'تجارة الحيوانات',
    'games.adoptme.feature3': 'تزيين المنزل',
    'alert.fillFields': 'يرجى ملء جميع الحقول',
    'alert.selectDevice': 'يرجى اختيار جهاز'
  },
  es: {
    'site.title': 'Scripts de Roblox',
    'viewCounter.liveViews': 'Vistas en vivo',
    'notification.title': 'Descarga en vivo',
    'notification.from': 'de',
    'notification.justGot': 'acaba de obtener el script de',
    'notification.script': '.',
    'notification.time': 'hace unos segundos',
    'button.download': 'DESCARGAR',
    'device.select': 'Seleccionar dispositivo',
    'device.windows': 'PC Windows',
    'device.android': 'Android',
    'device.mac': 'Mac',
    'review.addTitle': 'Añade tu reseña',
    'review.name': 'Tu nombre',
    'review.selectGame': 'Juego',
    'review.rating': 'Calificación',
    'review.yourReview': 'Reseña',
    'review.submit': 'Enviar',
    'review.playerReviews': 'Reseñas de jugadores',
    'footer.copyright': '© 2026 Roblox Scripts Hub. Todos los derechos reservados.',
    'games.dungeon.title': 'Dungeon Hunters',
    'games.dungeon.feature1': 'Habitaciones aleatorias',
    'games.dungeon.feature2': 'Gacha y coleccionar',
    'games.dungeon.feature3': 'Mejorar y conquistar',
    'games.tsunami.title': 'Escape Tsunami',
    'games.tsunami.feature1': 'Recoger Brainrots',
    'games.tsunami.feature2': 'Sobrevivir a las olas',
    'games.tsunami.feature3': 'Comprar mejoras',
    'games.adoptme.title': 'Adopt Me!',
    'games.adoptme.feature1': 'Adoptar y criar',
    'games.adoptme.feature2': 'Intercambiar mascotas',
    'games.adoptme.feature3': 'Decorar casa',
    'alert.fillFields': 'Por favor complete todos los campos',
    'alert.selectDevice': 'Por favor seleccione un dispositivo'
  },
  pt: {
    'site.title': 'Scripts de Roblox',
    'viewCounter.liveViews': 'Visualizações ao vivo',
    'notification.title': 'Download ao vivo',
    'notification.from': 'de',
    'notification.justGot': 'acabou de pegar o script de',
    'notification.script': '.',
    'notification.time': 'há alguns segundos',
    'button.download': 'BAIXAR',
    'device.select': 'Selecionar dispositivo',
    'device.windows': 'PC Windows',
    'device.android': 'Android',
    'device.mac': 'Mac',
    'review.addTitle': 'Adicione sua avaliação',
    'review.name': 'Seu nome',
    'review.selectGame': 'Jogo',
    'review.rating': 'Avaliação',
    'review.yourReview': 'Avaliação',
    'review.submit': 'Enviar',
    'review.playerReviews': 'Avaliações de jogadores',
    'footer.copyright': '© 2026 Roblox Scripts Hub. Todos os direitos reservados.',
    'games.dungeon.title': 'Dungeon Hunters',
    'games.dungeon.feature1': 'Salas aleatórias',
    'games.dungeon.feature2': 'Gacha e coletar',
    'games.dungeon.feature3': 'Melhorar e conquistar',
    'games.tsunami.title': 'Escape Tsunami',
    'games.tsunami.feature1': 'Coletar Brainrots',
    'games.tsunami.feature2': 'Sobreviver a ondas',
    'games.tsunami.feature3': 'Comprar melhorias',
    'games.adoptme.title': 'Adopt Me!',
    'games.adoptme.feature1': 'Adotar e criar',
    'games.adoptme.feature2': 'Trocar pets',
    'games.adoptme.feature3': 'Decorar casa',
    'alert.fillFields': 'Por favor, preencha todos os campos',
    'alert.selectDevice': 'Por favor, selecione um dispositivo'
  },
  de: {
    'site.title': 'Roblox-Skripte',
    'viewCounter.liveViews': 'Live-Ansichten',
    'notification.title': 'Live-Download',
    'notification.from': 'von',
    'notification.justGot': 'hat gerade das Skript für',
    'notification.script': 'erhalten.',
    'notification.time': 'vor ein paar Sekunden',
    'button.download': 'DOWNLOAD',
    'device.select': 'Gerät auswählen',
    'device.windows': 'Windows-PC',
    'device.android': 'Android',
    'device.mac': 'Mac',
    'review.addTitle': 'Bewertung hinzufügen',
    'review.name': 'Ihr Name',
    'review.selectGame': 'Spiel',
    'review.rating': 'Bewertung',
    'review.yourReview': 'Bewertung',
    'review.submit': 'Absenden',
    'review.playerReviews': 'Spielerbewertungen',
    'footer.copyright': '© 2026 Roblox Scripts Hub. Alle Rechte vorbehalten.',
    'games.dungeon.title': 'Dungeon Hunters',
    'games.dungeon.feature1': 'Zufällige Räume',
    'games.dungeon.feature2': 'Gacha & Sammeln',
    'games.dungeon.feature3': 'Verbessern & Erobern',
    'games.tsunami.title': 'Escape Tsunami',
    'games.tsunami.feature1': 'Brainrots sammeln',
    'games.tsunami.feature2': 'Wellen überleben',
    'games.tsunami.feature3': 'Upgrades kaufen',
    'games.adoptme.title': 'Adopt Me!',
    'games.adoptme.feature1': 'Adoptieren & Aufziehen',
    'games.adoptme.feature2': 'Haustiere tauschen',
    'games.adoptme.feature3': 'Haus dekorieren',
    'alert.fillFields': 'Bitte füllen Sie alle Felder aus',
    'alert.selectDevice': 'Bitte wählen Sie ein Gerät aus'
  }
};

// --- Constants ---
const GAMES: Game[] = [
  {
    id: 'dungeon',
    titleKey: 'games.dungeon.title',
    image: 'https://static0.dualshockersimages.com/wordpress/wp-content/uploads/2026/01/img_1914.jpeg?w=1600&h=900&fit=crop',
    features: ['games.dungeon.feature1', 'games.dungeon.feature2', 'games.dungeon.feature3'],
    downloadUrl: 'https://applocked.store/cl/i/34o6pm'
  },
  {
    id: 'tsunami',
    titleKey: 'games.tsunami.title',
    image: 'https://tr.rbxcdn.com/180DAY-e39fc99b7710f0efade25e6441111330/500/280/Image/Jpeg/noFilter',
    features: ['games.tsunami.feature1', 'games.tsunami.feature2', 'games.tsunami.feature3'],
    downloadUrl: 'https://lockedapp.space/cl/i/n62mdv'
  },
  {
    id: 'adoptme',
    titleKey: 'games.adoptme.title',
    image: 'https://tr.rbxcdn.com/180DAY-5b6f0a6a4d3e8e1f0e4a3b2c1d0e9f8a/500/280/Image/Jpeg/noFilter',
    features: ['games.adoptme.feature1', 'games.adoptme.feature2', 'games.adoptme.feature3'],
    downloadUrl: 'https://lockedapp.space/cl/i/adoptme'
  }
];

const USERS = ['ShadowNinja', 'TsunamiMaster', 'DragonSlayer', 'AdoptMeFan', 'ScriptGod', 'RobloxPro'];
const COUNTRIES = ['🇺🇸 USA', '🇨🇦 Canada', '🇬🇧 UK', '🇸🇦 Saudi Arabia', '🇩🇪 Germany', '🇪🇸 Spain', '🇵🇹 Portugal'];

export default function App() {
  const [lang, setLang] = useState<Language>(() => (localStorage.getItem('preferred-language') as Language) || 'en');
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem('theme-mode') as Theme) || 'dark');
  const [views, setViews] = useState(1927);
  const [reviews, setReviews] = useState<Review[]>([
    { id: 1, name: 'Alex', game: 'Dungeon Hunters', rating: 5, text: 'Amazing!' },
    { id: 2, name: 'Rio', game: 'Escape Tsunami', rating: 5, text: 'Works great!' },
    { id: 3, name: 'Sarah', game: 'Adopt Me!', rating: 4, text: 'Very helpful script for trading.' }
  ]);
  const [notification, setNotification] = useState<{ user: string; country: string; game: string } | null>(null);
  const [reviewForm, setReviewForm] = useState({ name: '', game: 'dungeon', rating: 5, text: '' });

  const playClickSound = useCallback(() => {
    const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-select-click-1109.mp3');
    audio.play().catch(() => {});
  }, []);

  // --- Effects ---
  useEffect(() => {
    localStorage.setItem('preferred-language', lang);
    document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
    playClickSound();
  }, [lang, playClickSound]);

  useEffect(() => {
    localStorage.setItem('theme-mode', theme);
    if (theme === 'light') {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }
    playClickSound();
  }, [theme, playClickSound]);

  useEffect(() => {
    const interval = setInterval(() => {
      setViews(v => v + Math.floor(Math.random() * 3) + 1);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const randomUser = USERS[Math.floor(Math.random() * USERS.length)];
      const randomCountry = COUNTRIES[Math.floor(Math.random() * COUNTRIES.length)];
      const randomGame = GAMES[Math.floor(Math.random() * GAMES.length)];
      
      setNotification({
        user: randomUser,
        country: randomCountry,
        game: translations[lang][randomGame.titleKey as keyof typeof translations['en']] || randomGame.id
      });

      setTimeout(() => setNotification(null), 5000);
    }, 12000);
    return () => clearInterval(interval);
  }, [lang]);

  // --- Handlers ---
  const t = (key: string) => {
    return translations[lang][key as keyof typeof translations['en']] || key;
  };

  const handleReviewSubmit = () => {
    if (!reviewForm.name || !reviewForm.text) {
      alert(t('alert.fillFields'));
      return;
    }
    const selectedGame = GAMES.find(g => g.id === reviewForm.game);
    const newReview: Review = {
      id: Date.now(),
      name: reviewForm.name,
      game: selectedGame ? t(selectedGame.titleKey) : reviewForm.game,
      rating: reviewForm.rating,
      text: reviewForm.text
    };
    setReviews([newReview, ...reviews]);
    setReviewForm({ ...reviewForm, name: '', text: '' });
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${theme === 'dark' ? 'bg-[#0a0e17] text-[#F0F0F0]' : 'bg-[#f5f5f5] text-[#222228]'}`}>
      {/* CSS Variables Injection */}
      <style>{`
        :root {
          --color-bg-dark: #0a0e17;
          --color-bg-card: rgba(20, 25, 40, 0.85);
          --color-primary: #FFB347;
          --color-primary-glow: rgba(255, 179, 71, 0.25);
          --color-text-light: #F0F0F0;
          --color-text-muted: #A0A0B0;
          --color-border: rgba(255, 179, 71, 0.15);
          --gradient-primary: linear-gradient(135deg, #FFB347, #FFCC80);
          --gradient-card: linear-gradient(145deg, rgba(25, 30, 50, 0.9), rgba(15, 20, 35, 0.9));
        }
        .light-mode {
          --color-bg-dark: linear-gradient(135deg, #f5f5f5 0%, #e0e0e0 100%);
          --color-bg-card: rgba(255, 255, 255, 0.92);
          --color-primary: #c47c1a;
          --color-primary-glow: rgba(196, 124, 26, 0.15);
          --color-text-light: #222228;
          --color-text-muted: #555570;
          --color-border: rgba(196, 124, 26, 0.2);
          --gradient-primary: linear-gradient(135deg, #c47c1a, #e0a74e);
          --gradient-card: linear-gradient(145deg, rgba(245, 245, 245, 0.95), rgba(230, 230, 230, 0.95));
        }
      `}</style>

      {/* Language Bar */}
      <div className="sticky top-0 z-50 bg-[var(--color-bg-card)] backdrop-blur-md border-b border-[var(--color-border)] p-3 flex justify-center gap-2 flex-wrap">
        {(Object.keys(translations) as Language[]).map((l) => (
          <button
            key={l}
            onClick={() => { setLang(l); playClickSound(); }}
            className={`px-4 py-1.5 rounded-full text-sm transition-all duration-300 flex items-center gap-2 border ${
              lang === l 
                ? 'bg-[var(--color-primary)] text-[#0a0e17] font-bold shadow-lg shadow-[var(--color-primary-glow)]' 
                : 'bg-[var(--color-primary-glow)] text-[var(--color-primary)] border-[var(--color-border)] hover:bg-[var(--color-primary)] hover:text-[#0a0e17]'
            }`}
          >
            {l === 'en' && '🇺🇸 English'}
            {l === 'ar' && '🇸🇦 العربية'}
            {l === 'es' && '🇪🇸 Español'}
            {l === 'pt' && '🇵🇹 Português'}
            {l === 'de' && '🇩🇪 Deutsch'}
          </button>
        ))}
      </div>

      {/* Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-[100] w-80 bg-[var(--color-bg-card)] backdrop-blur-lg border border-[var(--color-border)] rounded-2xl p-5 shadow-2xl"
          >
            <div className="flex justify-between items-center mb-2">
              <h4 className="flex items-center gap-2 text-[var(--color-primary)] font-bold text-sm">
                <Bolt size={16} /> {t('notification.title')}
              </h4>
              <button onClick={() => setNotification(null)} className="text-[var(--color-text-muted)] hover:text-white">
                <X size={18} />
              </button>
            </div>
            <p className="text-sm leading-relaxed">
              <span className="font-bold text-[var(--color-primary)]">{notification.user}</span> {t('notification.from')}{' '}
              <span className="font-bold">{notification.country}</span> {t('notification.justGot')}{' '}
              <span className="font-bold text-[var(--color-primary)]">{notification.game}</span> {t('notification.script')}
            </p>
            <span className="text-[10px] text-[var(--color-text-muted)] mt-2 block uppercase tracking-wider">
              {t('notification.time')}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="flex flex-col items-center md:items-start gap-4">
            <h1 className="text-4xl md:text-5xl font-black bg-[var(--gradient-primary)] bg-clip-text text-transparent uppercase tracking-tighter">
              {t('site.title')}
            </h1>
            <div className="flex gap-3">
              <a 
                href="https://www.youtube.com/@Maboul_OF" 
                onClick={playClickSound}
                className="w-10 h-10 rounded-full bg-[var(--color-primary-glow)] text-[var(--color-primary)] flex items-center justify-center hover:scale-110 transition-transform"
              >
                <Youtube size={20} />
              </a>
              <a 
                href="https://www.instagram.com/" 
                onClick={playClickSound}
                className="w-10 h-10 rounded-full bg-[var(--color-primary-glow)] text-[var(--color-primary)] flex items-center justify-center hover:scale-110 transition-transform"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="https://www.tiktok.com/@maboul_of" 
                onClick={playClickSound}
                className="w-10 h-10 rounded-full bg-[var(--color-primary-glow)] text-[var(--color-primary)] flex items-center justify-center hover:scale-110 transition-transform"
              >
                <span className="font-bold text-xs">TT</span>
              </a>
            </div>
          </div>
          <button 
            onClick={() => { setTheme(theme === 'dark' ? 'light' : 'dark'); playClickSound(); }}
            className="w-14 h-14 rounded-full bg-[var(--color-primary-glow)] text-[var(--color-primary)] flex items-center justify-center hover:rotate-12 transition-transform shadow-lg"
          >
            {theme === 'dark' ? <Moon size={24} /> : <Sun size={24} />}
          </button>
        </header>

        {/* View Counter */}
        <div className="flex items-center justify-center gap-3 px-8 py-4 bg-[var(--color-primary-glow)] rounded-full border border-[var(--color-border)] mb-12 max-w-xs mx-auto">
          <Eye size={20} className="text-[var(--color-primary)]" />
          <span className="text-xl font-bold text-[var(--color-primary)]">{views.toLocaleString()}</span>
          <span className="text-sm font-medium opacity-70">{t('viewCounter.liveViews')}</span>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {GAMES.map((game) => (
            <motion.div 
              key={game.id}
              whileHover={{ y: -10 }}
              className="bg-[var(--gradient-card)] rounded-3xl border border-[var(--color-border)] overflow-hidden shadow-xl flex flex-col"
            >
              <div 
                className="h-48 w-full bg-cover bg-center border-b-4 border-[var(--color-primary)]"
                style={{ backgroundImage: `url(${game.image})` }}
              />
              <div className="p-6 flex-grow flex flex-col">
                <h2 className="text-2xl font-extrabold mb-4">{t(game.titleKey)}</h2>
                <div className="flex flex-wrap gap-2 mb-6">
                  {game.features.map((f, i) => (
                    <span key={i} className="px-3 py-1 bg-[var(--color-primary-glow)] border border-[var(--color-border)] rounded-full text-[10px] font-bold uppercase tracking-wider">
                      {t(f)}
                    </span>
                  ))}
                </div>
                
                <div className="mt-auto space-y-4">
                  <div className="relative">
                    <select 
                      id={`${game.id}-device`}
                      className="w-full p-4 bg-[rgba(0,0,0,0.2)] border-2 border-[var(--color-border)] rounded-xl text-sm appearance-none focus:border-[var(--color-primary)] outline-none transition-colors"
                    >
                      <option value="">{t('device.select')}</option>
                      <option value="windows">🪟 {t('device.windows')}</option>
                      <option value="android">🤖 {t('device.android')}</option>
                      <option value="mac">🍎 {t('device.mac')}</option>
                    </select>
                  </div>
                  
                  <button 
                    onClick={() => {
                      playClickSound();
                      const select = document.getElementById(`${game.id}-device`) as HTMLSelectElement;
                      if (!select.value) {
                        alert(t('alert.selectDevice'));
                      } else {
                        window.open(game.downloadUrl, '_blank');
                      }
                    }}
                    className="w-full py-4 bg-[var(--gradient-primary)] text-[#0a0e17] font-black rounded-xl flex items-center justify-center gap-3 shadow-lg shadow-[var(--color-primary-glow)] hover:scale-[1.02] active:scale-[0.98] transition-all"
                  >
                    <Download size={20} /> {t('button.download')}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Review Form */}
        <section className="bg-[var(--gradient-card)] rounded-3xl p-8 md:p-12 border border-[var(--color-border)] mb-12">
          <h2 className="text-3xl font-black mb-8 text-center uppercase tracking-tight">{t('review.addTitle')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="space-y-2">
              <label className="text-sm font-bold opacity-60 uppercase ml-2">{t('review.name')}</label>
              <input 
                type="text" 
                value={reviewForm.name}
                onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
                className="w-full p-4 bg-[rgba(0,0,0,0.1)] border-2 border-[var(--color-border)] rounded-xl focus:border-[var(--color-primary)] outline-none transition-colors"
                placeholder="Enter your name"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold opacity-60 uppercase ml-2">{t('review.selectGame')}</label>
              <select 
                value={reviewForm.game}
                onChange={(e) => setReviewForm({ ...reviewForm, game: e.target.value })}
                className="w-full p-4 bg-[rgba(0,0,0,0.1)] border-2 border-[var(--color-border)] rounded-xl focus:border-[var(--color-primary)] outline-none transition-colors"
              >
                {GAMES.map(g => (
                  <option key={g.id} value={g.id}>{t(g.titleKey)}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col items-center mb-8">
            <label className="text-sm font-bold opacity-60 uppercase mb-4">{t('review.rating')}</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button 
                  key={star}
                  onClick={() => { setReviewForm({ ...reviewForm, rating: star }); playClickSound(); }}
                  className={`text-4xl transition-colors ${reviewForm.rating >= star ? 'text-yellow-400' : 'text-gray-600'}`}
                >
                  <Star fill={reviewForm.rating >= star ? 'currentColor' : 'none'} size={32} />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2 mb-8">
            <label className="text-sm font-bold opacity-60 uppercase ml-2">{t('review.yourReview')}</label>
            <textarea 
              rows={4}
              value={reviewForm.text}
              onChange={(e) => setReviewForm({ ...reviewForm, text: e.target.value })}
              className="w-full p-4 bg-[rgba(0,0,0,0.1)] border-2 border-[var(--color-border)] rounded-xl focus:border-[var(--color-primary)] outline-none transition-colors resize-none"
              placeholder="Share your experience..."
            />
          </div>

          <button 
            onClick={() => { handleReviewSubmit(); playClickSound(); }}
            className="w-full py-5 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-black rounded-xl flex items-center justify-center gap-3 shadow-xl hover:scale-[1.01] transition-transform"
          >
            <Send size={20} /> {t('review.submit')}
          </button>
        </section>

        {/* Reviews List */}
        <section className="mb-20">
          <h2 className="text-3xl font-black mb-10 text-center uppercase tracking-tight">{t('review.playerReviews')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((review) => (
              <div key={review.id} className="bg-[var(--color-bg-card)] p-6 rounded-2xl border-l-4 border-[var(--color-primary)] border-y border-r border-[var(--color-border)]">
                <div className="flex justify-between items-start mb-3">
                  <span className="font-bold text-lg">{review.name}</span>
                  <div className="flex text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill={i < review.rating ? 'currentColor' : 'none'} />
                    ))}
                  </div>
                </div>
                <p className="text-sm opacity-80 leading-relaxed">
                  <strong className="text-[var(--color-primary)]">{review.game}:</strong> {review.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-12 border-t border-[var(--color-border)] text-center">
          <div className="flex justify-center gap-6 mb-8">
            <a 
              href="https://www.youtube.com/@Maboul_OF" 
              onClick={playClickSound}
              className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors"
            >
              <Youtube size={24} />
            </a>
            <a 
              href="https://www.instagram.com/" 
              onClick={playClickSound}
              className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors"
            >
              <Instagram size={24} />
            </a>
            <a 
              href="https://www.tiktok.com/@maboul_of" 
              onClick={playClickSound}
              className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors"
            >
              <span className="font-bold">TT</span>
            </a>
          </div>
          <p className="text-sm text-[var(--color-text-muted)]">
            {t('footer.copyright')}
          </p>
        </footer>
      </div>
    </div>
  );
}
