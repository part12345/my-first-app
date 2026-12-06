export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section>
      <header className="border-b bg-gray-100 px-8 py-3">
        <p className="text-lg font-bold text-blue-900">
          John Patrick Gallego's Project Corner
        </p>
      </header>

      {children}
    </section>
  );
}
