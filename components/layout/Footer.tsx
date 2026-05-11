import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.ctaSection}>
          <h2 className={styles.ctaTitle}>התחילי בשינוי שלך.</h2>
          <div className={styles.ctaButtons}>
            <Link href="#contact" className={styles.btnOutline}>לקביעת ייעוץ</Link>
            <Link href="#portfolio" className={styles.btnOutline}>לצפייה בגלריה</Link>
          </div>
          <div className={styles.bgText}>קביעת תור</div>
        </div>

        <div className={styles.bottomBar}>
          <div className={styles.infoCol}>
            <span className={styles.label}>כתובת</span>
            <span className={styles.value}>קריית חיים , רחוב הקיבוצים 10</span>
          </div>
          <div className={styles.infoCol}>
            <span className={styles.label}>יצירת קשר</span>
            <span className={styles.value}>052-5414214 | info@rafael-hair.co.il</span>
          </div>
          <div className={styles.infoCol}>
            <span className={styles.label}>שעות פעילות</span>
            <span className={styles.value}>א-ה 09:00 - 19:00 | ו 09:00 - 14:00</span>
          </div>
          <div className={styles.infoCol}>
            <span className={styles.label}>ניווט</span>
            <Link href="/accessibility" className={styles.link}>הצהרת נגישות</Link>
            <Link href="/privacy" className={styles.link}>מדיניות פרטיות</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
