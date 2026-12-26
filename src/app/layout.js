import "./globals.css";
import ReduxProvider from "@/redux/ReduxProvider";
import Navbar from "@/components/common/Navbar";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

export const metadata = {
  title: "Exclusive | Online Shopping Marketplace",
  description:
    "Discover trending products, flash sales, and everyday essentials at Exclusive.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <ReduxProvider>
          <Header />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ReduxProvider>
      </body>
    </html>
  );
}
