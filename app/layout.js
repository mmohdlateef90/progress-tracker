import { Inter, DM_Mono, Syne } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });
const dmMono = DM_Mono({ subsets: ["latin"], weight: ["300","400","500"] });
const syne = Syne({ subsets: ["latin"], weight: ["400","500","600","700","800"] });

export const metadata = {
  title: "Lateef's Growth Log",
  description: "Track your learning, projects, and growth",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${dmMono.className} ${syne.className}`}>{children}</body>
    </html>
  );
}
