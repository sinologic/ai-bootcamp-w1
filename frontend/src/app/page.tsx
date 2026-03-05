import { Dashboard } from "@/components/organisms/Dashboard";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <h1 className="text-3xl font-bold mb-8 text-center">Link Dashboard</h1>
        <Dashboard />
      </div>
    </main>
  );
}
