import { Dashboard } from "@/components/organisms/Dashboard";

export default function Home() {
  return (
    <main className="min-vh-100">
      <div className="container py-5">
        <h1 className="h3 fw-bold mb-4 text-center">Link Dashboard</h1>
        <Dashboard />
      </div>
    </main>
  );
}
