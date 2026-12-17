import React, { useEffect, useRef } from 'react';
import { X, Flame } from 'lucide-react';
import { BRAND_INFO } from '../data/mockData';

export default function MenuDetailModal({ item, onClose }) {
  const closeRef = useRef(null);

  // 열리면 닫기 버튼으로 초점을 옮기고, Esc로 닫고, 닫히면 원래 자리로 돌려보냄
  useEffect(() => {
    const opener = document.activeElement;
    const onKey = (event) => { if (event.key === 'Escape') onClose(); };
    closeRef.current?.focus();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      opener?.focus?.({ preventScroll: true });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div 
      onClick={onClose}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(44, 34, 30, 0.65)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '1rem'
      }}
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={item.name}
        style={{
          maxHeight: '90vh',
          overflowY: 'auto',
          wordBreak: 'keep-all',
          backgroundColor: '#FFFFFF',
          borderRadius: '16px',
          width: '100%',
          maxWidth: '520px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
          border: '1px solid var(--border-light)',
          animation: 'fadeIn 0.3s ease'
        }}
      >
        {/* Image Banner */}
        <div style={{ position: 'relative', height: '280px', backgroundColor: '#F4ECE1', overflow: 'hidden' }}>
          <img
            src={item.image}
            alt={item.name}
            style={{ 
              width: '100%', 
              height: '100%', 
              objectFit: item.category === '음료 및 주류' ? 'contain' : 'cover', 
              objectPosition: item.imagePosition || 'center',
              padding: item.category === '음료 및 주류' ? '1rem' : '0'
            }}
          />
          <button
            ref={closeRef}
            type="button"
            aria-label="닫기"
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '12px',
              right: '12px',
              backgroundColor: 'rgba(0,0,0,0.6)',
              color: '#FFFFFF',
              borderRadius: '50%',
              width: '44px',
              height: '44px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <X size={22} />
          </button>
        </div>

        {/* Modal Body */}
        <div style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.25rem 1rem', marginBottom: '0.5rem' }}>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)' }}>{item.name}</h3>
            <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--brand-primary)' }}>
              {item.servingSize ? <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 600, marginRight: '0.3rem' }}>{item.servingSize}</span> : null}
              {item.price.toLocaleString()}원
            </span>

          </div>

          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.25rem', lineHeight: '1.5' }}>
            {item.desc}
          </p>

          {/* Spicy Level */}
          {item.spicyLevel > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', fontSize: '0.875rem' }}>
              <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>맵기 정도:</span>
              <div style={{ display: 'flex', gap: '2px' }}>
                {[...Array(3)].map((_, i) => (
                  <Flame
                    key={i}
                    size={18}
                    fill={i < item.spicyLevel ? '#B83A24' : 'none'}
                    color={i < item.spicyLevel ? '#B83A24' : '#D6C9B8'}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Ingredients list */}
          {item.ingredients && <div style={{
            backgroundColor: 'var(--bg-primary)',
            padding: '1rem',
            borderRadius: '10px',
            marginBottom: '1.5rem'
          }}>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--brand-dark)', marginBottom: '0.5rem' }}>
              들어가는 재료
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {item.ingredients.map((ing, idx) => (
                <span
                  key={idx}
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid var(--border-medium)',
                    padding: '0.25rem 0.6rem',
                    borderRadius: '6px',
                    fontSize: '0.8rem',
                    color: 'var(--text-primary)'
                  }}
                >
                  {ing}
                </span>
              ))}
            </div>
          </div>}

          <a
            href={BRAND_INFO.reservationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
            style={{ width: '100%', minHeight: '52px', backgroundColor: 'var(--brand-primary)', color: '#1E1E1E', fontSize: '1.0625rem', fontWeight: 700 }}
          >
            네이버로 예약하기
          </a>
        </div>
      </div>
    </div>
  );
}
