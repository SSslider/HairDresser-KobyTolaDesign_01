export default function Cancellations() {
  return (
    <div style={{ backgroundColor: '#f5f5f5', color: '#121212', padding: '150px 2rem 5rem', minHeight: '100vh', fontFamily: 'var(--font-sans)' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '3rem', marginBottom: '2rem' }}>מדיניות ביטולים ואיחורים</h1>
        <div style={{ fontSize: '1.1rem', lineHeight: '1.8', opacity: '0.8', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <p><strong>1. תיאום תורים ונוכחות</strong><br/>
          הזמן שלכם יקר לנו, וכך גם זמן של לקוחות אחרים הממתינים לתור. לכן אנו מבקשים לדייק בהגעה לתור שנקבע. איחור של מעל 15 דקות עשוי לגרור קיצור זמן הטיפול או ביטול התור בהתאם לעומס במספרה.
          </p>
          <p><strong>2. ביטול תור</strong><br/>
          ניתן לבטל תור או לדחות מועד תור עד 24 שעות מראש ללא כל חיוב. במידה ואתם חשים ברע, נבקש להודיע בהקדם האפשרי במקום להגיע אל המספרה. ביטול התור בפחות מ-24 שעות או אי-הגעה ללא הודעה (No Show), עלולים לגרור חסימת אפשרות לקביעת תורים בעתיד ללא תשלום מקדמה.
          </p>
          <p><strong>3. ייעוץ מוקדם לכימיה</strong><br/>
          חלק מהטיפולים המורכבים כגון החלקה או בליאג' יחייבו פגישת ייעוץ או שיחה מקדימה לאישור התור ולהבנת הזמן הנדרש לעבודה. המספרה רשאית לדחות הליך כימי במידה ולא בוצע אבחון מקדים או שהשיער אינו עומד במבחן עמידות.
          </p>
        </div>
      </div>
    </div>
  );
}
