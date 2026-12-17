import React, { useState, useMemo } from 'react';
import { BRAND_INFO, MENU_ITEMS, SIGNATURE_MENU_IDS } from '../data/mockData';
import { STORY, HISTORY, AWARDS, HOW_TO_EAT, STORES } from '../data/brandStory';
import MenuDetailModal from '../components/MenuDetailModal';
import { Calendar, MapPin, PhoneCall } from 'lucide-react';
import './HomePage.css';

const SIGNATURE = '대표 메뉴';
const CATEGORIES = [SIGNATURE, '추천 세트', '부대전골/단품', '소불고기', '포장 이벤트', '사이드 별미', '추가 사리', '음료 및 주류', '전체'];
const telHref = (number) => `tel:${number.replace(/-/g, '')}`;
const external = { target: '_blank', rel: 'noopener noreferrer' };

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState(SIGNATURE);
  const [selectedMenu, setSelectedMenu] = useState(null);

  const visibleItems = useMemo(() => {
    if (activeCategory === SIGNATURE) return SIGNATURE_MENU_IDS.map((id) => MENU_ITEMS.find((item) => item.id === id));
    if (activeCategory === '전체') return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <main className="home">
      <section className="hero" aria-label="수제햄 고래부대찌개 소개">
        <img className="hero-photo" src="/images/hero.webp" width="1024" height="683" fetchPriority="high" alt="꽃 모양 수제햄을 가득 올린 고래정통 꽃부대찌개" />
        <div className="container hero-copy">
          <h1>내 딸에게<br />먹이고 싶은 햄,<br />그래서 직접<br className="wide-only" /> 만들었습니다</h1>
          <p>2011년부터 청주 오창에서 끓여 온 부대찌개입니다. 햄은 직접 만들고, 육수는 상황버섯으로 냅니다.</p>
          <div className="actions">
            <a className="btn btn-coral" href={BRAND_INFO.reservationUrl} {...external}>네이버로 예약하기</a>
            <a className="btn btn-line" href="#menu">메뉴 보기</a>
          </div>
        </div>
      </section>

      <section id="story" className="story">
        <div className="question">
          <div className="container"><h2>{STORY.question}</h2></div>
        </div>
        <div className="container letter">
          <div className="owner">
            <h3>한 손님의 질문에서 수제햄이 시작됐습니다</h3>
            <img src="/images/owner.webp" width="1000" height="1615" loading="lazy" alt="한식대가 조리복을 입은 수제햄 고래부대찌개 대표 조황륜" />
          </div>
          <div>
            {STORY.paragraphs.map((text) => <p key={text}>{text}</p>)}
            <p className="sign">{STORY.sign}</p>
          </div>
        </div>
      </section>

      <section id="ham" className="ham">
        <div className="ham-main">
          <img src="/images/ham_artisan.webp" width="1024" height="680" loading="lazy" alt="작업대에서 수제 소시지를 만드는 모습" />
          <div className="ham-copy">
            <h2>수제고집</h2>
            <p>햄학교에서 배운 남편이 개발한 레시피로 햄과 소시지를 직접 만듭니다. 손이 더 가더라도, 넣지 않기로 한 것은 끝까지 넣지 않습니다.</p>
            <ol>
              <li>국내산 돈육으로 매일 직접 만듭니다</li>
              <li>
                3무1저(무방부제, 무색소, 무전분, 저염식)의 원칙을 지킵니다<br />아질산나트륨도 넣지 않습니다
              </li>
              <li>육수는 상황버섯으로 냅니다</li>
            </ol>
          </div>
        </div>
        <div className="container principles">
          <div>
            <h3>손님들께 가장 많이 듣는 말</h3>
            <p>“끝맛이 깔끔하다”, “먹고 나서 더부룩하지 않다”. 저희가 가장 아끼는 칭찬입니다.</p>
          </div>
          <div>
            <h3>우리 공장에서 만듭니다</h3>
            <p>국내산 돈육으로 만든 햄부터 양념장까지, 축산물 HACCP 인증을 받은 고래푸드에서 만듭니다. 그래서 어느 매장에서나 같은 햄과 양념장을 드실 수 있습니다.</p>
          </div>
        </div>
      </section>

      <section id="history" className="history">
        <div className="container">
          <h2>원칙을 지키면<br />맛을 지킵니다</h2>
          <ol>
            {HISTORY.map((item) => (
              <li key={item.year}>
                <span className="year">{item.year}</span>
                <div><h3>{item.title}</h3><p>{item.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="awards" className="history awards">
        <div className="container">
          <h2>고집을 알아봐 주셨습니다</h2>
          <img src="/images/awards_entrance.webp" width="1800" height="1119" loading="lazy" alt="오창본점 현관에 걸린 대한민국 신지식인 현판, 한식대가 인증서와 메달, 최우수상 상장" />
          <ol>
            {AWARDS.map((item) => (
              <li key={item.title}>
                <span className="year">{item.year}</span>
                <div><h3>{item.title}</h3><p>{item.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="menu" className="menu">
        <div className="container">
          <h2>메뉴</h2>
          <div className="tabs" role="group" aria-label="메뉴 종류">
            {CATEGORIES.map((category) => (
              <button key={category} type="button" aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>
                {category}
              </button>
            ))}
          </div>
          <div className="dishes">
            {visibleItems.map((item) => (
              <button key={item.id} type="button" className="dish" onClick={() => setSelectedMenu(item)}>
                <img className={item.category === '음료 및 주류' ? 'contain' : undefined} src={item.image} style={{ objectPosition: item.imagePosition }} alt="" width="600" height="450" loading="lazy" />
                <span className="dish-name">{item.name}</span>
                <span className="dish-price">{item.price.toLocaleString()}원</span>
                <span className="dish-desc">{item.desc}</span>
              </button>
            ))}
          </div>
          <div className="order-notes">
            <h3>주문 전에 알려드려요</h3>
            <ul>
              <li>부대찌개와 전골을 주문하시면 밥과 라면사리를 무한으로 드립니다. 육수 추가도 무료입니다.</li>
              <li>초등학교 4학년 이상은 1인 1인분 주문을 부탁드립니다. 1~3학년은 어린이 메뉴를 고르실 수 있고, 미취학 어린이는 무료입니다.</li>
              <li>소불고기는 공깃밥이 별도입니다.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="how" className="how">
        <div className="container">
          <h2>고래부대찌개<br />맛있게 드시는 순서</h2>
          <ol>
            {HOW_TO_EAT.map((step) => <li key={step.title}><h3>{step.title}</h3><p>{step.text}</p></li>)}
          </ol>
        </div>
      </section>

      <section id="store" className="visit">
        <img src="/images/interior_wide.webp" width="904" height="336" loading="lazy" alt="원목 식탁이 놓인 오창본점 매장 안" />
        <div className="container visit-grid">
          <div>
            <h2>오창본점으로<br />오세요</h2>
            <p>점심 식사, 가족 외식, 회식 모두 좋습니다. 단체로 오실 때는 미리 예약해 주시면 자리를 준비해 두겠습니다.</p>
            <div className="actions">
              <a className="btn btn-coral" href={BRAND_INFO.reservationUrl} {...external}>네이버로 예약하기</a>
              <a className="btn btn-line" href={BRAND_INFO.naverPlaceUrl} {...external}>지도와 후기 보기</a>
            </div>
          </div>
          <dl>
            <dt>주소</dt><dd>{BRAND_INFO.address}</dd>
            <dt>영업시간</dt><dd>{BRAND_INFO.businessHours}</dd>
            <dt>쉬는 시간</dt><dd>{BRAND_INFO.breakTime}</dd>
            <dt>마지막 주문</dt><dd>{BRAND_INFO.lastOrder}</dd>
            <dt>휴무</dt><dd>{BRAND_INFO.holidays}</dd>
            <dt>주차</dt><dd>건물 바로 뒤 주차장</dd>
            <dt>전화</dt><dd><a href={telHref(BRAND_INFO.phone)}>{BRAND_INFO.phone}</a></dd>
          </dl>
        </div>
      </section>

      <section id="franchise" className="franchise">
        <div className="container">
          <h2>같은 햄으로 끓이는<br />고래부대찌개 매장</h2>
          <ul className="stores">
            {STORES.map((store) => (
              <li key={store.name}>
                <strong>{store.name}</strong>
                {store.mapUrl && <a href={store.mapUrl} aria-label={`${store.name} 길찾기`} {...external}>길찾기</a>}
                <span>{store.area}</span>
              </li>
            ))}
          </ul>
          <div className="contact">
            <div>
              <h3>가맹을 생각하고 계신가요?</h3>
              <p>수제햄 부대찌개를 함께 지켜 갈 점주님을 기다립니다. 대표가 직접 상담해 드립니다.</p>
            </div>
            <a className="btn btn-black" href={telHref(BRAND_INFO.franchisePhone)}>가맹 상담 {BRAND_INFO.franchisePhone}</a>
          </div>
          <div className="contact">
            <div>
              <h3>집에서도 드실 수 있습니다</h3>
              <p>수제햄과 밀키트를 네이버 스마트스토어에서 주문하실 수 있습니다.</p>
            </div>
            <a className="btn btn-outline" href={BRAND_INFO.smartStoreUrl} {...external}>스마트스토어 가기</a>
          </div>
        </div>
      </section>

      {selectedMenu && <MenuDetailModal item={selectedMenu} onClose={() => setSelectedMenu(null)} />}

      <nav className="floating-quick-bar" aria-label="빠른 연결">
        <a href={telHref(BRAND_INFO.phone)}><PhoneCall size={20} aria-hidden="true" />전화</a>
        <a href={BRAND_INFO.naverPlaceUrl} {...external}><MapPin size={20} aria-hidden="true" />길찾기</a>
        <a className="primary" href={BRAND_INFO.reservationUrl} {...external}><Calendar size={20} aria-hidden="true" />예약하기</a>
      </nav>
    </main>
  );
}
