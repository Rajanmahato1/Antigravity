import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata = {
  title: "TypeAI | Your Smart Typing Coach",
  description: "Next-gen AI-powered typing coach to improve your typing skills with real-time feedback, personalized challenges, and multiplayer games.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body>
        <div className="app-container">
          {children}
        </div>
      </body>
    </html>
  );
}
