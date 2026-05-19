import { useState, createContext, useContext } from 'react';
import { Home, Compass, Map, User, Menu, HelpCircle, Phone, Search, ArrowRight, Mic, MapPin, Repeat, Navigation as NavIcon, Globe, WifiOff, DownloadCloud } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { STATIONS } from './data';
import { Screen } from './types';

// Context for Language
type Language = 'English' | 'Kannada';
const LanguageContext = createContext<{
  lang: Language;
  setLang: (l: Language) => void;
  t: (en: string, kn: string) => string;
}>({
  lang: 'English',
  setLang: () => {},
  t: (en) => en
});

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('Home');
  const [lang, setLang] = useState<Language>('English');
  const [searchFrom, setSearchFrom] = useState('');
  const [searchTo, setSearchTo] = useState('');
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  // Sync with browser online/offline events
  useState(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  });

  const t = (en: string, kn: string) => (lang === 'English' ? en : kn);

  const value = { lang, setLang, t };

  return (
    <LanguageContext.Provider value={value}>
      <div className="min-h-screen bg-[#fbf9f8] text-[#1b1c1c] font-sans pb-24">
        {/* Top App Bar */}
        <header className="fixed top-0 w-full z-50 bg-[#fbf9f8] shadow-sm flex items-center justify-between px-5 h-14 max-w-7xl mx-auto left-1/2 -translate-x-1/2">
          <div className="flex items-center gap-3">
            <Menu className="text-[#0b6b1d] w-6 h-6" />
            <h1 className="text-xl font-bold text-[#0b6b1d] leading-tight">
              {t('Namma Metro Sahaya', 'ನಮ್ಮ ಮೆಟ್ರೋ ಸಹಾಯ')}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsOffline(!isOffline)}
              className={`p-2 rounded-full transition-colors ${isOffline ? 'bg-red-100 text-red-600' : 'text-gray-400'}`}
              title="Simulate Offline for Demo"
            >
              {isOffline ? <WifiOff className="w-5 h-5" /> : <Globe className="w-5 h-5" />}
            </button>
            <button 
              onClick={() => setLang(lang === 'English' ? 'Kannada' : 'English')}
              className="bg-[#0b6b1d]/10 text-[#0b6b1d] px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1"
            >
              <Globe className="w-4 h-4" />
              {lang === 'English' ? 'ಕನ್ನಡ' : 'English'}
            </button>
            <HelpCircle className="text-[#40493d] w-6 h-6" />
          </div>
        </header>

        {/* Global Offline Banner */}
        <AnimatePresence>
          {isOffline && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="fixed top-14 w-full z-40 bg-[#6b786e] text-[#f6fff5] overflow-hidden"
            >
              <div className="px-5 py-3 flex items-center gap-4 max-w-7xl mx-auto border-l-8 border-[#535f56]">
                <WifiOff className="w-8 h-8 flex-shrink-0" />
                <div>
                  <h2 className="font-bold leading-tight">{t('Offline Mode Active', 'ಆಫ್‌ಲೈನ್ ಮೋಡ್ ಸಕ್ರಿಯವಾಗಿದೆ')}</h2>
                  <p className="text-xs opacity-90">{t('No internet? No problem. Saved content is available.', 'ಇಂಟರ್ನೆಟ್ ಇಲ್ಲವೇ? ತೊಂದರೆಯಿಲ್ಲ. ಉಳಿಸಿದ ಮಾಹಿತಿ ಲಭ್ಯವಿದೆ.')}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content Area */}
        <main className={`px-5 max-w-7xl mx-auto transition-all ${isOffline ? 'pt-36' : 'pt-20'}`}>
          <AnimatePresence mode="wait">
             {currentScreen === 'Home' && (
               <HomeScreen 
                 key="home" 
                 onNavigate={setCurrentScreen} 
                 search={{ from: searchFrom, to: searchTo }}
                 setSearch={{ from: setSearchFrom, to: setSearchTo }}
               />
             )}
             {currentScreen === 'RouteResult' && (
               <RouteResultScreen 
                 key="route" 
                 onBack={() => setCurrentScreen('Home')} 
                 from={searchFrom}
                 to={searchTo}
               />
             )}
             {currentScreen === 'Exits' && (
               <ExitFinderScreen key="exits" onBack={() => setCurrentScreen('Home')} />
             )}
             {currentScreen === 'Offline' && (
               <OfflineScreen key="offline" />
             )}
          </AnimatePresence>
        </main>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-0 w-full z-50 bg-white border-t border-gray-200 flex justify-around items-center py-2 px-4 shadow-lg rounded-t-2xl">
          <NavItem icon={Home} labelEn="Home" labelKn="ಮುಖಪುಟ" active={currentScreen === 'Home'} onClick={() => setCurrentScreen('Home')} />
          <NavItem icon={Compass} labelEn="Routes" labelKn="ಮಾರ್ಗಗಳು" active={currentScreen === 'RouteResult'} onClick={() => setCurrentScreen('RouteResult')} />
          <NavItem icon={WifiOff} labelEn="Offline" labelKn="ಆಫ್‌ಲೈನ್" active={currentScreen === 'Offline'} onClick={() => setCurrentScreen('Offline')} />
          <NavItem icon={User} labelEn="Profile" labelKn="ಪ್ರೊಫೈಲ್" active={currentScreen === 'Profile'} onClick={() => setCurrentScreen('Profile')} />
        </nav>

        {/* Floating Action Button for Voice */}
        {(currentScreen === 'Home' || currentScreen === 'RouteSearch') && (
           <button className="fixed bottom-24 right-5 bg-[#0b6b1d] text-white w-14 h-14 rounded-full shadow-xl flex items-center justify-center active:scale-90 transition-all z-40 border-4 border-white">
             <Mic className="w-7 h-7" />
           </button>
        )}
      </div>
    </LanguageContext.Provider>
  );
}

