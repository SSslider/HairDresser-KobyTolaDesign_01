export default function Accessibility() {
  return (
    <div style={{ backgroundColor: '#f5f5f5', color: '#121212', padding: '150px 2rem 5rem', minHeight: '100vh', fontFamily: 'var(--font-sans)' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '3rem', marginBottom: '2rem' }}>הצהרת נגישות</h1>
        <div style={{ fontSize: '1.1rem', lineHeight: '1.8', opacity: '0.8', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <p><strong>מספרת רפאל פיסול שיער רואה חשיבות עליונה בהענקת שירות שיוויוני ונגיש.</strong><br/>
          אנו פועלים לקידום הנגישות ומשקיעים מאמצים רבים כדי להפוך את האתר לנגיש לכלל האוכלוסייה, כולל אנשים עם מוגבלויות.
          </p>
          <p><strong>1. התאמות שבוצעו באתר</strong><br/>
          האתר נבנה תוך התאמה לתקן הישראלי (ת"י 5568) ולדרישות המסמך הבינלאומי WCAG 2.1 ברמת AA. מותקן באתר תפריט נגישות המאפשר גלישה באמצעות מקלדת, ניגודיות צבעים, שליטה בגדלי פונט והסתרת אנימציות. כל התמונות כוללות טקסט חלופי (Alt text).
          </p>
          <p><strong>2. תאימות לדפדפנים וכלים</strong><br/>
          האתר פועל באופן אופטימלי בדפדפנים העדכניים: Chrome, Firefox, Edge, Safari. הוא תומך בכל תוכנות הקראת המסך הנפוצות כגון NVDA ו-JAWS.
          </p>
          <p><strong>3. עבודה מתמשכת וסייגים</strong><br/>
          למרות המאמצים לאפשר גלישה נגישה בכל הדפים, ייתכן שיתגלו דפים שטרם הונגשו במלואם. אנו ממשיכים לשפר ולעדכן את ההנגשה.
          </p>
          <p><strong>4. יצירת קשר בנושאי נגישות</strong><br/>
          אם נתקלתם בבעיה או שיש לכם הצעה לשיפור הנגישות, נשמח לשמוע מכם ולסייע באמצעות מייל: accessibility@rafael-hair.co.il או בטלפון: 050-1234567. אחראי נגישות: צוות רפאל.
          </p>
          <p><em>תאריך עדכון אחרון: מרץ 2026</em></p>
        </div>
      </div>
    </div>
  );
}
