import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './DestinationPage.css';

const destinations = {
  1: { destination: 'טוקיו', country: 'יפן', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1600&q=80', rating: 4.9, price: 4200, category: '🌸 אסיה', description: 'טוקיו — בירת יפן, עיר הנוצצת בין מסורת ועתיד. רחובות אורות ניאון, מקדשים עתיקים, אוכל מדהים ותרבות ייחודית שתשאיר אתכם המומים.', highlights: ["🏯 מקדש מייג'י", '🍣 שוק המזון צוקיג\'י', '🌸 פארק אואנו', '🎢 דיסנילנד טוקיו', '🗼 מגדל טוקיו'], gallery: ['https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80', 'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?w=800&q=80', 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&q=80'] },
  2: { destination: 'פריז', country: 'צרפת', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1600&q=80', rating: 4.8, price: 3800, category: '🗼 אירופה', description: 'פריז — עיר האורות, עיר האהבה. מגדל אייפל, מוזיאון הלובר, קפה צרפתי ואווירה שלא תשכחו לעולם.', highlights: ['🗼 מגדל אייפל', '🎨 מוזיאון הלובר', '🥐 בולנז׳רי מקומית', '🌷 גנים בורסקאים', '🛍️ שאנז אליזה'], gallery: ['https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80', 'https://images.unsplash.com/photo-1549144511-f099e773c147?w=800&q=80', 'https://images.unsplash.com/photo-1431274172761-fcdab704a114?w=800&q=80'] },
  3: { destination: 'ברצלונה', country: 'ספרד', image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=1600&q=80', rating: 4.7, price: 2900, category: '🌊 ים תיכון', description: 'ברצלונה — עיר ים תיכונית עם אדריכלות גאאודי, טפאס טעימים ואנרגיה שלא נגמרת.', highlights: ['⛪ לה סגרדה פמיליה', '🌊 חופי הים', '🎨 ברי גאוטיק', '🍷 טפאס ויין', '🦜 לה רמבלה'], gallery: ['https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800&q=80', 'https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?w=800&q=80', 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800&q=80'] },
  4: { destination: 'בנגקוק', country: 'תאילנד', image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=1600&q=80', rating: 4.6, price: 2500, category: '🏝️ אסיה', description: 'בנגקוק — עיר האנרגיה, הצבע והחיים. מקדשים זהובים, שוקי לילה, אוכל רחוב ותרבות בודהיסטית עשירה.', highlights: ['🏯 מקדש ואט פרא קאו', '🌊 שוק הצף', '🌃 שוק לילה', '🛺 טוק-טוק', '🍜 אוכל רחוב'], gallery: ['https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=800&q=80', 'https://images.unsplash.com/photo-1563492065599-3520f775eeed?w=800&q=80', 'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&q=80'] },
  5: { destination: 'רומא', country: 'איטליה', image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=1600&q=80', rating: 4.8, price: 3200, category: '🏛️ אירופה', description: 'רומא — עיר הנצח. הקולוסיאום, הוותיקן, פסטה טרייה ואווירה היסטורית שתחזיר אתכם אלפי שנים אחורה.', highlights: ['🏛️ הקולוסיאום', '⛪ הוותיקן', '⛲ מזרקת טרווי', '🍕 פיצה אמיתית', '🛵 גלאטו ורחובות'], gallery: ['https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80', 'https://images.unsplash.com/photo-1568059596604-6e2e71b1e3ad?w=800&q=80', 'https://images.unsplash.com/photo-1529260830199-42c24126f198?w=800&q=80'] },
  6: { destination: 'מלדיביים', country: 'האיים המלדיביים', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80', rating: 5.0, price: 8500, category: '🌴 אוקיינוס', description: 'המלדיביים — גן עדן על פני האדמה. מים טורקיז שקופים, בונגלאות על המים וצלילה בחיי ים עשירים.', highlights: ['🤿 צלילה', '🏖️ חוף פרטי', '🌅 שקיעה', '🐠 חיי ים', '🍹 ספא על המים'], gallery: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80', 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80', 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&q=80'] },
};

const DestinationPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dest = destinations[id] || destinations[1];
  const [activeImg, setActiveImg] = useState(0);

  return (
    <div className="page-wrapper dest-page animate-fade-in">
      {/* Hero */}
      <div className="dest-hero">
        <img src={dest.gallery[activeImg] || dest.image} alt={dest.destination} className="dest-hero-img" />
        <div className="dest-hero-overlay" />
        <button className="dest-back-btn" onClick={() => navigate(-1)}>← חזור</button>
        <div className="dest-hero-info">
          <span className="badge badge-accent">{dest.category}</span>
          <h1 className="dest-hero-title">{dest.destination}</h1>
          <p className="dest-hero-country">📍 {dest.country}</p>
        </div>
      </div>

      {/* Gallery Thumbs */}
      <div className="container dest-gallery">
        {dest.gallery.map((img, i) => (
          <button key={i} className={`gallery-thumb ${activeImg === i ? 'active' : ''}`} onClick={() => setActiveImg(i)}>
            <img src={img} alt="" />
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="container dest-layout">
        <div className="dest-main">
          <div className="dest-stats-row">
            <div className="dest-stat"><span className="stat-icon">⭐</span><strong>{dest.rating}</strong><small>דירוג</small></div>
            <div className="dest-stat"><span className="stat-icon">💰</span><strong>₪{dest.price.toLocaleString()}</strong><small>לאדם</small></div>
            <div className="dest-stat"><span className="stat-icon">🌍</span><strong>{dest.country}</strong><small>מדינה</small></div>
          </div>
          <section className="dest-section">
            <h2 className="dest-section-title">על היעד</h2>
            <p className="dest-description">{dest.description}</p>
          </section>
          <section className="dest-section">
            <h2 className="dest-section-title">אטרקציות מובילות</h2>
            <ul className="highlights-list">
              {dest.highlights.map((h, i) => <li key={i} className="highlight-item">{h}</li>)}
            </ul>
          </section>
        </div>

        {/* Booking Card */}
        <aside className="dest-booking-card card">
          <div className="booking-price">
            <span>₪{dest.price.toLocaleString()}</span>
            <small>/ לאדם</small>
          </div>
          <div className="booking-form">
            <label className="booking-label">📅 תאריך יציאה</label>
            <input type="date" className="booking-input" />
            <label className="booking-label">📅 תאריך חזרה</label>
            <input type="date" className="booking-input" />
            <label className="booking-label">👥 מספר נוסעים</label>
            <select className="booking-input">
              {[1,2,3,4,5,6].map(n => <option key={n}>{n} נוסעים</option>)}
            </select>
          </div>
          <button className="btn btn-accent" style={{width:'100%', justifyContent:'center', marginTop:'16px'}}>
            ✈️ הוסף למסלול
          </button>
          <button className="btn btn-outline" style={{width:'100%', justifyContent:'center', marginTop:'8px'}}>
            🔖 שמור לרשימה
          </button>
        </aside>
      </div>
    </div>
  );
};

export default DestinationPage;
