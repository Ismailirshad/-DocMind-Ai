import Sidebar from "@/components/Sidebar";
import UploadProgress from "@/components/UploadProgress";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex">
      <Sidebar />

      <main className="min-h-screen flex-1 bg-black text-white lg:ml-72">
        {children}
        <UploadProgress />
      </main>
    </div>
  );
}
