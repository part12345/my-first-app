import Link from "next/link";

export default function NotFound() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Project Not Found</h1>
      <p className="mt-2">
        Sorry, the project you are looking for does not exist.
      </p>
      <Link href="/" className="mt-4 inline-block text-blue-700 underline">
        Back to Home
      </Link>
    </main>
  );
}
