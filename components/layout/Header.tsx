import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <Link href="/">רפאל // פיסול שיער</Link>
        </div>
        <nav className={styles.nav}>
          <Link href="#about" className={styles.navLink}>החזון</Link>
          <Link href="#portfolio" className={styles.navLink}>תיק עבודות</Link>
          <Link href="#services" className={styles.navLink}>מחירון</Link>
          <Link href="#contact" className={styles.navReserve}>קביעת תור</Link>
        </nav>
      </div>
    </header>
  );
}
