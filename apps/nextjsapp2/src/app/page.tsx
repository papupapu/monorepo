import { Button } from "@mine/ui";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-3xl font-bold text-neutral-900">Next.js App 2</h1>
      <p className="text-neutral-700">Components from <code className="bg-neutral-100 px-1.5 py-0.5 rounded-md text-sm">@mine/ui</code></p>
      <div className="flex gap-4 flex-wrap justify-center">
        <Button variant="secondary">Secondary First</Button>
        <Button variant="primary">Primary</Button>
      </div>
    </main>
  );
}
