import { Oswald, Poppins } from 'next/font/google';
import './globals.css';

const oswald = Oswald({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-oswald', display: 'swap' });
const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-poppins', display: 'swap' });

export const metadata = {
  title: 'Bade Miyan Chote Miyan – Catering, Hotel & Event | Menu Catalog',
  description:
    'Bade Miyan Chote Miyan – delighting people with exquisite Indian, Chinese and Tandoor cuisines since 2016. Browse our full menu catalog.',
  icons: { icon: '/img/logo.png' },
  openGraph: {
    title: 'Bade Miyan Chote Miyan – Menu Catalog',
    description: 'Indian | Chinese | Tandoor. Catering, Hotel & Event since 2016.',
    images: ['/img/logo.png']
  }
};

export const viewport = { themeColor: '#121212', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${oswald.variable} ${poppins.variable}`}>
      <body>{children}</body>
    </html>
  );
}
