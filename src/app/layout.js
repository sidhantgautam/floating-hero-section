import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Floating Hero",
  description: "Legal Work Platform Hero",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.className}`}>
      <body 
      className="bg-white text-slate-900 dark:bg-slate-950 dark:text-white transition-colors duration-300"
      >
        {children}
      </body>
    </html>
  );
}
