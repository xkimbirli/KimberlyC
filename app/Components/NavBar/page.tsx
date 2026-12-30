import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/AboutMe", label: "About" },
  { href: "/Projects", label: "Projects" },
  { href: "/ContactMe", label: "Contact" },
];

export default function NavBar() {
  return (
    <header className="flex items-center justify-between border-b border-neutral-800 px-6 py-4">
      <Link href="/" aria-label="Home" className="grid h-9 w-9 place-items-center rounded-full border border-neutral-800 font-serif italic">
        KN
      </Link>
      <nav className="flex items-center gap-6 text-xs uppercase">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="hover:text-[#9e2a12]">{l.label}</Link>
        ))}
      </nav>
    </header>
  );
}
