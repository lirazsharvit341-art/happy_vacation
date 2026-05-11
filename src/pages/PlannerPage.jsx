import { useState } from 'react';
import './PlannerPage.css';

const days = ['יום 1', 'יום 2', 'יום 3', 'יום 4', 'יום 5'];

const initialActivities = {
  'יום 1': [
    { id: 1, time: '09:00', title: 'ביקור במקדש מייג\'י', location: 'שינג\'וקו, טוקיו', duration: '2 שעות', cost: 0, type: '🏯' },
    { id: 2, time: '12:30', title: 'ארוחת צהריים - ראמן', location: 'איצ\'ומה', duration: '1 שעה', cost: 40, type: '🍜' },
    { id: 3, time: '14:00', title: 'פארק אואנו', location: 'אואנו', duration: '2.5 שעות', cost: 0, type: '🌸' },
    { id: 4, time: '19:00', title: 'סיור לילה אקיהבארה', location: 'אקיהבארה', duration: '3 שעות', cost: 80, type: '🎮' },
  ],
  'יום 2': [
    { id: 5, time: '08:00', title: 'שוק הדגים צוקיג\'י', location: 'צוקיג\'י', duration: '2 שעות', cost: 120, type: '🐟' },
    { id: 6, time: '11:00', title: 'מגדל טוקיו', location: 'מינאטו', duration: '1.5 שעות', cost: 150, type: '🗼' },
    { id: 7, time: '15:00', title: 'שכונת שיבויה', location: 'שיבויה', duration: '3 שעות', cost: 0, type: '🛍️' },
  ],
  'יום 3': [
    { id: 8, time: '10:00', title: 'ביקור בהר פוג\'י', location: 'יאמנאשי', duration: '6 שעות', cost: 200, type: '🗻' },
    { id: 9, time: '18:00', title: 'אוֹנסן (מרחץ חמים)', location: 'הקיואן', duration: '2 שעות', cost: 180, type: '♨️' },
  ],
};

