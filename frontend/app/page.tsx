export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-24">
      <div className="max-w-lg">
        <p className="text-sm text-zinc-500">Harbor</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          Support Desk
        </h1>
        <p className="mt-3 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          The streaming chat will be implemented on this page. The events it
          needs to render are defined in docs/events.md.
        </p>
      </div>
    </main>
  );
}