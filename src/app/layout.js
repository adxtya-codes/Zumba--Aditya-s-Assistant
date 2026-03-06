import { Press_Start_2P } from 'next/font/google';
import './globals.css';

const pressStart = Press_Start_2P({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-press-start',
});

export const metadata = {
  title: "Zumba-Aditya's Personal Assistant",
  description: 'Retro Voice Chat Assistant',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${pressStart.variable}`}>
        {children}
      </body>
    </html>
  );
}
