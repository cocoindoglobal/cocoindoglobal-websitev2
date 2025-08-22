import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Coco Indo Global",
  description: "Official Website of Coco Indo Global",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Navbar */}
        <nav className="bg-green-900 text-white p-4 flex justify-between">
          <h1 className="font-bold">Coco Indo Global</h1>
          <div className="flex gap-4">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/products">Products</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </nav>

        <main className="p-6">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-100 text-center p-4 mt-10">
          <p>© 2025 Coco Indo Global. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
