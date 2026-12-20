import "./globals.css";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
export const metadata = { title: "PizzaHub", description: "Pizza ordering & delivery platform" };
export default function RootLayout({ children }) {
  return (<html lang="en"><body className="flex min-h-screen flex-col"><Navbar /><main className="flex-1">{children}</main><Footer /><Toaster position="top-right" /></body></html>);
}
