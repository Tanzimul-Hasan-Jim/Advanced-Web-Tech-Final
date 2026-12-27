import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>404 - Page Not Found</h1>
      <p>The requested resource could not be found.</p>
      <Link href="/">Return Home</Link>
    </main>
  );
}
