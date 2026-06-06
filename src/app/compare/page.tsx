import CompareHeader from "@/components/compare/CompareHeader";
import CompareTable from "@/components/compare/CompareTable";
// If you have your Navbar ready, you can uncomment this:
// import Navbar from "@/components/layout/Navbar"; 

export default function ComparePage() {
  return (
    <main className="min-h-screen bg-[#f8f8f8] text-black selection:bg-blue-200 selection:text-black flex flex-col">
      {/* <Navbar theme="light" /> */}
      
      <div className="flex-1">
        <CompareHeader />
        <CompareTable />
      </div>
    </main>
  );
}