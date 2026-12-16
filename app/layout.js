import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { getSession } from "../lib/auth";

export const metadata = {
  title: "Nagitara Suites",
  description: "Nagitara Suites - Pengalaman menginap nyaman dan mewah."
};

export default async function RootLayout({ children }) {
  const session = await getSession();
  return (
    <html lang="id">
      <head>
        <meta name="theme-color" content="#142e27" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Header user={session?.user || null} />
        {children}
        <Footer />
      </body>
    </html>
  );
}
