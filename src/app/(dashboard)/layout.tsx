import Sidebar from "@/components/layout/sidebar";
import Topbar from "@/components/layout/topbar";
import TelegramFloat from "@/components/layout/telegram-float";
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
  <div className="flex min-h-screen bg-[#0A0A0A]">
    <Sidebar />

    <div className="flex flex-1 flex-col">
      <Topbar />

      <main className="flex-1 p-8">
        {children}
      </main>
    </div>

    <TelegramFloat />
  </div>
  
);
}