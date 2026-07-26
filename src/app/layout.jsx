import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "Agastya Park Receipt Management",
  description: "Receipt Management System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>

        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
          }}
        />

        {children}

      </body>
    </html>
  );
}