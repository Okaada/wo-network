'use client';
import Link from 'next/link';

interface NavLinkProps {
  href: string;
  text: string;
  external?: boolean;
}

const NavLink: React.FC<NavLinkProps> = ({ href, text, external = false }) => {
  return external ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="nav-link"
    >
      {text}
    </a>
  ) : (
    <Link
      href={href}
      className="nav-link"
    >
      {text}
    </Link>
  );
};

export default NavLink;