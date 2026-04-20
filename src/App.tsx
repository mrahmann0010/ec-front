

import { motion } from 'framer-motion';
import { Search, ShoppingCart, Menu, X, Leaf } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t, i18n } = useTranslation();

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
  };

  useEffect(() => {
    const handleScroll = () => {
      // no-op for now, can be used for later navbar effects
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-white text-gray-900">
      {/* Premium Minimal Navbar */}
      <motion.nav 
        initial={{ y: -60 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/70 border-b border-gray-200/30"
      >
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 text-xl font-light tracking-tight">
            <Leaf className="w-5 h-5 text-emerald-700" strokeWidth={1.5} />
            <span className="text-gray-900">Harvest</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-12">
            <a href="#" className="text-sm text-gray-700 hover:text-emerald-700 transition-colors duration-300">{t('nav.shop')}</a>
            <a href="#" className="text-sm text-gray-700 hover:text-emerald-700 transition-colors duration-300">{t('nav.categories')}</a>
            <a href="#" className="text-sm text-gray-700 hover:text-emerald-700 transition-colors duration-300">{t('nav.ourFarms')}</a>
            <a href="#" className="text-sm text-gray-700 hover:text-emerald-700 transition-colors duration-300">{t('nav.about')}</a>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 rounded-full border border-gray-200/80 bg-white/90 p-1">
              <button
                type="button"
                onClick={() => changeLanguage('en')}
                className={`px-3 py-1 text-sm rounded-full transition ${i18n.language === 'en' ? 'bg-emerald-700 text-white' : 'text-gray-700 hover:text-emerald-700'}`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => changeLanguage('bn')}
                className={`px-3 py-1 text-sm rounded-full transition ${i18n.language === 'bn' ? 'bg-emerald-700 text-white' : 'text-gray-700 hover:text-emerald-700'}`}
              >
                বাংলা
              </button>
            </div>
            <button className="p-2 text-gray-700 hover:text-emerald-700 transition-colors duration-300">
              <Search className="w-5 h-5" strokeWidth={1.5} />
            </button>
            <button className="p-2 text-gray-700 hover:text-emerald-700 transition-colors duration-300">
              <ShoppingCart className="w-5 h-5" strokeWidth={1.5} />
            </button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-700"
            >
              {isMenuOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section - Minimal Premium */}
      <section className="relative pt-32 pb-24 px-6 bg-gradient-to-b from-stone-50/40 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-6xl md:text-7xl leading-tight font-light text-gray-900 mb-8 tracking-tight"
              >
                {t('hero.title1')}
                <br />
                <span className="font-medium text-emerald-700">{t('hero.title2')}</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-lg text-gray-600 leading-relaxed mb-12 max-w-lg font-light"
              >
                {t('hero.description')}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="flex gap-4"
              >
                <button className="px-8 py-3 bg-emerald-700 text-white rounded-lg font-medium text-sm hover:bg-emerald-800 transition-colors duration-300">
                  {t('hero.shopProducts')}
                </button>
                <button className="px-8 py-3 bg-white text-emerald-700 border border-gray-300 rounded-lg font-medium text-sm hover:border-emerald-700 transition-colors duration-300">
                  {t('hero.learnMore')}
                </button>
              </motion.div>
            </motion.div>

            {/* Right - Image Placeholder */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="hidden md:block"
            >
              <div className="relative w-full h-96 rounded-2xl bg-gradient-to-br from-emerald-100/40 to-stone-200/30 border border-gray-200/50 overflow-hidden flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🫒</div>
                  <p className="text-gray-600 text-sm">Premium Natural Products</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Product - Story Driven */}
      <section className="py-28 px-6 bg-white border-t border-gray-200/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            {/* Product Image */}
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="relative w-full aspect-square rounded-2xl bg-gradient-to-br from-amber-100/50 to-orange-100/30 border border-gray-200/50 overflow-hidden flex items-center justify-center">
                <motion.div
                  whileInView={{ scale: 1.05 }}
                  initial={{ scale: 1 }}
                  transition={{ duration: 0.8 }}
                  className="text-8xl"
                >
                  🍯
                </motion.div>
              </div>
            </motion.div>

            {/* Story Content */}
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <p className="text-sm text-emerald-700 font-medium tracking-wide mb-4">FEATURED PRODUCT</p>
              
              <h2 className="text-5xl font-light text-gray-900 mb-6 leading-tight tracking-tight">
                Heritage
                <br />
                <span className="font-medium">Wildflower Honey</span>
              </h2>

              <p className="text-gray-600 leading-relaxed mb-8 text-base font-light">
                Harvested by hand from remote Himalayan meadows. Raw, unfiltered, and unheated—preserving every enzyme and nutrient. Each jar contains the nectar of over 2 million wildflowers.
              </p>

              <div className="space-y-4 mb-10 pb-10 border-b border-gray-200/50">
                <div className="flex items-start gap-3">
                  <span className="text-emerald-700 text-lg leading-none mt-0.5">•</span>
                  <span className="text-gray-700 text-sm">Raw and unprocessed</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-emerald-700 text-lg leading-none mt-0.5">•</span>
                  <span className="text-gray-700 text-sm">Rich in enzymes and natural probiotics</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-emerald-700 text-lg leading-none mt-0.5">•</span>
                  <span className="text-gray-700 text-sm">Lab tested for purity</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">500ml Pure Honey</p>
                  <p className="text-3xl font-light text-gray-900">₹899</p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-6 py-3 bg-emerald-700 text-white rounded-lg font-medium text-sm hover:bg-emerald-800 transition-colors duration-300"
                >
                  Add to Cart
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Best Sellers - Clean Grid */}
      <section className="py-28 px-6 bg-stone-50/40 border-t border-gray-200/30">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <p className="text-sm text-emerald-700 font-medium tracking-wide mb-4">{t('collection.label')}</p>
            <h2 className="text-5xl font-light text-gray-900 tracking-tight">
              {t('collection.title')}
            </h2>
          </motion.div>

          {/* Product Grid */}
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { name: t('products.mustard.name'), desc: t('products.mustard.desc'), price: t('products.mustard.price'), emoji: '🫒' },
              { name: t('products.honey.name'), desc: t('products.honey.desc'), price: t('products.honey.price'), emoji: '🍯' },
              { name: t('products.spice.name'), desc: t('products.spice.desc'), price: t('products.spice.price'), emoji: '🌶️' },
            ].map((product, idx) => (
              <motion.div
                key={idx}
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 40 }}
                transition={{ delay: idx * 0.15, duration: 0.8 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                className="group"
              >
                <div className="bg-white rounded-xl overflow-hidden border border-gray-200/50 hover:border-gray-300/50 transition-all duration-300">
                  {/* Product Image */}
                  <div className="relative w-full aspect-square bg-gradient-to-br from-gray-100 to-gray-50 flex items-center justify-center overflow-hidden">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className="text-7xl"
                    >
                      {product.emoji}
                    </motion.div>
                  </div>

                  {/* Product Info */}
                  <div className="p-8">
                    <h3 className="text-lg font-medium text-gray-900 mb-2">{product.name}</h3>
                    <p className="text-sm text-gray-600 font-light mb-6">{product.desc}</p>

                    <div className="flex items-center justify-between">
                      <p className="text-2xl font-light text-gray-900">{product.price}</p>
                      <motion.button
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.95 }}
                        className="p-3 bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 transition-colors duration-300"
                      >
                        <ShoppingCart className="w-5 h-5" strokeWidth={1.5} />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Pillars - Minimal */}
      <section className="py-28 px-6 bg-white border-t border-gray-200/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-sm text-emerald-700 font-medium tracking-wide mb-4">{t('trust.label')}</p>
            <h2 className="text-5xl font-light text-gray-900 tracking-tight">
              {t('trust.title')}
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { title: t('trust.pillar1.title'), desc: t('trust.pillar1.desc') },
              { title: t('trust.pillar2.title'), desc: t('trust.pillar2.desc') },
              { title: t('trust.pillar3.title'), desc: t('trust.pillar3.desc') },
              { title: t('trust.pillar4.title'), desc: t('trust.pillar4.desc') },
            ].map((pillar, idx) => (
              <motion.div
                key={idx}
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 20 }}
                transition={{ delay: idx * 0.1, duration: 0.8 }}
                viewport={{ once: true }}
                className="p-8 rounded-xl bg-stone-50/60 border border-gray-200/50 hover:border-gray-300/50 transition-all duration-300"
              >
                <h3 className="text-lg font-medium text-gray-900 mb-3">{pillar.title}</h3>
                <p className="text-sm text-gray-600 font-light leading-relaxed">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Farm Story - Human Connection */}
      <section className="py-28 px-6 bg-stone-50/40 border-t border-gray-200/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            {/* Image */}
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="order-2 md:order-1"
            >
              <div className="w-full aspect-square rounded-2xl bg-gradient-to-br from-green-100/50 to-emerald-100/30 border border-gray-200/50 flex items-center justify-center">
                <div className="text-8xl">👨‍🌾</div>
              </div>
            </motion.div>

            {/* Story */}
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="order-1 md:order-2"
            >
              <p className="text-sm text-emerald-700 font-medium tracking-wide mb-4">{t('roots.label')}</p>

              <h2 className="text-5xl font-light text-gray-900 mb-6 leading-tight tracking-tight">
                {t('roots.title1')}
                <br />
                <span className="font-medium">{t('roots.title2')}</span>
              </h2>

              <p className="text-gray-600 leading-relaxed mb-6 text-base font-light">
                {t('roots.description')}
              </p>

              <p className="text-gray-700 leading-relaxed mb-8 italic font-light text-base">
                {t('roots.quote')}
              </p>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-3 bg-emerald-700 text-white rounded-lg font-medium text-sm hover:bg-emerald-800 transition-colors duration-300"
              >
                {t('roots.storyButton')}
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Newsletter - Minimal */}
      <section className="py-28 px-6 bg-white border-t border-gray-200/30">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-sm text-emerald-700 font-medium tracking-wide mb-4">{t('newsletter.label')}</p>
            
            <h2 className="text-4xl font-light text-gray-900 mb-8 tracking-tight">
              {t('newsletter.title')}
            </h2>

            <p className="text-gray-600 mb-10 font-light">
              {t('newsletter.description')}
            </p>

            <motion.form
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                placeholder={t('newsletter.placeholder')}
                className="flex-1 px-6 py-3 bg-stone-50 border border-gray-300 rounded-lg text-gray-900 placeholder:text-gray-500 focus:outline-none focus:border-emerald-700 transition-colors duration-300 font-light"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="px-8 py-3 bg-emerald-700 text-white rounded-lg font-medium text-sm hover:bg-emerald-800 transition-colors duration-300 whitespace-nowrap"
              >
                {t('newsletter.subscribe')}
              </motion.button>
            </motion.form>
          </motion.div>
        </div>
      </section>

      {/* Footer - Clean */}
      <footer className="bg-gray-900 text-gray-400 py-20 px-6 border-t border-gray-800">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-16 pb-16 border-b border-gray-800/50">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-6 text-white">
                <Leaf className="w-5 h-5 text-emerald-500" strokeWidth={1.5} />
                <span className="font-medium">Harvest</span>
              </div>
              <p className="text-sm leading-relaxed font-light">
                {t('footer.brandDescription')}
              </p>
            </div>

            {/* Shop */}
            <div>
              <h3 className="text-white font-medium text-sm mb-6 tracking-wide">{t('footer.shopHeadline')}</h3>
              <ul className="space-y-3 text-sm font-light">
                <li><a href="#" className="hover:text-emerald-500 transition-colors duration-300">{t('footer.allProducts')}</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors duration-300">{t('footer.oils')}</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors duration-300">{t('footer.honey')}</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors duration-300">{t('footer.spices')}</a></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-white font-medium text-sm mb-6 tracking-wide">{t('footer.companyHeadline')}</h3>
              <ul className="space-y-3 text-sm font-light">
                <li><a href="#" className="hover:text-emerald-500 transition-colors duration-300">{t('footer.about')}</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors duration-300">{t('footer.ourFarms')}</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors duration-300">{t('footer.sustainability')}</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors duration-300">{t('footer.contact')}</a></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-white font-medium text-sm mb-6 tracking-wide">{t('footer.supportHeadline')}</h3>
              <ul className="space-y-3 text-sm font-light">
                <li><a href="#" className="hover:text-emerald-500 transition-colors duration-300">{t('footer.faq')}</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors duration-300">{t('footer.shipping')}</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors duration-300">{t('footer.returns')}</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors duration-300">{t('footer.privacy')}</a></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 font-light">
            <p>{t('footer.copyright')}</p>
            <p className="mt-4 md:mt-0">{t('footer.certified')}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
