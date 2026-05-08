import { DM_Sans } from 'next/font/google';
import 'aos/dist/aos.css';
import './globals.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const metadata = {
  title: 'WestonReid — Medical Financing & Pre-Settlement Loans',
  description:
    'WestonReid collaborates with legal professionals and healthcare providers to optimize patient care efficiency and empower individuals in personal injury cases.',
  icons: {
    icon: '/images/faviconWeston.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={dmSans.className}>{children}</body>
    </html>
  );
}
