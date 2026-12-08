import { useState } from 'react';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import Seal from './Seal';
import { LINKEDIN_URL } from '../links';
import type { Theme } from '../types';
import '../styles/scss/navbar.scss';

interface NavBarProps {
  showThemeToggle?: boolean;
  theme?: Theme;
  switchTheme?: () => void;
}

const links = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function NavBar({ showThemeToggle, theme, switchTheme }: NavBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className='navbar' aria-label='Main'>
      <a href='#' className='navbar__brand' aria-label='Oleg Nosyrev, back to top'>
        <Seal className='navbar__seal' />
      </a>

      <ul className={`navbar__links${menuOpen ? ' open' : ''}`}>
        {links.map(({ label, href }) => (
          <li key={label}>
            <a
              className='navbar__link'
              href={href}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          </li>
        ))}
        <li>
          <a
            className='navbar__social'
            href={LINKEDIN_URL}
            target='_blank'
            rel='noreferrer'
            aria-label='LinkedIn'
          >
            <LinkedInIcon />
          </a>
        </li>
      </ul>

      {showThemeToggle && switchTheme && (
        <button
          className={`theme-toggle${theme === 'japan' ? ' theme-toggle--japan' : ''}`}
          onClick={switchTheme}
          aria-label={`Switch to ${theme === 'japan' ? 'minimal' : 'Japan'} theme`}
        >
          <span className='theme-toggle__label theme-toggle__label--min'>Min</span>
          <span className='theme-toggle__track'>
            <span className='theme-toggle__thumb' />
          </span>
          <span className='theme-toggle__label theme-toggle__label--jp'>Japan</span>
        </button>
      )}

      <button
        className={`navbar__toggle${menuOpen ? ' open' : ''}`}
        onClick={() => setMenuOpen((o) => !o)}
        aria-label='Toggle menu'
        aria-expanded={menuOpen}
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}
