import { Link } from 'react-router-dom';
import SearchBar from '../components/SearchBar/SearchBar';
import TripCard from '../components/TripCard/TripCard';
import './HomePage.css';

const myTrips = [
  {
    id: 1,
    destination: 'טוקיו',
    country: 'יפן',
    dates: '12–22 אפריל 2025',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80',
    rating: 4.9,
    price: 4200,
    category: '🌸 אסיה',
  },
  {
    id: 2,
    destination: 'פריז',
    country: 'צרפת',
    dates: '5–12 יוני 2025',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80',
    rating: 4.8,
    price: 3800,
    category: '🗼 אירופה',
  },
  {
    id: 3,
    destination: 'ברצלונה',
    country: 'ספרד',
    dates: '1–8 יולי 2025',
    image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=600&q=80',
    rating: 4.7,
    price: 2900,
    category: '🌊 ים תיכון',
  },
];

const recommended = [
  {
    id: 4,
    destination: 'בקוק',
    country: 'תאילנד',
    dates: null,
    image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=600&q=80',
    rating: 4.6,
    price: 2500,
    category: '🏝️ אסיה',
  },
  {
    id: 5,
    destination: 'רומא',
    country: 'איטליה',
    dates: null,
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=600&q=80',
    rating: 4.8,
    price: 3200,
    category: '🏛️ אירופה',
  },
  {
    id: 6,
    destination: 'מלדיביים',
    country: 'האיים המלדיביים',
    dates: null,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
    rating: 5.0,
    price: 8500,
    category: '🌴 אוקיינוס',
  },
];

const HomePage = () => (
  <div className="page-wrapper home-page animate-fade-in">

    {/* Hero */}
    <section className="hero">
      <div className="hero-bg">
        <img
          src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1600&q=80"
          alt="airplane flying above clouds"
          className="hero-bg-img"
        />
        <div className="hero-overlay" />
      </div>
      <div className="container hero-content">
        <div className="hero-badge badge badge-accent animate-fade-in-up" style={{animationDelay:'0.1s'}}>
          ✈️ תכנן את החופשה המושלמת שלך
        </div>
        <h1 className="hero-title animate-fade-in-up" style={{animationDelay:'0.2s'}}>
          כל חופשה מתחילה<br />
          <span className="hero-title-accent">בחיוך אחד</span>
        </h1>
        <p className="hero-sub animate-fade-in-up" style={{animationDelay:'0.3s'}}>
          חפש יעדים, תכנן מסלולים ושמור את רגעי הקסם שלך — הכל במקום אחד.
        </p>
        <div className="hero-search animate-fade-in-up" style={{animationDelay:'0.4s'}}>
          <SearchBar large />
        </div>
        <div className="hero-stats animate-fade-in-up" style={{animationDelay:'0.5s'}}>
          <div className="hero-stat"><strong>50,000+</strong><span>יעדים</span></div>
          <div className="hero-stat-divider" />
          <div className="hero-stat"><strong>120+</strong><span>מדינות</span></div>
          <div className="hero-stat-divider" />
          <div className="hero-stat"><strong>4.9 ⭐</strong><span>דירוג</span></div>
        </div>
      </div>
    </section>

    {/* My Trips */}
    <section className="section container">
      <div className="section-header">
        <h2 className="section-title">✈️ החופשות שלי</h2>
        <Link to="/planner" className="section-link">לכל המסלולים ←</Link>
      </div>
      <div className="trips-grid">
        {myTrips.map(t => <TripCard key={t.id} trip={t} />)}
      </div>
    </section>

    {/* Categories */}
    <section className="categories-section">
      <div className="container">
        <h2 className="section-title">🗺️ גלה לפי קטגוריה</h2>
        <div className="categories-row">
          {['🏖️ חופים', '🏔️ הרים', '🏛️ תרבות', '🌆 ערים', '🌴 טרופי', '❄️ חורף'].map(cat => (
            <Link to="/search" key={cat} className="category-chip">{cat}</Link>
          ))}
        </div>
      </div>
    </section>

    {/* Recommended */}
    <section className="section container">
      <div className="section-header">
        <h2 className="section-title">🔥 מומלצים עבורך</h2>
        <Link to="/search" className="section-link">לכל היעדים ←</Link>
      </div>
      <div className="trips-grid">
        {recommended.map(t => <TripCard key={t.id} trip={t} />)}
      </div>
    </section>

    {/* CTA Banner */}
    <section className="cta-section container">
      <div className="cta-banner">
        <div className="cta-text">
          <h2>מוכן לתכנן את ההרפתקה הבאה?</h2>
          <p>צור חשבון חינמי ותתחיל לתכנן את חופשת חייך עוד היום.</p>
        </div>
        <div className="cta-actions">
          <Link to="/register" className="btn btn-accent">התחל בחינם 🚀</Link>
          <Link to="/search" className="btn btn-outline" style={{color:'white', borderColor:'white'}}>גלה יעדים</Link>
        </div>
      </div>
    </section>

  </div>
);

export default HomePage;