function NavItem({ icon: Icon, labelEn, labelKn, active, onClick }: { icon: any, labelEn: string, labelKn: string, active: boolean, onClick: () => void }) {
  const { t } = useContext(LanguageContext);
  return (
    <button onClick={onClick} className={`flex flex-col items-center gap-1 px-4 py-1 transition-all ${active ? 'text-[#0b6b1d] scale-105' : 'text-gray-500 hover:text-[#0b6b1d]'}`}>
      <div className={`p-2 rounded-full ${active ? 'bg-[#0b6b1d]/10' : ''}`}>
        <Icon className={`w-6 h-6 ${active ? 'fill-current' : ''}`} />
      </div>
      <span className="text-[10px] font-bold uppercase tracking-wider">{t(labelEn, labelKn)}</span>
    </button>
  );
}

// Sub-screens (Implementation follows)

function HomeScreen({ onNavigate, search, setSearch }: { onNavigate: (s: Screen) => void, search: { from: string, to: string }, setSearch: { from: (v: string) => void, to: (v: string) => void }, key?: string }) {
  const { t } = useContext(LanguageContext);
  
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
      <section className="space-y-1">
        <h2 className="text-3xl font-extrabold text-[#1b1c1c]">{t('Hello Commuter', 'ನಮಸ್ಕಾರ')}</h2>
        <p className="text-lg text-[#40493d]">{t('Where are you traveling today?', 'ಇಂದು ನೀವು ಎಲ್ಲಿಗೆ ಪ್ರಯಾಣಿಸುತ್ತಿದ್ದೀರಿ?')}</p>
      </section>

      {/* Hero Search Card */}
      <section className="bg-white rounded-3xl p-6 shadow-xl border border-[#bfcab9]/30 space-y-4">
        <div className="space-y-2 relative">
           <div className="absolute left-4 top-1/2 -translate-y-1/2 w-[2px] h-[70%] bg-[#0b6b1d]/20 z-0"></div>
           <div className="flex items-center gap-4 bg-gray-50 p-3 rounded-2xl border-b-2 border-[#0b6b1d]">
             <MapPin className="text-[#0b6b1d] w-6 h-6 z-10" />
             <div className="flex-1">
               <label className="text-[10px] font-bold text-[#0b6b1d] uppercase">{t('Where are you?', 'ನೀವು ಎಲ್ಲಿದ್ದೀರಿ?')}</label>
               <input 
                 value={search.from}
                 onChange={(e) => setSearch.from(e.target.value)}
                 className="w-full bg-transparent border-none p-0 focus:ring-0 text-lg font-medium" 
                 placeholder={t('Enter Starting Station', 'ಪ್ರಾರಂಭದ ನಿಲ್ದಾಣ')} 
               />
             </div>
           </div>
           
           <div className="flex justify-center -my-3 z-20 relative">
             <button className="bg-[#0b6b1d] p-2 rounded-full shadow-lg active:rotate-180 transition-transform">
               <Repeat className="text-white w-5 h-5" />
             </button>
           </div>

           <div className="flex items-center gap-4 bg-gray-50 p-3 rounded-2xl border-b-2 border-[#0b6b1d]">
             <Search className="text-[#0b6b1d] w-6 h-6 z-10" />
             <div className="flex-1">
               <label className="text-[10px] font-bold text-[#0b6b1d] uppercase">{t('Where to?', 'ನೀವು ಎಲ್ಲಿಗೆ ಹೋಗಬೇಕು?')}</label>
               <input 
                 value={search.to}
                 onChange={(e) => setSearch.to(e.target.value)}
                 className="w-full bg-transparent border-none p-0 focus:ring-0 text-lg font-medium" 
                 placeholder={t('Enter Destination', 'ತಲುಪಬೇಕಾದ ನಿಲ್ದಾಣ')} 
               />
             </div>
           </div>
        </div>

        <button 
          onClick={() => onNavigate('RouteResult')}
          className="w-full bg-[#0b6b1d] text-white h-14 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg hover:bg-[#085216] transition-colors"
        >
          <NavIcon className="w-5 h-5" />
          {t('Find My Route', 'ದಾರಿ ಹುಡುಕಿ')}
        </button>
      </section>

      {/* Bento Grid */}
      <section className="grid grid-cols-2 gap-4">
        <BentoCard 
          icon={Map} 
          titleEn="Metro Route Guide" 
          titleKn="ಮಾರ್ಗದರ್ಶನ"
          color="bg-[#d9e6da]"
          onClick={() => onNavigate('RouteResult')}
        />
        <BentoCard 
          icon={ArrowRight} 
          titleEn="Exit Finder" 
          titleKn="ನಿರ್ಗಮನ ದಾರಿ"
          color="bg-white border-2 border-gray-100"
          onClick={() => onNavigate('Exits')}
        />
        <BentoCard 
          icon={DownloadCloud} 
          titleEn="Fare Calculator" 
          titleKn="ದರ ಮಾಹಿತಿ"
          color="bg-[#ffd7f0]"
        />
        <BentoCard 
          icon={HelpCircle} 
          titleEn="Kannada Help" 
          titleKn="ಕನ್ನಡ ಸಹಾಯ"
          color="bg-[#2e8534] text-white"
        />
      </section>

      {/* Live Status */}
      <section className="bg-white rounded-2xl p-4 flex items-center justify-between border-l-8 border-[#0b6b1d] shadow-sm">
        <div>
          <h3 className="text-[#0b6b1d] font-bold mb-1">{t('Live Status', 'ಲೈವ್ ಸ್ಟೇಟಸ್')}</h3>
          <p className="text-sm opacity-80">{t('Purple & Green Lines running normally.', 'ಪರ್ಪಲ್ ಮತ್ತು ಗ್ರೀನ್ ಲೈನ್‌ಗಳು ಸಾಮಾನ್ಯವಾಗಿ ಚಲಿಸುತ್ತಿವೆ.')}</p>
        </div>
        <div className="bg-[#0b6b1d] rounded-full p-2">
           <ArrowRight className="text-white w-4 h-4" />
        </div>
      </section>
    </motion.div>
  );
}

