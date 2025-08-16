import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth'
    });
    setMobileMenuOpen(false);
  };
  const navItems = [{
    name: 'About',
    id: 'about'
  }, {
    name: 'Skills',
    id: 'skills'
  }, {
    name: 'Projects',
    id: 'projects'
  }, {
    name: 'Experience',
    id: 'experience'
  }, {
    name: 'Contact',
    id: 'contact'
  }];
  return <header className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${scrolled ? 'glass shadow-glass' : ''}`}>
      <nav className="container-width section-padding py-4">
        <div className="flex items-center justify-between">
          
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map(({
            name,
            id
          }) => <button key={id} onClick={() => scrollToSection(id)} className="text-muted-foreground hover:text-foreground transition-smooth relative group">
                {name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-hero transition-all duration-300 group-hover:w-full"></span>
              </button>)}
            
            <button onClick={() => scrollToSection('contact')} className="glass px-6 py-2 rounded-full border border-primary/20 hover:border-primary/40 transition-smooth hover-lift">
              Contact Me
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 rounded-full glass" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && <div className="md:hidden absolute top-full left-0 right-0 glass border-t border-border/50 backdrop-blur-xl">
            <div className="container-width px-6 py-4">
              <div className="flex flex-col gap-4">
                {navItems.map(({
              name,
              id
            }) => <button key={id} onClick={() => scrollToSection(id)} className="text-left text-muted-foreground hover:text-foreground transition-smooth py-2">
                    {name}
                  </button>)}
                <button onClick={() => scrollToSection('contact')} className="glass px-6 py-3 rounded-full border border-primary/20 hover:border-primary/40 transition-smooth text-center mt-2">
                  Contact Me
                </button>
              </div>
            </div>
          </div>}
      </nav>
    </header>;
};
export default Header;