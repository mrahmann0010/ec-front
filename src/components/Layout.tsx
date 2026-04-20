import { motion } from 'framer-motion';
import { Search, ShoppingCart, Menu, X, Leaf } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, Outlet } from 'react-router-dom';

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t, i18n } = useTranslation();

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col">
      {/* Premium Minimal Navbar */}
      <motion.nav 
        initial={{ y: -60 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/70 border-b border-gray-200/30"
      >
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-xl font-light tracking-tight hover:text-emerald-700 transition">
            <Leaf className="w-5 h-5 text-emerald-700" strokeWidth={1.5} />
            <span className="text-gray-900">Harvest</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-12">
            <Link to="/products" className="text-sm text-gray-700 hover:text-emerald-700 transition-colors duration-300">{t('nav.shop')}</Link>
            <Link to="/products" className="text-sm text-gray-700 hover:text-emerald-700 transition-colors duration-300">{t('nav.categories')}</Link>
            <Link to="/about" className="text-sm text-gray-700 hover:text-emerald-700 transition-colors duration-300">{t('nav.ourFarms')}</Link>
            <Link to="/about" className="text-sm text-gray-700 hover:text-emerald-700 transition-colors duration-300">{t('nav.about')}</Link>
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
            <Link to="/search" className="p-2 text-gray-700 hover:text-emerald-700 transition-colors duration-300">
              <Search className="w-5 h-5" strokeWidth={1.5} />
            </Link>
            <Link to="/cart" className="p-2 text-gray-700 hover:text-emerald-700 transition-colors duration-300">
              <ShoppingCart className="w-5 h-5" strokeWidth={1.5} />
            </Link>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-700"
            >
              {isMenuOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-200/30"
          >
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-3">
              <Link to="/products" className="text-sm text-gray-700 hover:text-emerald-700 py-2">{t('nav.shop')}</Link>
              <Link to="/about" className="text-sm text-gray-700 hover:text-emerald-700 py-2">{t('nav.about')}</Link>
              <Link to="/contact" className="text-sm text-gray-700 hover:text-emerald-700 py-2">{t('nav.contact')}</Link>
              <Link to="/login" className="text-sm text-gray-700 hover:text-emerald-700 py-2">{t('nav.login')}</Link>
            </div>
          </motion.div>
        )}
      </motion.nav>

      {/* Main Content */}
      <main className="flex-1 pt-20">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-20 px-6 border-t border-gray-800 mt-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-16 pb-16 border-b border-gray-800/50">
            <div>
              <div className="flex items-center gap-2 mb-6 text-white">
                <Leaf className="w-5 h-5 text-emerald-500" strokeWidth={1.5} />
                <span className="font-medium">Harvest</span>
              </div>
              <p className="text-sm leading-relaxed font-light">
                {t('footer.brandDescription')}
              </p>
            </div>

            <div>
              <h3 className="text-white font-medium text-sm mb-6 tracking-wide">{t('footer.shopHeadline')}</h3>
              <ul className="space-y-3 text-sm font-light">
                <li><Link to="/products" className="hover:text-emerald-500 transition-colors duration-300">{t('footer.allProducts')}</Link></li>
                <li><Link to="/products" className="hover:text-emerald-500 transition-colors duration-300">{t('footer.oils')}</Link></li>
                <li><Link to="/products" className="hover:text-emerald-500 transition-colors duration-300">{t('footer.honey')}</Link></li>
                <li><Link to="/products" className="hover:text-emerald-500 transition-colors duration-300">{t('footer.spices')}</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-medium text-sm mb-6 tracking-wide">{t('footer.companyHeadline')}</h3>
              <ul className="space-y-3 text-sm font-light">
                <li><Link to="/about" className="hover:text-emerald-500 transition-colors duration-300">{t('footer.about')}</Link></li>
                <li><Link to="/about" className="hover:text-emerald-500 transition-colors duration-300">{t('footer.ourFarms')}</Link></li>
                <li><Link to="/policies/privacy" className="hover:text-emerald-500 transition-colors duration-300">{t('footer.sustainability')}</Link></li>
                <li><Link to="/contact" className="hover:text-emerald-500 transition-colors duration-300">{t('footer.contact')}</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-medium text-sm mb-6 tracking-wide">{t('footer.supportHeadline')}</h3>
              <ul className="space-y-3 text-sm font-light">
                <li><Link to="/policies/privacy" className="hover:text-emerald-500 transition-colors duration-300">{t('footer.faq')}</Link></li>
                <li><Link to="/policies/shipping" className="hover:text-emerald-500 transition-colors duration-300">{t('footer.shipping')}</Link></li>
                <li><Link to="/policies/refund" className="hover:text-emerald-500 transition-colors duration-300">{t('footer.returns')}</Link></li>
                <li><Link to="/policies/privacy" className="hover:text-emerald-500 transition-colors duration-300">{t('footer.privacy')}</Link></li>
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
