import Link from "next/link";
export default function Missing() {
  return (
    <main className="blockspace">
      <p>404</p>
      <h1>Page not found</h1>
      <Link className="action" href="/">
        Back to Ankit’s portfolio
      </Link>
    </main>
  );
}
