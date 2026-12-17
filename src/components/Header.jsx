import React, { useState } from 'react';
import { Menu as MenuIcon, X } from 'lucide-react';
import { BRAND_INFO } from '../data/mockData';

const NAV_LINKS = [
  { label: '이야기', href: '#story' },
  { label: '수제햄', href: '#ham' },
  { label: '연혁', href: '#history' },
  { label: '메뉴', href: '#menu' },
  { label: '오시는 길', href: '#store' },
  { label: '매장·가맹', href: '#franchise' },
];

export default function Header({ currentPath, user, onNavigate, onOpenAuth, onSignOut }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isSubPage = currentPath === '/admin' || currentPath === '/signup';

  const goToSection = (event, href) => {
    setMenuOpen(false);
    if (!isSubPage) return;
    event.preventDefault();
    onNavigate('/');
    setTimeout(() => document.querySelector(href)?.scrollIntoView(), 100);
  };

  const userName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || '회원';
  const account = user ? (
    <>
      <span className="user-name">{userName} 님</span>
      <button type="button" className="text-button" onClick={onSignOut}>로그아웃</button>
    </>
  ) : (
    <button type="button" className="text-button" onClick={() => { setMenuOpen(false); onOpenAuth('login'); }}>로그인</button>
  );

  return (
    <header className="site-header">
      <div className="container site-header-row">
        <a className="site-brand" href="/" onClick={(event) => { event.preventDefault(); setMenuOpen(false); onNavigate('/'); }}>
          <img src="/images/logo_small.webp" alt="" width="44" height="42" />
          <span>수제햄 고래부대찌개</span>
        </a>

        {currentPath === '/admin' ? (
          <button type="button" className="text-button" onClick={() => onNavigate('/')}>홈으로</button>
        ) : (
          <>
            <nav className="desktop-nav" aria-label="주요 메뉴">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} onClick={(event) => goToSection(event, link.href)}>{link.label}</a>
              ))}
            </nav>
            <div className="desktop-account">
              {account}
              <a className="header-reserve" href={BRAND_INFO.reservationUrl} target="_blank" rel="noopener noreferrer">예약하기</a>
            </div>
            <button type="button" className="mobile-menu-btn" aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={28} /> : <MenuIcon size={28} />}
            </button>
          </>
        )}
      </div>

      {menuOpen && (
        <nav className="mobile-nav-dropdown" aria-label="주요 메뉴">
          {NAV_LINKS.map((link) => (
            <a key={link.href} className="mobile-nav-link" href={link.href} onClick={(event) => goToSection(event, link.href)}>{link.label}</a>
          ))}
          <div className="mobile-account">{account}</div>
        </nav>
      )}
    </header>
  );
}