const PlannerPage = () => {
  const [activeDay, setActiveDay] = useState('יום 1');
  const [activities, setActivities] = useState(initialActivities);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newActivity, setNewActivity] = useState({ time: '', title: '', location: '', duration: '', cost: 0, type: '📍' });

  const currentActivities = activities[activeDay] || [];
  const dailyCost = currentActivities.reduce((sum, a) => sum + (a.cost || 0), 0);
  const totalCost = Object.values(activities).flat().reduce((sum, a) => sum + (a.cost || 0), 0);

  const handleAddActivity = () => {
    if (!newActivity.title || !newActivity.time) return;
    const updated = {
      ...activities,
      [activeDay]: [...(activities[activeDay] || []), { ...newActivity, id: Date.now() }]
        .sort((a, b) => a.time.localeCompare(b.time)),
    };
    setActivities(updated);
    setNewActivity({ time: '', title: '', location: '', duration: '', cost: 0, type: '📍' });
    setShowAddForm(false);
  };

  const handleRemove = (id) => {
    setActivities({
      ...activities,
      [activeDay]: activities[activeDay].filter(a => a.id !== id),
    });
  };

  return (
    <div className="page-wrapper planner-page animate-fade-in">
      <div className="container">
        {/* Header */}
        <div className="planner-header">
          <div>
            <h1 className="planner-title">🗓️ מסלול הטיול שלי</h1>
            <p className="planner-subtitle">טוקיו, יפן • 12–22 אפריל 2025</p>
          </div>
          <div className="planner-total-cost">
            <span className="cost-label">סה"כ עלות</span>
            <span className="cost-value">₪{totalCost.toLocaleString()}</span>
          </div>
        </div>

        {/* Day Tabs */}
        <div className="day-tabs">
          {days.map(day => (
            <button
              key={day}
              className={`day-tab ${activeDay === day ? 'active' : ''}`}
              onClick={() => setActiveDay(day)}
            >
              {day}
              {activities[day] && (
                <span className="day-tab-count">{activities[day].length}</span>
              )}
            </button>
          ))}
        </div>

        {/* Timeline */}
        <div className="planner-layout">
          <div className="timeline">
            <div className="timeline-header">
              <h2 className="timeline-day-title">{activeDay}</h2>
              <span className="timeline-daily-cost">עלות יומית: ₪{dailyCost}</span>
            </div>

            {currentActivities.length === 0 ? (
              <div className="empty-day">
                <span>📭</span>
                <p>אין פעילויות עדיין ליום זה</p>
              </div>
            ) : (
              <div className="timeline-list">
                {currentActivities.map((act, idx) => (
                  <div key={act.id} className="timeline-item animate-fade-in-up" style={{animationDelay:`${idx*0.08}s`}}>
                    <div className="timeline-time">
                      <span className="time-label">{act.time}</span>
                      <div className="timeline-dot" />
                      {idx < currentActivities.length - 1 && <div className="timeline-line" />}
                    </div>
                    <div className="timeline-card card">
                      <div className="timeline-card-header">
                        <span className="act-type">{act.type}</span>
                        <h3 className="act-title">{act.title}</h3>
                        <button className="act-remove-btn" onClick={() => handleRemove(act.id)}>✕</button>
                      </div>
                      <p className="act-location">📍 {act.location}</p>
                      <div className="act-meta">
                        <span className="act-duration">⏱️ {act.duration}</span>
                        <span className={`act-cost ${act.cost === 0 ? 'free' : ''}`}>
                          {act.cost === 0 ? '✅ חינם' : `💰 ₪${act.cost}`}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Add Activity */}
            {!showAddForm ? (
              <button className="add-activity-btn" onClick={() => setShowAddForm(true)}>
                ＋ הוסף פעילות
              </button>
            ) : (
              <div className="add-form card">
                <h3>הוסף פעילות חדשה</h3>
                <div className="add-form-grid">
                  <input placeholder="⏰ שעה (09:00)" value={newActivity.time} onChange={e => setNewActivity({...newActivity, time: e.target.value})} className="booking-input" />
                  <input placeholder="📍 שם הפעילות" value={newActivity.title} onChange={e => setNewActivity({...newActivity, title: e.target.value})} className="booking-input" />
                  <input placeholder="📌 מיקום" value={newActivity.location} onChange={e => setNewActivity({...newActivity, location: e.target.value})} className="booking-input" />
                  <input placeholder="⏱️ משך זמן" value={newActivity.duration} onChange={e => setNewActivity({...newActivity, duration: e.target.value})} className="booking-input" />
                  <input type="number" placeholder="💰 עלות (₪)" value={newActivity.cost} onChange={e => setNewActivity({...newActivity, cost: +e.target.value})} className="booking-input" />
                  <input placeholder="📣 אייקון (🏯🍜🛍️...)" value={newActivity.type} onChange={e => setNewActivity({...newActivity, type: e.target.value})} className="booking-input" />
                </div>
                <div className="add-form-actions">
                  <button className="btn btn-accent" onClick={handleAddActivity}>שמור</button>
                  <button className="btn btn-outline" onClick={() => setShowAddForm(false)}>ביטול</button>
                </div>
              </div>
            )}
          </div>

          {/* Summary Sidebar */}
          <aside className="planner-sidebar">
            <div className="summary-card card">
              <h3 className="summary-title">📊 סיכום הטיול</h3>
              {days.map(day => (
                <div key={day} className="summary-row">
                  <span className="summary-day">{day}</span>
                  <span className="summary-count">{(activities[day] || []).length} פעילויות</span>
                  <span className="summary-cost">₪{(activities[day] || []).reduce((s,a)=>s+(a.cost||0),0)}</span>
                </div>
              ))}
              <div className="summary-total">
                <span>סה"כ</span>
                <span>₪{totalCost.toLocaleString()}</span>
              </div>
            </div>

            <div className="tips-card card">
              <h3 className="tips-title">💡 טיפים לטיול</h3>
              <ul className="tips-list">
                <li>📱 הורד מפות אופליין לפני הטיסה</li>
                <li>🪙 קנה כרטיס IC לתחבורה</li>
                <li>🍱 נסה קונביני יפני — מעולה!</li>
                <li>👟 לבש נעליים נוחות לרחובות</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default PlannerPage;
