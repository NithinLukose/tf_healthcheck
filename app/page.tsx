import AddServiceForm from "@/components/AddServiceForm";
import ServiceTable from "@/components/ServiceTable";

export default function Home() {
  return (
    <main className="max-w-5xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-2">API Reliability Dashboard</h1>
      <p className="text-gray-500 mb-6">
        Monitor the health and reliability of your services
      </p>
      <AddServiceForm />
      <ServiceTable />
    </main>
  );
}
