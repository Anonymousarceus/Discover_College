import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full glass px-8 py-2">
      <div className="flex justify-between items-center">
        <Link href="/" className="font-bold text-xl">
          Home
        </Link>
        <div className="space-x-6">
          <Link href="/discover">  Discover</Link>
          <Link href="/compare">Compare</Link>
          <Link href="/sign-in">Sign In</Link>
        </div>
      </div>
    </nav>
  );
}
