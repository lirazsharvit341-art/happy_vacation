import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import TripCard from '../components/TripCard/TripCard';
import SearchBar from '../components/SearchBar/SearchBar';
import './SearchPage.css';

const allDestinations = [
  { id: 1, destination: 'טוקיו', country: 'יפן', dates: null, image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80', rating: 4.9, price: 4200, category: '🌸 אסיה' },
  { id: 2, destination: 'פריז', country: 'צרפת', dates: null, image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80', rating: 4.8, price: 3800, category: '🗼 אירופה' },
  { id: 3, destination: 'ברצלונה', country: 'ספרד', dates: null, image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=600&q=80', rating: 4.7, price: 2900, category: '🌊 ים תיכון' },
  { id: 4, destination: 'בנגקוק', country: 'תאילנד', dates: null, image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=600&q=80', rating: 4.6, price: 2500, category: '🏝️ אסיה' },
  { id: 5, destination: 'רומא', country: 'איטליה', dates: null, image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=600&q=80', rating: 4.8, price: 3200, category: '🏛️ אירופה' },
  { id: 6, destination: 'מלדיביים', country: 'האיים המלדיביים', dates: null, image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80', rating: 5.0, price: 8500, category: '🌴 אוקיינוס' },
  { id: 7, destination: 'ניו יורק', country: 'ארה"ב', dates: null, image: 'https://images.unsplash.com/photo-1485871981521-5b1fd3805579?w=600&q=80', rating: 4.7, price: 5200, category: '🌆 ערים' },
  { id: 8, destination: 'דובאי', country: 'איחוד האמירויות', dates: null, image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80', rating: 4.6, price: 3900, category: '🏙️ מזרח תיכון' },
  { id: 9, destination: 'אמסטרדם', country: 'הולנד', dates: null, image: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5702?w=600&q=80', rating: 4.7, price: 3100, category: '🚲 אירופה' },
];

const filters = ['הכל', 'אסיה', 'אירופה', 'אמריקה', 'מזרח תיכון', 'אוקיינוס'];
const sortOptions = ['מומלץ', 'מחיר: נמוך לגבוה', 'מחיר: גבוה לנמוך', 'דירוג'];

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [activeFilter, setActiveFilter] = useState('הכל');
  const [sortBy, setSortBy] = useState('מומלץ');
  const [priceRange, setPriceRange] = useState(10000);

  let results = allDestinations.filter(d => {
    const matchQuery = !query || d.destination.includes(query) || d.country.includes(query);
    const matchFilter = activeFilter === 'הכל' || d.category.includes(activeFilter);
    const matchPrice = d.price <= priceRange;
    return matchQuery && matchFilter && matchPrice;
  });

  if (sortBy === 'מחיר: נמוך לגבוה') results = [...results].sort((a,b) => a.price - b.price);
  if (sortBy === 'מחיר: גבוה לנמוך') results = [...results].sort((a,b) => b.price - a.price);
  if (sortBy === 'דירוג') results = [...results].sort((a,b) => b.rating - a.rating);

  return (
    <div className="page-wrapper search-page animate-fade-in">
      <div className="search-page-header">
        <div className="container">
          <h1 className="search-page-title">
            {query ? `תוצאות עבור: "${query}"` : '🔍 חפש יעדים'}
          </h1>
          <div className="search-page-bar">
            <SearchBar large />
          </div>
        </div>
      </div>

      <div className="container search-layout">
        {/* Sidebar Filters */}
        <aside className="search-sidebar">
          <div className="filter-box">
            <h3 className="filter-title">🌍 אזור</h3>
            <div className="filter-chips">
              {filters.map(f => (
                <button
                  key={f}
                  className={`filter-chip ${activeFilter === f ? 'active' : ''}`}
                  onClick={() => setActiveFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-box">
            <h3 className="filter-title">💰 תקציב מקסימלי</h3>
            <input
              type="range"
              min="1000"
              max="10000"
              step="500"
              value={priceRange}
              onChange={e => setPriceRange(Number(e.target.value))}
              className="price-slider"
            />
            <div className="price-label">עד ₪{priceRange.toLocaleString()}</div>
          </div>

          <div className="filter-box">
            <h3 className="filter-title">↕️ מיון לפי</h3>
            <div className="sort-options">
              {sortOptions.map(s => (
                <button
                  key={s}
                  className={`sort-btn ${sortBy === s ? 'active' : ''}`}
                  onClick={() => setSortBy(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Results */}
        <main className="search-results">
          <div className="results-info">
            <span className="results-count">{results.length} יעדים נמצאו</span>
          </div>
          {results.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">🔭</span>
              <h3>לא נמצאו יעדים</h3>
              <p>נסה לשנות את הסינון או לחפש מילה אחרת</p>
            </div>
          ) : (
            <div className="results-grid">
              {results.map(t => <TripCard key={t.id} trip={t} />)}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default SearchPage;
