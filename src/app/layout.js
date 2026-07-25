import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import Navbar from "@/components/Navbar";
import AuthButton from "@/components/AuthButton";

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
        <a href="#main-content" className="skip-to-content">
          Skip to content
        </a>
        <Navbar authButton={<AuthButton />} />
        <main id="main-content" className="bg-light min-vh-100 d-flex flex-column">
          {children}
          <footer className="mt-auto py-3 text-center text-secondary small border-top bg-white">
            <div className="container">
              &copy; {new Date().getFullYear()} Users App. All rights reserved.
            </div>
          </footer>
        </main>
      </body>
    </html>
  );
}
