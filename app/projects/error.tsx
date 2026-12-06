
"use client";

type ProjectsErrorProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

export default function ProjectsError({
  error,
  retry,
}: ProjectsErrorProps) {
  return (
    <main className="p-8" role="alert">
      <h1 className="text-2xl font-bold">
        Error loading project
      </h1>

      <p className="mt-2 text-red-600">
        {error.message}
      </p>

      <button
        type="button"
        onClick={retry}
        className="mt-4 rounded bg-blue-700 px-4 py-2 text-white hover:bg-blue-800"
      >
        Try again
      </button>
    </main>
  );
}
