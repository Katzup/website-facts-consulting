import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { scrollToSection } from '@/lib/scrollToSection';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // Only the home page has a dark section behind the menu; elsewhere the white
  // menu text needs its own background.
  const isHome = useLocation().pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Clients', href: '#clients' },
    { name: 'Books', href: '#books' },
    { name: 'About', href: '#about' },
    { name: 'Blog', href: '#blog' },
    { name: 'Research', href: '#research' },
    { name: 'Newsletter', href: 'https://factsconsulting.substack.com' },
    { name: 'Contact', href: '#contact' },
  ];

  // The mobile sheet locks page scrolling while open, so close it first and
  // scroll once its 300ms close animation has finished.
  const handleMobileNav = (href: string) => {
    setMenuOpen(false);
    setTimeout(() => scrollToSection(href), 350);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || !isHome
          ? 'bg-dark-blue/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-32">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#home');
            }}
            className="flex flex-col items-center leading-none"
          >
            <span className="text-5xl font-bold tracking-tight text-white">
              FACT<span className="text-accent-gold-bright">S</span>
            </span>
            <span className="-mt-1 text-base font-medium uppercase tracking-[0.5em] text-accent-gold-bright pl-[0.5em]">
              Consulting
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                onClick={(e) => {
                  if (link.href.startsWith('http')) return;
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className="text-text-secondary hover:text-accent-gold transition-colors duration-200 text-sm font-medium"
              >
                {link.name}
              </a>
            ))}
            <Button
              onClick={() => window.open('https://calendly.com/bobkatz', '_blank')}
              className="bg-accent-gold text-dark-blue hover:bg-accent-gold-hover font-semibold px-6"
            >
              Schedule a Free Consultation
            </Button>
          </nav>

          {/* Mobile Navigation */}
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="text-white">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="bg-dark-blue border-card-bg w-[280px]"
              onCloseAutoFocus={(e) => e.preventDefault()}
            >
              <div className="flex flex-col gap-8 mt-8">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    onClick={(e) => {
                      if (link.href.startsWith('http')) { setMenuOpen(false); return; }
                      e.preventDefault();
                      handleMobileNav(link.href);
                    }}
                    className="text-white hover:text-accent-gold transition-colors duration-200 text-lg font-medium"
                  >
                    {link.name}
                  </a>
                ))}
                <Button
                  onClick={() => {
                    setMenuOpen(false);
                    window.open('https://calendly.com/bobkatz', '_blank');
                  }}
                  className="bg-accent-gold text-dark-blue hover:bg-accent-gold-hover font-semibold w-full"
                >
                  Schedule a Free Consultation
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
};

export default Navigation;