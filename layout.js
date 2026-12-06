import "./globals.css";

export const metadata = {
  title: "Kibay",
  description: "A tiny test site: write a note, see it saved.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
