'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MapPin, Phone, Mail, Clock, ChevronDown, Share2, Share, Briefcase, Globe } from 'lucide-react';

const ELIXIRLounge = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedImage, setSelectedImage] = useState(null);
  const [language, setLanguage] = useState('sk');

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = window.scrollY;
      setScrollProgress((scrolled / scrollHeight) * 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  // Translations
  const translations = {
    sk: {
      about: 'O NÁS', cocktails: 'KOKTEJLY', gallery: 'GALÉRIA', events: 'UDALOSTI', contact: 'KONTAKT',
      headline: 'Remeselnícke Koktejly\n & Vybrané Chvíle',
      subheadline: 'Zažite umenie miešania v atmosfére nadčasovej elegancie. Prémiové lieky, odborná výroba a úprimná pohostinnosť vás čakajú.',
      reserveButton: 'REZERVOVAŤ STÔL',
      viewMenuButton: 'ZOBRAZIT MENU',
      welcomeTitle: 'Vitajte v',
      aboutDesc1: 'ELIXIR je viac ako len koktejl bar – je to zážitok. V srdci Banskej Bystrice sme vytvorili útočisko pre tých, ktorí si vážia to najlepšie v živote. Naši barmeni sú nadšení vytváraním remeselnícky vyrobených koktejlov iba z prémiových liekov a najčerstvejších zložiek.',
      aboutDesc2: 'Každý koktejl je rozhovorm medzi barmanom a hosťom. Vyberáme len to najlepšie, používame domáce syrpy s starostlivosťou a sme hrdí na to, že vytvárame nápoje, ktoré prekračujú bežné.',
      artisanCocktails: 'Remeselnícke Koktejly', warmHospitality: 'Úprimná Pohostinnosť', intimateSetting: 'Intímne Prostredie',
      signatureTitle: 'Osobité', signatureDesc: 'Každý koktejl je majstrovským dielom vyváženia, chuti a prezentácie.',
      galleryTitle: 'Galéria & ', galleryTitleAccent: 'Atmosféra', galleryDesc: 'Objavte teplotu a eleganciu nášho priestoru',
      eventsTitle: 'Udalosti & ', eventsAccent: 'Skúsenosti', eventsDesc: 'Pripojte sa k nám na kurátorské večery',
      getInTouchTitle: 'Ozvite sa', touchDesc: 'Plánujte návštevu alebo si rezervujte stôl',
      contactInfo: 'Kontaktné Informácie', address: 'Adresa', phone: 'Telefón', email: 'Email', hours: 'Otvaracie Hodiny',
      addressValue: 'Banská Bystrica, Slovensko', phoneValue: '+421 (0) 48 123 4567', emailValue: 'reservations@elixir-bar.sk',
      hoursValue: 'Streda-Štvrtok: 18:00-2:00\nPiatok-Sobota: 18:00-4:00\nNedeľa: 18:00-1:00',
      reserveTableTitle: 'Rezervovať Váš Stôl', formName: 'Meno', formEmail: 'Email', formPhone: 'Telefón', formDate: 'Dátum',
      formGuests: 'Hostia', formMessage: 'Správa', submitButton: 'REZERVOVAŤ TERAZ',
      footerBrand: 'Prémiové koktejly a nezabudnuteľné skúsenosti', footerQuickLinks: 'Navigácia', footerConnect: 'Sledujte Nás',
      footerCopyright: 'Všetky práva vyhradené', tagline: 'Remeslo • Pohostinnosť • Elegancia'
    },
    en: {
      about: 'ABOUT', cocktails: 'COCKTAILS', gallery: 'GALLERY', events: 'EVENTS', contact: 'CONTACT',
      headline: 'Craft Cocktails\n& Refined Moments',
      subheadline: 'Experience the art of mixology in an atmosphere of timeless elegance. Premium spirits, expert craftsmanship, and warm hospitality await.',
      reserveButton: 'RESERVE YOUR TABLE',
      viewMenuButton: 'VIEW OUR MENU',
      welcomeTitle: 'Welcome to',
      aboutDesc1: 'ELIXIR is more than just a cocktail bar—it\'s an experience. Located in the heart of Banská Bystrica, we\'ve crafted a sanctuary for those who appreciate the finest things in life. Our bartenders are passionate about creating handcrafted cocktails using only premium spirits and the freshest ingredients.',
      aboutDesc2: 'Every cocktail is a conversation between the bartender and the guest. We source only the finest premium spirits, infuse house-made syrups with care, and take pride in creating drinks that transcend the ordinary.',
      artisanCocktails: 'Artisan Cocktails', warmHospitality: 'Warm Hospitality', intimateSetting: 'Intimate Setting',
      signatureTitle: 'Signature', signatureDesc: 'Each cocktail is a masterpiece of balance, flavor, and presentation.',
      galleryTitle: 'Gallery &', galleryTitleAccent: 'Ambiance', galleryDesc: 'Discover the warmth and elegance of our space',
      eventsTitle: 'Events &', eventsAccent: 'Experiences', eventsDesc: 'Join us for curated evenings of taste and conversation',
      getInTouchTitle: 'Get In Touch', touchDesc: 'Plan your visit or make a reservation',
      contactInfo: 'Contact Information', address: 'Address', phone: 'Phone', email: 'Email', hours: 'Hours',
      addressValue: 'Banská Bystrica, Slovakia', phoneValue: '+421 (0) 48 123 4567', emailValue: 'reservations@elixir-bar.sk',
      hoursValue: 'Wed-Thu: 6PM-2AM\nFri-Sat: 6PM-4AM\nSun: 6PM-1AM',
      reserveTableTitle: 'Reserve Your Table', formName: 'Name', formEmail: 'Email', formPhone: 'Phone', formDate: 'Date',
      formGuests: 'Guests', formMessage: 'Message', submitButton: 'RESERVE NOW',
      footerBrand: 'Premium cocktails & unforgettable experiences', footerQuickLinks: 'Navigate', footerConnect: 'Connect With Us',
      footerCopyright: 'All rights reserved', tagline: 'Craft • Hospitality • Elegance'
    },
    ru: {
      about: 'О НАС', cocktails: 'КОКТЕЙЛИ', gallery: 'ГАЛЕРЕЯ', events: 'СОБЫТИЯ', contact: 'КОНТАКТ',
      headline: 'Авторские Коктейли\n& Утонченные Моменты',
      subheadline: 'Откройте для себя искусство миксологии в атмосфере вневременной элегантности. Премиальные спирты, мастерское мастерство и теплая гостеприимство ждут вас.',
      reserveButton: 'ЗАБРОНИРОВАТЬ СТОЛИК',
      viewMenuButton: 'ПОСМОТРЕТЬ МЕНЮ',
      welcomeTitle: 'Добро пожаловать в',
      aboutDesc1: 'ELIXIR – это больше, чем просто коктейль-бар, это опыт. Расположенный в сердце Банской Быстрицы, мы создали святилище для тех, кто ценит лучшее в жизни. Наши бармены увлечены созданием авторских коктейлей только из премиальных спиртов и самых свежих ингредиентов.',
      aboutDesc2: 'Каждый коктейль – это диалог между барменом и гостем. Мы отбираем только лучшие премиальные спирты, готовим домашние сиропы с заботой и гордимся созданием напитков, которые выходят за рамки обычного.',
      artisanCocktails: 'Авторские Коктейли', warmHospitality: 'Теплое Гостеприимство', intimateSetting: 'Уютная Атмосфера',
      signatureTitle: 'Фирменные', signatureDesc: 'Каждый коктейль – это шедевр баланса, вкуса и презентации.',
      galleryTitle: 'Галерея &', galleryTitleAccent: 'Атмосфера', galleryDesc: 'Откройте для себя теплоту и элегантность нашего пространства',
      eventsTitle: 'События &', eventsAccent: 'Опыт', eventsDesc: 'Присоединяйтесь к нам на тщательно подобранные вечера',
      getInTouchTitle: 'Свяжитесь с нами', touchDesc: 'Спланируйте визит или забронируйте столик',
      contactInfo: 'Контактная Информация', address: 'Адрес', phone: 'Телефон', email: 'Email', hours: 'Часы работы',
      addressValue: 'Банская Быстрица, Словакия', phoneValue: '+421 (0) 48 123 4567', emailValue: 'reservations@elixir-bar.sk',
      hoursValue: 'Ср-Чт: 18:00-2:00\nПт-Сб: 18:00-4:00\nВс: 18:00-1:00',
      reserveTableTitle: 'Забронировать Столик', formName: 'Имя', formEmail: 'Email', formPhone: 'Телефон', formDate: 'Дата',
      formGuests: 'Гостей', formMessage: 'Сообщение', submitButton: 'ЗАБРОНИРОВАТЬ',
      footerBrand: 'Премиальные коктейли и незабываемые впечатления', footerQuickLinks: 'Навигация', footerConnect: 'Следите за нами',
      footerCopyright: 'Все права защищены', tagline: 'Мастерство • Гостеприимство • Элегантность'
    }
  };

  const t = translations[language];
  const languages = [
    { code: 'sk', name: 'Slovenčina', flag: '🇸🇰' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺' }
  ];

  const cocktails = [
    { name: 'The Velvet Negroni', description: 'Premium gin, Campari, sweet vermouth' },
    { name: 'Golden Hour', description: 'Aged bourbon, honey syrup, bitters' },
    { name: 'Midnight Margarita', description: 'Premium tequila, fresh lime, triple sec' },
    { name: 'Smoke & Citrus', description: 'Mezcal, grapefruit, lime, smoked salt' },
    { name: 'Espresso Elegance', description: 'Dark rum, espresso, vanilla, foam' },
    { name: 'The Elixir Special', description: 'Premium blend with herbs and bitters' }
  ];

  const events = [
    { title: 'Whiskey Tasting', date: 'Thursday', time: '7PM', description: 'Premium single malts' },
    { title: 'Cocktail Masterclass', date: 'Tues & Thurs', time: '6PM', description: 'Learn mixology' },
    { title: 'Jazz & Cocktails', date: 'Fri & Sat', time: '8PM', description: 'Live jazz music' }
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } }
  };

  return (
    <div className="bg-slate-950 text-slate-100 overflow-hidden">
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-700 via-emerald-700 to-amber-700 z-50 origin-left" style={{ scaleX: scrollProgress / 100 }} />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 backdrop-blur-sm bg-slate-950/80 border-b border-emerald-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-3">
                <img 
                  src="/images/logo.png" 
                  alt="ELIXIR Logo"
                  className="h-10 object-contain"
                />
                <span className="text-xl font-light tracking-widest text-amber-100">ELIXIR</span>
              </div>

            <div className="hidden md:flex gap-10 items-center">
              {['about', 'cocktails', 'gallery', 'events', 'contact'].map((item) => (
                <button key={item} onClick={() => scrollToSection(item)} className="text-sm font-light tracking-wide text-slate-300 hover:text-amber-200 transition-colors">
                  {t[item]}
                </button>
              ))}
              
              <div className="relative">
                <motion.button onClick={() => setIsLanguageMenuOpen(!isLanguageMenuOpen)} className="flex items-center gap-2 text-sm font-light p-2 rounded-sm border border-amber-600/30 hover:border-amber-600/50 text-slate-300 hover:text-amber-200">
                  <Globe size={16} />
                  <span>{language.toUpperCase()}</span>
                  <ChevronDown size={14} />
                </motion.button>
                <AnimatePresence>
                  {isLanguageMenuOpen && (
                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="absolute top-full right-0 mt-2 bg-slate-900 border border-amber-600/30 rounded-sm shadow-lg z-50">
                      {languages.map((lang) => (
                        <button key={lang.code} onClick={() => { setLanguage(lang.code); setIsLanguageMenuOpen(false); }} className={`w-full px-4 py-2 text-left text-sm font-light ${language === lang.code ? 'bg-amber-600/30 text-amber-200' : 'text-slate-300 hover:bg-emerald-900/30'}`}>
                          <span className="mr-2">{lang.flag}</span>{lang.name}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="md:hidden flex items-center gap-2">
              <div className="relative">
                <motion.button onClick={() => setIsLanguageMenuOpen(!isLanguageMenuOpen)} className="p-2 text-amber-200">
                  <Globe size={20} />
                </motion.button>
                <AnimatePresence>
                  {isLanguageMenuOpen && (
                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="absolute top-full right-0 mt-2 bg-slate-900 border border-amber-600/30 rounded-sm z-50">
                      {languages.map((lang) => (
                        <button key={lang.code} onClick={() => { setLanguage(lang.code); setIsLanguageMenuOpen(false); }} className={`block px-4 py-2 text-left text-sm font-light whitespace-nowrap ${language === lang.code ? 'bg-amber-600/30 text-amber-200' : 'text-slate-300 hover:bg-emerald-900/30'}`}>
                          <span className="mr-2">{lang.flag}</span>{lang.name}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-amber-200">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {isMenuOpen && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="md:hidden pb-4 space-y-3 border-t border-emerald-900/30 pt-4">
                {['about', 'cocktails', 'gallery', 'events', 'contact'].map((item) => (
                  <button key={item} onClick={() => scrollToSection(item)} className="block w-full text-left text-sm font-light text-slate-300 hover:text-amber-200">
                    {t[item]}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>

      {/* Hero */}
        <section 
          className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
          style={{
            backgroundImage: 'url(/images/hero.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/60 to-slate-950/80" />
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-900/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-emerald-900/10 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8 flex justify-center">
  <div className="w-56 h-56 rounded-lg overflow-hidden  ">
    <img 
      src="/images/logo.png" 
      alt="ELIXIR Logo"
      className="w-full h-full object-cover"
    />
  </div>
</motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight mb-6 leading-tight text-slate-50">
            {t.headline}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="text-lg sm:text-xl text-slate-300 mb-10 max-w-2xl mx-auto font-light">
            {t.subheadline}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="flex flex-col sm:flex-row gap-6 justify-center">
            <motion.button onClick={() => scrollToSection('contact')} whileHover={{ y: -2 }} className="px-10 py-4 font-light tracking-wide text-slate-950 bg-gradient-to-r from-amber-600 to-amber-700 rounded-sm hover:from-amber-500 hover:to-amber-600 text-lg">
              {t.reserveButton}
            </motion.button>
            <motion.button onClick={() => scrollToSection('cocktails')} whileHover={{ y: -2 }} className="px-10 py-4 font-light tracking-wide border-2 border-amber-600 text-amber-200 rounded-sm hover:bg-amber-600/10 text-lg">
              {t.viewMenuButton}
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative h-96 bg-gradient-to-br from-emerald-900/30 to-slate-800 rounded-sm overflow-hidden border border-amber-600/30 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4"> 
                  <img src="/images/bar.jpg" 
                    alt="Premium Bar"
                    className="w-full h-full object-cover"
                  /></div>
                <p className="text-slate-400 text-lg font-light">Premium Bar</p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-5xl font-light tracking-tight mb-8">
                {t.welcomeTitle} <span className="text-amber-200">Elixir</span>
              </h2>
              <p className="text-slate-300 text-lg mb-6 leading-relaxed font-light">{t.aboutDesc1}</p>
              <p className="text-slate-400 text-lg mb-10 leading-relaxed font-light">{t.aboutDesc2}</p>
              <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid sm:grid-cols-3 gap-4">
                {[t.artisanCocktails, t.warmHospitality, t.intimateSetting].map((title, idx) => (
                  <motion.div key={idx} variants={fadeInUp} className="p-4 rounded-sm bg-gradient-to-br from-emerald-900/20 to-slate-900/40 border border-amber-600/20">
                    <h3 className="font-light text-amber-200 mb-2">{title}</h3>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Cocktails */}
      <section id="cocktails" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-slate-950">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-20">
            <h2 className="text-5xl font-light tracking-tight mb-6">{t.signatureTitle} <span className="text-amber-200">Cocktails</span></h2>
            <p className="text-slate-400 text-lg font-light">{t.signatureDesc}</p>
          </motion.div>
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cocktails.map((cocktail, idx) => (
              <motion.div key={idx} variants={fadeInUp} whileHover={{ y: -4 }} className="group rounded-sm p-5 bg-gradient-to-br from-emerald-900/20 to-slate-900/40 border border-amber-600/30 hover:border-amber-600/50">
                <div className="mb-4 h-40 w-40 overflow-hidden rounded-sm mx-auto">
                  <img 
                    src="/images/cocktail1.jpg" 
                    alt="Cocktail"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-lg font-light text-slate-50 mb-2">{cocktail.name}</h3>
                <p className="text-sm text-slate-400 font-light mb-4">{cocktail.description}</p>
                <div className="pt-4 border-t border-amber-600/20 flex justify-between items-center">
                  <span className="text-base font-light text-amber-200">€13-15</span>
                  <motion.button whileHover={{ x: 2 }} className="text-xs font-light text-amber-200">→</motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

     {/* Gallery */}
      <section id="gallery" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-20">
            <h2 className="text-5xl font-light tracking-tight mb-6">{t.galleryTitle}<span className="text-amber-200">{t.galleryTitleAccent}</span></h2>
            <p className="text-slate-400 text-lg font-light">{t.galleryDesc}</p>
          </motion.div>
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <motion.button 
                key={item} 
                variants={fadeInUp} 
                onClick={() => setSelectedImage(item)} 
                className="group relative h-48 sm:h-64 rounded-sm overflow-hidden border border-amber-600/20 group-hover:border-amber-600/40"
              >
                <img 
                  src={`/images/gallery-${item}.jpg`} 
                  alt={`ELIXIR Gallery ${item}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

{/* Events */}
      <section id="events" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-slate-950">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-20">
            <h2 className="text-5xl font-light tracking-tight mb-6">{t.eventsTitle}<span className="text-amber-200">{t.eventsAccent}</span></h2>
            <p className="text-slate-400 text-lg font-light">{t.eventsDesc}</p>
          </motion.div>
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-3 gap-8">
            {events.map((event, idx) => (
              <motion.div 
                key={idx} 
                variants={fadeInUp} 
                whileHover={{ y: -4 }} 
                onMouseEnter={() => {
                  const video = document.getElementById(`video-${idx}`);
                  if (video) video.play();
                }}
                onMouseLeave={() => {
                  const video = document.getElementById(`video-${idx}`);
                  if (video) {
                    video.pause();
                    video.currentTime = 0;
                  }
                }}
                className="group rounded-sm p-8 bg-gradient-to-br from-emerald-900/20 to-slate-900/40 border border-amber-600/30 hover:border-amber-600/50 flex flex-col h-full overflow-hidden"
              >
                {/* Видео для первых двух событий, фото для третьего */}
                <div className="mb-6 h-40 rounded-sm overflow-hidden bg-slate-900">
                  {idx < 2 ? (
                    <video 
                      id={`video-${idx}`}
                      className="w-full h-full object-cover"
                      loop
                      muted
                      playsInline
                    >
                      <source src={`/videos/event-${idx + 1}.mp4`} type="video/mp4" />
                    </video>
                  ) : (
                    <img 
                      src={`/images/event-${idx + 1}.jpg`}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  )}
                </div>

                <h3 className="text-2xl font-light text-slate-50 mb-4">{event.title}</h3>
                <p className="text-sm text-amber-200 font-light mb-2">{event.date}</p>
                <p className="text-sm text-amber-200 font-light mb-6">{event.time}</p>
                <p className="text-slate-400 font-light mb-8 flex-grow">{event.description}</p>
                <motion.button whileHover={{ x: 2 }} className="text-sm font-light text-amber-200">→</motion.button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>


      {/* Contact */}
      <section id="contact" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-20">
            <h2 className="text-5xl font-light tracking-tight mb-6">{t.getInTouchTitle}</h2>
            <p className="text-slate-400 text-lg font-light">{t.touchDesc}</p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h3 className="text-2xl font-light mb-10 text-amber-200">{t.contactInfo}</h3>
              <div className="space-y-8">
                {[
                  { icon: MapPin, label: t.address, value: t.addressValue },
                  { icon: Phone, label: t.phone, value: t.phoneValue },
                  { icon: Mail, label: t.email, value: t.emailValue },
                  { icon: Clock, label: t.hours, value: t.hoursValue }
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.div key={idx} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="flex gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-sm bg-gradient-to-br from-emerald-900/40 to-slate-900 border border-amber-600/30 flex items-center justify-center">
                        <Icon className="text-amber-200" size={20} />
                      </div>
                      <div>
                        <p className="text-slate-400 text-sm font-light">{item.label}</p>
                        <p className="text-slate-100 font-light whitespace-pre-line">{item.value}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="rounded-sm p-8 bg-gradient-to-br from-emerald-900/20 to-slate-900/40 border border-amber-600/30">
              <h3 className="text-2xl font-light mb-8 text-slate-50">{t.reserveTableTitle}</h3>
              <form className="space-y-5">
                <div>
                  <label className="block text-sm font-light text-slate-300 mb-2">{t.formName}</label>
                  <input type="text" className="w-full px-4 py-3 bg-slate-950/50 border border-amber-600/30 rounded-sm text-slate-100 focus:outline-none focus:border-amber-600/60 font-light" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-light text-slate-300 mb-2">{t.formEmail}</label>
                    <input type="email" className="w-full px-4 py-3 bg-slate-950/50 border border-amber-600/30 rounded-sm text-slate-100 focus:outline-none focus:border-amber-600/60 font-light" />
                  </div>
                  <div>
                    <label className="block text-sm font-light text-slate-300 mb-2">{t.formPhone}</label>
                    <input type="tel" className="w-full px-4 py-3 bg-slate-950/50 border border-amber-600/30 rounded-sm text-slate-100 focus:outline-none focus:border-amber-600/60 font-light" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-light text-slate-300 mb-2">{t.formDate}</label>
                    <input type="date" className="w-full px-4 py-3 bg-slate-950/50 border border-amber-600/30 rounded-sm text-slate-100 focus:outline-none focus:border-amber-600/60 font-light" />
                  </div>
                  <div>
                    <label className="block text-sm font-light text-slate-300 mb-2">{t.formGuests}</label>
                    <select className="w-full px-4 py-3 bg-slate-950/50 border border-amber-600/30 rounded-sm text-slate-100 focus:outline-none focus:border-amber-600/60 font-light">
                      <option>2</option>
                      <option>3</option>
                      <option>4</option>
                      <option>5+</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-light text-slate-300 mb-2">{t.formMessage}</label>
                  <textarea rows={3} className="w-full px-4 py-3 bg-slate-950/50 border border-amber-600/30 rounded-sm text-slate-100 focus:outline-none focus:border-amber-600/60 resize-none font-light" />
                </div>
                <motion.button type="submit" whileHover={{ y: -2 }} className="w-full py-4 font-light tracking-wide text-slate-950 bg-gradient-to-r from-amber-600 to-amber-700 rounded-sm hover:from-amber-500 hover:to-amber-600 mt-8 text-lg">
                  {t.submitButton}
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-amber-600/20 bg-slate-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="grid md:grid-cols-3 gap-12 mb-8">
            <div>
              <div className="flex items-center gap-3">
                <img 
                  src="/images/logo.png" 
                  alt="ELIXIR Logo"
                  className="h-10 object-contain"
                />
                <span className="text-xl font-light tracking-widest text-amber-100">ELIXIR</span>
              </div>
              <p className="text-slate-400 text-sm font-light">{t.footerBrand}</p>
            </div>
            <div>
              <h4 className="font-light text-slate-100 mb-6">{t.footerQuickLinks}</h4>
              <ul className="space-y-3">
                {['about', 'cocktails', 'gallery', 'events', 'contact'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-slate-400 hover:text-amber-200 text-sm font-light transition-colors">
                      {t[link]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-light text-slate-100 mb-6">{t.footerConnect}</h4>
              <div className="flex gap-4">
                {[Share2, Share, Briefcase].map((Icon, idx) => (
                    <motion.button key={idx} whileHover={{ y: -2 }} className="w-10 h-10 rounded-sm bg-emerald-900/30 border border-amber-600/30 text-amber-200 hover:bg-amber-600/20">
                    <Icon size={18} className="mx-auto" />
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
          <div className="border-t border-amber-600/20 pt-8 text-center text-slate-400 text-sm font-light">
            <p>© {new Date().getFullYear()} ELIXIR. {t.footerCopyright}.</p>
            <p className="mt-2 text-xs text-slate-500">{t.tagline}</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ELIXIRLounge;
