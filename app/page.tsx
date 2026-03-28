import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.page}>
      
      {/* HERO SECTION */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <Image 
            src="/images/hero2.png" 
            alt="רפאל פרימיום פורטרט" 
            fill 
            sizes="100vw"
            quality={100}
            style={{ objectFit: 'cover', objectPosition: 'center 20%' }}
            priority
          />
        </div>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>רפאל</h1>
          <p className={styles.heroSubtitle}>פיסול שיער | אדריכל של יופי</p>
          <div className={styles.scrollIndicator}>
            <span>לגלות עוד</span>
            <div className={styles.scrollLine}></div>
          </div>
        </div>
      </section>

      {/* ABOUT / PHILOSOPHY */}
      <section id="about" className={`${styles.section} ${styles.bgLight}`}>
        <div className={styles.container}>
          <div className={styles.aboutGrid}>
            <div className={styles.aboutImageWrapper}>
              <Image 
                src="/images/artist.png" 
                alt="רפאל - יוצר ואמן שיער" 
                fill 
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: 'cover' }}
              />
            </div>
            <div className={styles.aboutContent}>
              <span className={styles.accentSubtitle}>אמן ומעצב שיער מומחה</span>
              <h2 className={styles.aboutQuote}>
                "השיער הוא התכשיט היחיד שלעולם לא מסירים."
              </h2>
              <div className={styles.aboutText}>
                <p>
                  עם למעלה משני עשורים של ניסיון בעיצוב שיער פרימיום, רפאל משלב טכניקה חסרת פשרות עם חזון אמנותי מעמיק. לאחר הכשרה מקצועית במסגרות המובילות והנחשבות ביותר בתל אביב ובישראל כולה, דרכו מתמקדת בשלמות, בדיוק עילי, ובהבנת המורכבות של כל שערה.
                </p>
                <p>
                  הגישה של רפאל היא התאמה אישית מלאה. מתוך הבנה עמוקה של פרופורציות הפנים ומבנה השיער, הוא מפסל מראה שהוא לא רק מדויק ואלגנטי, אלא גם פונקציונלי ומותאם לסגנון החיים של כל לקוחה. חוויית השירות בסטודיו היא אישית, מוקפדת ומרחיבה את גבולות העיצוב המסורתי לכדי אבולוציה של ממש.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" className={`${styles.section} ${styles.bgLightPortfolio}`}>
        <div className={styles.container}>
          <div className={styles.sectionHeaderWrap}>
             <h2 className={styles.sectionTitleDark}>תיק עבודות</h2>
             <p className={styles.sectionSubtitleDark}>אמנות בדיוק מקסימלי</p>
          </div>
          <div className={styles.portfolioGridNew}>
            <div className={`${styles.portfolioItemNew} ${styles.item1}`}>
               <Image className={styles.portfolioImage} src="/images/portfolio1.png" alt="פן חלק ואיכותי" fill style={{ objectFit: 'cover' }} />
            </div>
            <div className={`${styles.portfolioItemNew} ${styles.item2}`}>
               <Image className={styles.portfolioImage} src="/images/portfolio2.png" alt="גלים רכים ועיצוב אלגנטי" fill style={{ objectFit: 'cover' }} />
            </div>
            <div className={`${styles.portfolioItemNew} ${styles.item3}`}>
               <Image className={styles.portfolioImage} src="/images/portfolio3.png" alt="צבע וברק מושלם" fill style={{ objectFit: 'cover' }} />
            </div>
            <div className={`${styles.portfolioItemNew} ${styles.item4}`}>
               <Image className={styles.portfolioImage} src="/images/portfolio4.png" alt="טקסטורת שיער ועבודת פרימיום" fill style={{ objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className={`${styles.section} ${styles.bgDark}`}>
        <div className={styles.containerNav}>
          <div className={styles.sectionHeaderWrapDark}>
            <h2 className={styles.sectionTitleItalic}>השירותים שלנו</h2>
          </div>
          <div className={styles.servicesAccordion}>
            
            <details className={styles.categoryItem} open>
              <summary className={styles.categoryTitle}>תספורות ועיצוב</summary>
              <div className={styles.categoryContent}>
                <div className={styles.serviceRow}><span className={styles.serviceName}>תספורת גבר</span><span className={styles.servicePrice}>60 ₪</span></div>
                <div className={styles.serviceRow}><span className={styles.serviceName}>פן</span><span className={styles.servicePrice}>50-100 ₪</span></div>
                <div className={styles.serviceRow}><span className={styles.serviceName}>תספורת + פן</span><span className={styles.servicePrice}>150-180 ₪</span></div>
                <div className={styles.serviceRow}><span className={styles.serviceName}>תספורת בלי פן</span><span className={styles.servicePrice}>140 ₪</span></div>
                <div className={styles.serviceRow}><span className={styles.serviceName}>תספורת ילדה + פן</span><span className={styles.servicePrice}>100 ₪</span></div>
                <div className={styles.serviceRow}><span className={styles.serviceName}>תסרוקת ערב</span><span className={styles.servicePrice}>450-600 ₪</span></div>
                <div className={styles.serviceRow}><span className={styles.serviceName}>תסרוקת כלה</span><span className={styles.servicePrice}>1200-1500 ₪</span></div>
              </div>
            </details>

            <details className={styles.categoryItem}>
              <summary className={styles.categoryTitle}>צבע וגוונים</summary>
              <div className={styles.categoryContent}>
                <div className={styles.serviceRow}><span className={styles.serviceName}>צבע שורש + פן</span><span className={styles.servicePrice}>150-180 ₪</span></div>
                <div className={styles.serviceRow}><span className={styles.serviceName}>צבע שורש לא כולל פן</span><span className={styles.servicePrice}>140 ₪</span></div>
                <div className={styles.serviceRow}><span className={styles.serviceName}>צבע כל הראש</span><span className={styles.servicePrice}>150-180 ₪</span></div>
                <div className={styles.serviceRow}><span className={styles.serviceName}>צבע שורש + תספורת + פן</span><span className={styles.servicePrice}>250-280 ₪</span></div>
                <div className={styles.serviceRow}><span className={styles.serviceName}>צבע שורש + תספורת ללא פן</span><span className={styles.servicePrice}>240-260 ₪</span></div>
                <div className={styles.serviceRow}><span className={styles.serviceName}>פסים שיער קצר</span><span className={styles.servicePrice}>350 ₪</span></div>
                <div className={styles.serviceRow}><span className={styles.serviceName}>פסים שיער ארוך</span><span className={styles.servicePrice}>400-600 ₪</span></div>
                <div className={styles.serviceRow}><span className={styles.serviceName}>פסים שיער קצר + תספורת</span><span className={styles.servicePrice}>350 ₪</span></div>
                <div className={styles.serviceRow}><span className={styles.serviceName}>פסים שיער ארוך + תספורת</span><span className={styles.servicePrice}>450-500 ₪</span></div>
                <div className={styles.serviceRow}><span className={styles.serviceName}>פסים שיער קצר + צבע + תספורת</span><span className={styles.servicePrice}>370-400 ₪</span></div>
                <div className={styles.serviceRow}><span className={styles.serviceName}>פסים שיער ארוך + צבע + תספורת</span><span className={styles.servicePrice}>500-600 ₪</span></div>
                <div className={styles.serviceRow}><span className={styles.serviceName}>אומברה / בליאג'</span><span className={styles.servicePrice}>800-1200 ₪</span></div>
              </div>
            </details>

            <details className={styles.categoryItem}>
              <summary className={styles.categoryTitle}>החלקות ושיקום טיפולי</summary>
              <div className={styles.categoryContent}>
                <div className={styles.serviceRow}><span className={styles.serviceName}>החלקה</span><span className={styles.servicePrice}>1200-2500 ₪</span></div>
                <div className={styles.serviceRow}><span className={styles.serviceName}>חידוש החלקה + צבע</span><span className={styles.servicePrice}>850 ₪</span></div>
                <div className={styles.serviceRow}><span className={styles.serviceName}>חידוש החלקה ללא צבע</span><span className={styles.servicePrice}>800 ₪</span></div>
                <div className={styles.serviceRow}><span className={styles.serviceName}>הוספת שמן אולפלקס לצבע</span><span className={styles.servicePrice}>30-50 ₪</span></div>
                <div className={styles.serviceRow}><span className={styles.serviceName}>טיפול אמפולה</span><span className={styles.servicePrice}>30 ₪</span></div>
              </div>
            </details>

            <details className={styles.categoryItem}>
              <summary className={styles.categoryTitle}>קוסמטיקה ואחר</summary>
              <div className={styles.categoryContent}>
                <div className={styles.serviceRow}><span className={styles.serviceName}>עיצוב גבות</span><span className={styles.servicePrice}>40 ₪</span></div>
                <div className={styles.serviceRow}><span className={styles.serviceName}>עיצוב גבות + צבע</span><span className={styles.servicePrice}>50 ₪</span></div>
              </div>
            </details>

          </div>
          <div className={styles.disclaimerWrap}>
             <p className={styles.menuDisclaimer}>* המחירים עשויים להשתנות בהתאם לאורך השיער, מורכבות העבודה וייעוץ מקצועי במקום.</p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className={`${styles.section} ${styles.bgDark}`}>
        <div className={styles.containerTestimonial}>
          <div className={styles.testimonialWrapper}>
            <div className={styles.testimony}>
              <div className={styles.clientImageWrap}>
                 <Image src="/images/client1.png" alt="מיטל א." fill style={{ objectFit: 'cover' }} />
              </div>
              <p>"רפאל אינו רק מעצב שיער, הוא מפסל מחדש את הביטחון הפנימי דרך המבנה. חוויה יוצאת דופן."</p>
              <cite>- מיטל א., תל אביב</cite>
            </div>
            <div className={styles.testimony}>
              <div className={styles.clientImageWrap}>
                 <Image src="/images/client2.png" alt="שירה כהן." fill style={{ objectFit: 'cover' }} />
              </div>
              <p>"הצבע נשאר אינטנסיבי והמבנה מושלם עד התור הבא. המקצועיות שלו היא ברמה הגבוהה ביותר."</p>
              <cite>- שירה כהן, רמת השרון</cite>
            </div>
            <div className={styles.testimony}>
              <div className={styles.clientImageWrap}>
                 <Image src="/images/client3.png" alt="נועה ה." fill style={{ objectFit: 'cover' }} />
              </div>
              <p>"ביקור במספרה הוא רטריט אינטימי ואקסקלוסיבי. השיער שלי מעולם לא נראה בריא משיי וחי יותר."</p>
              <cite>- נועה ה., הרצליה פיתוח</cite>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT / FAQ SECTION */}
      <section id="contact" className={`${styles.section} ${styles.bgDark} ${styles.borderTop}`}>
        <div className={styles.container}>
          <div className={styles.aboutGrid}>
             <div className={styles.faqBlock}>
               <h2 className={styles.subheadSerif}>שאלות נפוצות</h2>
               <div className={styles.faqList}>
                 <div className={styles.faqItem}>
                   <h4 className={styles.faqQ}>איך קובעים תור?</h4>
                   <p className={styles.faqA}>ניתן לקבוע תור באמצעות טופס יצירת הקשר באתר, בוואטסאפ או טלפונית. אנו ממליצים לתאם מראש כדי להבטיח את השעה הרצויה.</p>
                 </div>
                 <div className={styles.faqItem}>
                   <h4 className={styles.faqQ}>האם יש צורך בייעוץ לפני טיפול כימי?</h4>
                   <p className={styles.faqA}>הליך הייעוץ הוא קריטי בכל טכניקת תלת מימד, החלקה או בליאג', כדי להתאים טיפול מדויק למצב השערה והחזון.</p>
                 </div>
                 <div className={styles.faqItem}>
                   <h4 className={styles.faqQ}>מה מדיניות הביטולים?</h4>
                   <p className={styles.faqA}>אנו מעריכים את זמנכם ואת זמן לקוחותינו האחרים, לכן ביטול או שינוי תור יתקבל עד 24 שעות לפני מועד התור.</p>
                 </div>
               </div>
             </div>

             <div className={styles.formBlock}>
               <h2 className={styles.subheadSerif}>הזמינו אבחון וייעוץ אישי</h2>
               <form className={styles.form}>
                  <div className={styles.formRow}>
                    <input type="text" placeholder="שם מלא" className={styles.input} required/>
                    <input type="tel" placeholder="מספר טלפון" className={styles.input} required/>
                  </div>
                  <input type="email" placeholder="אימייל" className={styles.input} />
                  <select className={styles.input} required defaultValue="">
                    <option value="" disabled>בחרו את סוג השירות המבוקש</option>
                    <option value="cut">תספורת / עיצוב</option>
                    <option value="color">צבע / בליאג' / אומברה</option>
                    <option value="treatment">החלקה / שיקום טקסטורה</option>
                    <option value="consult">אבחון וייעוץ אישי</option>
                  </select>
                  <textarea placeholder="פרטים נוספים / חזון אישי" className={styles.textarea} rows={3}></textarea>
                  <button type="submit" className={styles.submitBtn}>שלחו בקשה לתיאום</button>
               </form>
             </div>
          </div>
        </div>
      </section>

    </div>
  );
}
