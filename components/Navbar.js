import Link from "next/link";
import "./Navbar.css";

export default function Navbar({ websiteName }) {
  return (
    <nav className="navbar">
      <h2>{websiteName}</h2>

      <ul className="nav-links">
        <li><Link href="/">Home</Link></li>
        <li><Link href="/about">About</Link></li>
        <li><Link href="/services">Services</Link></li>
        <li><Link href="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}