function BentoCard({ icon: Icon, titleEn, titleKn, color, onClick }: any) {
  const { t } = useContext(LanguageContext);
  return (
    <button onClick={onClick} className={`${color} p-5 rounded-3xl h-36 flex flex-col justify-between items-start text-left shadow-md active:scale-95 transition-all`}>
      <Icon className="w-10 h-10" />
      <div>
        <h4 className="font-bold text-sm leading-tight">{t(titleEn, titleKn)}</h4>
        <p className="text-xs opacity-70">{t('', titleKn)}</p>
      </div>
    </button>
  );
}

function RouteResultScreen({ from, to, onBack }: { from: string, to: string, onBack: () => void, key?: string }) {
  const { t } = useContext(LanguageContext);
  // Simulation of Majestic Interchange for demo
  const isInterchange = true;

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="pb-10">
      <button onClick={onBack} className="flex items-center gap-2 text-[#0b6b1d] font-bold mb-6">
        <ArrowRight className="rotate-180 w-5 h-5" />
        {t('Back to Home', 'ಹಿಂದಕ್ಕೆ ಹೋಗಿ')}
      </button>

      <section className="bg-[#eae8e7] rounded-3xl p-5 border-l-8 border-[#0b6b1d] shadow-lg mb-8">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-[#40493d] uppercase opacity-70">{t('Trip Details', 'ಪ್ರಯಾಣದ ವಿವರಗಳು')}</span>
            <h2 className="text-2xl font-bold">{t('Route Found', 'ಮಾರ್ಗ ಪತ್ತೆಯಾಗಿದೆ')}</h2>
          </div>
          <div className="bg-[#0b6b1d] text-white px-5 py-2 rounded-full font-bold text-xl shadow-md">
            ₹ 45
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-gray-300">
           <div className="text-center">
             <div className="text-sm font-bold">35 Mins</div>
             <div className="text-[10px] opacity-70 uppercase tracking-tighter">{t('Minutes', 'ನಿಮಿಷಗಳು')}</div>
           </div>
           <div className="text-center">
             <div className="text-sm font-bold">12 Stops</div>
             <div className="text-[10px] opacity-70 uppercase tracking-tighter">{t('Stations', 'ನಿಲ್ದಾಣಗಳು')}</div>
           </div>
           <div className="text-center">
             <div className="text-sm font-bold">1 Change</div>
             <div className="text-[10px] opacity-70 uppercase tracking-tighter">{t('Transfer', 'ವರ್ಗಾವಣೆ')}</div>
           </div>
        </div>
      </section>

      {/* Visual Stepper */}
      <div className="relative pl-8 space-y-12">
        <div className="absolute left-4 top-2 bottom-2 w-1 bg-gray-200 z-0"></div>

        {/* Step 1: Start */}
        <div className="relative z-10">
          <div className="absolute -left-[22px] top-1 w-5 h-5 rounded-full bg-[#953c83] border-4 border-white shadow-md"></div>
          <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-[#953c83]">{t('Indiranagar', 'ಇಂದಿರಾನಗರ')}</h3>
            <p className="text-sm text-gray-500 mb-4">{t('Enter through Gate A', 'ಗೇಟ್ ಎ ಮೂಲಕ ಪ್ರವೇಶಿಸಿ')}</p>
            <div className="bg-[#ffd7f0] p-3 rounded-xl flex items-center gap-3 text-[#7b256c] font-bold">
              <ArrowRight className="w-5 h-5" />
              <span>{t('Platform 1: Towards Challaghatta', 'ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ 1: ಚಲ್ಲಘಟ್ಟ ಕಡೆಗೆ')}</span>
            </div>
            <img 
               src="https://images.unsplash.com/photo-1590633857313-030a273f0a9b?auto=format&fit=crop&q=80&w=600" 
               className="mt-4 rounded-xl w-full h-32 object-cover shadow-inner"
               alt="Platform"
            />
          </div>
        </div>

        {/* Step 2: Interchange */}
        {isInterchange && (
           <div className="relative z-10">
            <div className="absolute -left-[26px] top-1 w-7 h-7 rounded-full bg-[#0b6b1d] border-4 border-white shadow-md flex items-center justify-center">
               <Repeat className="w-3 h-3 text-white" />
            </div>
            <div className="bg-[#f7fff1] rounded-3xl p-5 shadow-sm border-2 border-[#0b6b1d]/30">
              <span className="bg-[#0b6b1d] text-white text-[10px] px-2 py-0.5 rounded-full font-bold uppercase mb-2 inline-block">
                {t('Interchange', 'ವರ್ಗಾವಣೆ')}
              </span>
              <h3 className="text-lg font-bold text-[#0b6b1d]">{t('Majestic (Kempegowda)', 'ಮೆಜೆಸ್ಟಿಕ್')}</h3>
              <div className="mt-3 space-y-2">
                  <div className="flex items-center gap-3 p-3 bg-white rounded-xl border border-[#0b6b1d]/20">
                    <NavIcon className="w-5 h-5 text-[#0b6b1d]" />
                    <span className="text-sm font-medium">{t('Follow GREEN Signs to Level 1', 'ಹಸಿರು ಚಿಹ್ನೆಗಳನ್ನು ಗಮನಿಸಿ')}</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-[#0b6b1d] text-white rounded-xl">
                    <ArrowRight className="w-5 h-5" />
                    <span className="text-sm font-bold">{t('Board Towards Silk Institute', 'ಸಿಲ್ಕ್ ಇನ್ಸ್ಟಿಟ್ಯೂಟ್ ಕಡೆಗೆ')}</span>
                  </div>
              </div>
              <img 
                 src="https://images.unsplash.com/photo-1627056093439-d3bed51ae93a?auto=format&fit=crop&q=80&w=600" 
                 className="mt-4 rounded-xl w-full h-32 object-cover"
                 alt="Interchange"
              />
            </div>
          </div>
        )}

        {/* Step 3: Destination */}
        <div className="relative z-10">
          <div className="absolute -left-[22px] top-1 w-5 h-5 rounded-full bg-[#0b6b1d] border-4 border-white shadow-md"></div>
          <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-[#0b6b1d]">{t('Jayanagar', 'ಜಯನಗರ')}</h3>
            <div className="mt-3 flex items-center gap-3 p-3 bg-[#eae8e7] rounded-xl text-gray-600">
              <Search className="w-5 h-5" />
              <span className="text-sm font-bold italic">{t('Destination Reached', 'ತಲುಪಿದೆ')}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4">
        <button className="bg-[#0b6b1d] text-white py-4 rounded-2xl font-bold shadow-lg flex items-center justify-center gap-2">
           <Phone className="w-5 h-5" />
           {t('Help', 'ಸಹಾಯ')}
        </button>
        <button 
          onClick={() => window.print()}
          className="border-2 border-[#0b6b1d] text-[#0b6b1d] py-4 rounded-2xl font-bold flex items-center justify-center gap-2"
        >
           <DownloadCloud className="w-5 h-5" />
           {t('Offline View', 'ಆಫ್‌ಲೈನ್')}
        </button>
      </div>
    </motion.div>
  );
}

function ExitFinderScreen({ onBack }: { onBack: () => void, key?: string }) {
  const { t } = useContext(LanguageContext);
  const majestic = STATIONS['majestic'];

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="pb-10">
      <button onClick={onBack} className="flex items-center gap-2 text-[#0b6b1d] font-bold mb-6">
        <ArrowRight className="rotate-180 w-5 h-5" />
        {t('Back to Home', 'ಹಿಂದಕ್ಕೆ ಹೋಗಿ')}
      </button>

      <section className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-2 h-8 bg-[#0b6b1d] rounded-full"></div>
          <h2 className="text-3xl font-bold">{t(majestic.nameEn, majestic.nameKn)}</h2>
        </div>
        <p className="text-[#40493d]">{t('Find the nearest exit for your destination', 'ನಿಮ್ಮ ಗಮ್ಯಸ್ಥಾನಕ್ಕಾಗಿ ಹತ್ತಿರದ ನಿರ್ಗಮನವನ್ನು ಹುಡುಕಿ')}</p>
      </section>

      <div className="space-y-6">
        {majestic.exits.map((exit, idx) => (
          <div key={idx} className="bg-white rounded-3xl overflow-hidden shadow-md border border-gray-100">
            <div className="p-5">
               <div className="flex justify-between items-start mb-4">
                 <div>
                   <span className="bg-[#2e8534] text-white text-[10px] px-3 py-1 rounded-full font-bold inline-block mb-2">
                     {exit.gate}
                   </span>
                   <h3 className="text-xl font-bold">{t(exit.descriptionEn, exit.descriptionKn)}</h3>
                 </div>
                 <div className="bg-[#f0eded] p-2 rounded-xl text-center">
                    <span className="text-xs block opacity-50 uppercase font-black tracking-tighter">WALK</span>
                    <span className="font-bold text-sm">{exit.walkTime}</span>
                 </div>
               </div>
               
               <img src={exit.image} className="w-full h-44 object-cover rounded-2xl mb-4" alt="Exit path" />

               <div className="space-y-3">
                 <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{t('Nearby Landmarks', 'ಹತ್ತಿರದ ಪ್ರಸಿದ್ಧ ಸ್ಥಳಗಳು')}</p>
                 <div className="flex flex-wrap gap-2">
                   {exit.landmarksEn.map((l, i) => (
                     <div key={i} className="bg-gray-50 px-3 py-2 rounded-xl flex items-center gap-2 border border-gray-100">
                       <MapPin className="w-4 h-4 text-[#0b6b1d]" />
                       <span className="text-sm font-medium">{t(l, exit.landmarksKn[i])}</span>
                     </div>
                   ))}
                 </div>
               </div>

               <button className="w-full mt-6 bg-[#0b6b1d] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2">
                 {t('View Walking Directions', 'ನಡಿಗೆಯ ದಾರಿಯನ್ನು ನೋಡಿ')}
                 <ArrowRight className="w-5 h-5" />
               </button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function OfflineScreen() {
  const { t } = useContext(LanguageContext);
  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6 text-center pt-10">
      <div className="bg-[#f0eded] w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
        <WifiOff className="w-12 h-12 text-[#40493d]" />
      </div>
      <h2 className="text-2xl font-bold">{t('Offline Mode Active', 'ಆಫ್‌ಲೈನ್ ಮೋಡ್ ಸಕ್ರಿಯವಾಗಿದೆ')}</h2>
      <p className="text-gray-500 max-w-xs mx-auto">
        {t('No internet connection? No problem. Your saved content and guides are available.', 'ಇಂಟರ್ನೆಟ್ ಇಲ್ಲವೇ? ಚಿಂತಿಸಬೇಡಿ. ನಿಮ್ಮ ಮಾರ್ಗದರ್ಶಿಗಳು ಲಭ್ಯವಿದೆ.')}
      </p>
      
      <div className="grid grid-cols-1 gap-4 text-left">
        <div className="bg-[#d9e6da] p-5 rounded-3xl flex items-center gap-4">
          <Map className="w-8 h-8 text-[#0b6b1d]" />
          <div>
            <h4 className="font-bold">{t('Offline Route Map', 'ಆಫ್‌ಲೈನ್ ಮ್ಯಾಪ್')}</h4>
            <p className="text-sm opacity-70">{t('Access full network map', 'ಸಂಪೂರ್ಣ ಮಾರ್ಗ ನಕ್ಷೆ')}</p>
          </div>
        </div>
        <div className="bg-[#ffd7f0] p-5 rounded-3xl flex items-center gap-4">
          <DownloadCloud className="w-8 h-8 text-[#953c83]" />
          <div>
            <h4 className="font-bold">{t('Station Guides', 'ನಿಲ್ದಾಣ ಮಾರ್ಗದರ್ಶಿ')}</h4>
            <p className="text-sm opacity-70">{t('3 Saved Guides', '3 ಉಳಿಸಿದ ಮಾರ್ಗದರ್ಶಿಗಳು')}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

