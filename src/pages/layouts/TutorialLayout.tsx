import { Outlet } from "react-router-dom";
import Footer from "./Footer";

export default function TutorialsLayout() {
  return (
    <div className="flex flex-col items-center justify-center bg-[#f8fafc] text-slate-800">
      <Outlet />

      <Footer />
    </div>
  );
}
