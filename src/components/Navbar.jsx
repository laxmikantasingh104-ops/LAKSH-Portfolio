import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { BrandMark } from './BrandMark';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) {
      if (location.pathname.startsWith('/projects')) {
        setActiveSection('projects');
      } else {
        setActiveSection('');
      }
      return undefined;
    }

    const sectionIds = SITE_CONFIG.navItems.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    let frameId = 0;

    function updateActiveSection() {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }

      frameId = window.requestAnimationFrame(() => {
        const headerHeight =
          document.querySelector('.site-header')?.getBoundingClientRect().height || 0;

        const activationLine =
          headerHeight + Math.min(window.innerHeight * 0.3, 220);

        const isAtPageBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2;

        let currentSection = elements[0];

        if (isAtPageBottom) {
          currentSection = elements[elements.length - 1];
        } else {
          for (const section of elements) {
            if (section.getBoundingClientRect().top <= activationLine) {
              currentSection = section;
            } else {
              break;
            }
          }
        }

        if (currentSection?.id) {
          setActiveSection(currentSection.id);
        }
      });
    }

    updateActiveSection();

    window.addEventListener('scroll', updateActiveSection, {
      passive: true,
    });
    window.addEventListener('resize', updateActiveSection);

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);

      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [isHome, location.pathname]);


  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    function onKeyDown(event) {
      if (event.key === 'Escape') setMenuOpen(false);
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  function handleNavClick(event, id) {
    event.preventDefault();
    setMenuOpen(false);

    if (isHome) {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.replaceState(null, '', `#${id}`);
        setActiveSection(id);
      }
      return;
    }

    navigate(`/#${id}`);
  }

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <Link
          to="/"
          className="header-brand"
          aria-label="LAKSH — Return to homepage"
          onClick={() => {
            if (isHome) {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        >
          <BrandMark />
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <ul className="nav-list">
            {SITE_CONFIG.navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`/#${item.id}`}
                  onClick={(event) => handleNavClick(event, item.id)}
                  className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                  aria-current={activeSection === item.id ? 'location' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={`mobile-nav ${menuOpen ? 'is-open' : ''}`}
        hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          <ul className="mobile-nav-list">
            {SITE_CONFIG.navItems.map((item, idx) => (
              <li key={item.id}>
                <a
                  href={`/#${item.id}`}
                  onClick={(event) => handleNavClick(event, item.id)}
                  className={`mobile-nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                  aria-current={activeSection === item.id ? 'location' : undefined}
                >
                  <span className="mobile-nav-index">0{idx + 1}</span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
