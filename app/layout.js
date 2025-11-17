import "./globals.css";

export const metadata = {
  title: "Product App",
  description: "Dynamic routing sample",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
