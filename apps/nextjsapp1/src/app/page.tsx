"use client";

import { Button } from "@mine/ui";

export default function Home() {
  const log = () => console.log('Hello from Next.js App 1!');
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-3xl font-bold text-neutral-900">Next.js App 1</h1>
      <p className="text-neutral-700">Components from <code className="bg-neutral-100 px-1.5 py-0.5 rounded-md text-sm">@mine/ui</code></p>
      <div className="flex gap-4 flex-wrap justify-center">
        <Button variant="primary" onClick={log}>Primary</Button>
        <Button variant="secondary" onClick={log}>Secondary</Button>
        <Button variant="danger" onClick={log}>Danger</Button>
      </div>
      <div className="flex gap-4 flex-wrap justify-center items-center">
        <div>
          <Button variant="primary" size="sm" onClick={log}>Small</Button>
        </div>
        <div>
          <Button variant="primary" size="md" onClick={log}>Medium</Button>
        </div>
        <div>
          <Button variant="primary" size="lg" onClick={log}>Large</Button>
        </div>
      </div>
    </main>
  );
}
