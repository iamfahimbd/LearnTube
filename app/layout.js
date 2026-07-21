import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata = {
  title: "OpenAI and Google Shocked by the First EVER Open Source AI Agent -CoderFlix",
  description: "Watch “OpenAI and Google Shocked by the First EVER Open Source AI Agent” on CoderFlix.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        <main className="px-4 py-6 md:px-6 lg:px-8">
        {children}
        </main>
      </body>
    </html>
  );
}
