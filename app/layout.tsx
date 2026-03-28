import './globals.css';
import type { Metadata } from 'next';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ChatbotWidget from '../components/widgets/ChatbotWidget';
import AccessibilityWidget from '../components/widgets/AccessibilityWidget';

export const metadata: Metadata = {
  title: 'רפאל פיסול שיער | אדריכל של יופי',
  description: 'עיצוב שיער יוקרתי, התאמה אישית ואמנות השיער. רפאל פיסול שיער - מספרת בוטיק.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="he" dir="rtl">
      <body>
        <Header />
        {children}
        <Footer />
        <ChatbotWidget />
        <AccessibilityWidget />
      </body>
    </html>
  );
}
