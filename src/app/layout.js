import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: {
    default: "Users App",
    template: "%s | Users App",
  },
  description: "Manage users with a Next.js App Router CRUD application.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="bg-light min-vh-100">
          {children}
        </main>
      </body>
    </html>
  );
}
