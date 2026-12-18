import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";

export default function MainLayout() {
  return (
    <div className="accent-gradient flex h-screen overflow-hidden">
      <Sidebar />

      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />

        <main className="scrollbar-hidden mx-8 my-4 flex-1 overflow-y-auto py-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
