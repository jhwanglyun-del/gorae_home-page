import React from 'react';
import { BRAND_INFO } from '../data/mockData';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <img src="/images/logo_small.webp" alt="" width="64" height="62" loading="lazy" />
        <div>
          <strong>수제햄 고래부대찌개 오창본점</strong>
          <p>{BRAND_INFO.address}</p>
          <p>전화 {BRAND_INFO.phone}</p>
          <p>가맹 문의 {BRAND_INFO.franchisePhone}</p>
        </div>
        <div className="footer-links">
          <a href={BRAND_INFO.naverPlaceUrl} target="_blank" rel="noopener noreferrer">네이버 플레이스</a>
          <a href={BRAND_INFO.smartStoreUrl} target="_blank" rel="noopener noreferrer">네이버 스마트스토어</a>
        </div>
        <p className="copyright">© 2011–{new Date().getFullYear()} 수제햄 고래부대찌개</p>
      </div>
    </footer>
  );
}
