import "./globals.css";

export const metadata = {
  title: "Fatma Alzhraa Hosny | Full-Stack Developer",
  description:
    "Portfolio of Fatma Alzhraa Hosny, a full-stack developer building fast, reliable web applications.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
