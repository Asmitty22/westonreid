import 'aos/dist/aos.css';
import './globals.css';

export const metadata = {
  title: 'WestonReid',
  description: 'Excellence in Medical Financing and Pre Settlement Loans',
  icons: {
    icon: '/images/faviconWeston.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
