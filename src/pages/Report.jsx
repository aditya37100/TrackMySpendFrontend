import { useState, useEffect } from "react";
import NavbarComponent from "../components/navbar";
import Component from "../components/sidebar";
import ThemeToggle from "../components/Themetoggle";
import Input from "../components/Input";
import LineGraph from "../components/line";
import { Button } from "../components/Button";
import { useNavigate } from "react-router-dom";
import Splash from "../components/SplashScreen";
import ExampleComponent from "../components/TypeAnimation";
import { TypeAnimation } from 'react-type-animation';
import icon1 from "../assets/graph.png";
import icon2 from "../assets/checklist.png"
import InputFormModal from "../components/InputFormModal";
import IncomeListCard from "../components/IncomeList";
import InputForMonthlyReport from "../components/InputforRep";
import InputForTotalReport from "../components/InputForRep1";
import InputForWeeklyReport from "../components/InputForRep2";
import InputForYearlyReport from "../components/InputForRep3";

export default function ReportPage(){
const [showSplash,setShowSplash]= useState(false);
const [showIncomeList,setShowIncomeList]= useState(false);
 const dummyData = [
    { id: 1, from: "Freelance", amount: 5000, date: "2025-06-18" },
    { id: 2, from: "Gift", amount: 2000, date: "2025-06-19" },
  ];
  const navigate= useNavigate();
const handlestart5 = (link) => {
  navigate(link);
};

 const [showMonthly, setShowMonthly] = useState(false);
 const [showYearly, setShowYearly] = useState(false);
 const [showTotal, setShowTotal] = useState(false);

  if(showSplash) return <Splash/>
  return (
   <div className="min-h-screen flex flex-col bg-[#e8e8e8] dark:bg-customDarkBlue text-customIndigoDark font-segoe dark:text-custom1Blue transition-all">
  
  {/* Navbar at top */}
  <NavbarComponent />

  {/* Body: Sidebar + Main content */}
  <div className="flex">
    
    {/* Sidebar */}
<Component getstarted={handlestart5} />

    {/* Main Content Area */}
    { showIncomeList
  ? (
    // --- IncomeListCard component goes here ---
    <IncomeListCard
      onBack={() => setShowIncomeList(false)}
      data={dummyData} 
      /* pass your list data or fetch here */
    />
  ) :(
    <main className="flex-1 p-6 flex justify-center items-start pt-12">
      {/* Your Card */}
      <div className="flex flex-col items-center w-full max-w-3xl rounded-2xl shadow-lg border border-customLavender dark:border-custom1Blue bg-white dark:bg-customBlack p-8 transition-colors">
        <h1 className="text-3xl text-[#333c4d] font-segoe font-bold dark:text-customLavender pb-2">Report</h1>
        <p className="font-segoe text-lg text-[#333c4d] dark:text-[#9fb9d0] text-center">
  <TypeAnimation
    sequence={[
    "Wondering where all your rupees went?",
    2000,
    "Let's break it down, choose a report type below!",
    2000,
  ]}
    wrapper="span"
    cursor={true}
    repeat={Infinity}
    style={{ fontSize: 'inherit', display: 'inline-block' }}
  />
</p>

{/* divider */}
<div className="mt-6 h-px w-full bg-gray-200 dark:bg-gray-700 mb-8"></div>

{/* 3-column row of report cards */}
<div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-6">
  <button
    type="button"
    onClick={() => setShowMonthly(true)}
    className="group flex flex-col items-center text-center p-6 rounded-xl border border-customLavender/60 dark:border-custom1Blue/40 bg-gray-50/70 dark:bg-gray-800/60 hover:border-customBlue hover:shadow-md hover:-translate-y-1 transition-all duration-200"
  >
    <img src={icon1} alt="Monthly Report" className="w-16 h-16 mb-4 group-hover:scale-105 transition-transform" />
    <p className="text-base font-semibold text-gray-800 dark:text-customLavender">Monthly Report</p>
    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Breakdown by month &amp; week</p>
  </button>

  <button
    type="button"
    onClick={() => setShowYearly(true)}
    className="group flex flex-col items-center text-center p-6 rounded-xl border border-customLavender/60 dark:border-custom1Blue/40 bg-gray-50/70 dark:bg-gray-800/60 hover:border-customBlue hover:shadow-md hover:-translate-y-1 transition-all duration-200"
  >
    <img src={icon1} alt="Yearly Report" className="w-16 h-16 mb-4 group-hover:scale-105 transition-transform" />
    <p className="text-base font-semibold text-gray-800 dark:text-customLavender">Yearly Report</p>
    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Annual trends &amp; categories</p>
  </button>

  <button
    type="button"
    onClick={() => setShowTotal(true)}
    className="group flex flex-col items-center text-center p-6 rounded-xl border border-customLavender/60 dark:border-custom1Blue/40 bg-gray-50/70 dark:bg-gray-800/60 hover:border-customBlue hover:shadow-md hover:-translate-y-1 transition-all duration-200"
  >
    <img src={icon2} alt="Total Report" className="w-16 h-16 mb-4 group-hover:scale-105 transition-transform" />
    <p className="text-base font-semibold text-gray-800 dark:text-customLavender">Total Report</p>
    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">All-time income &amp; expenses</p>
  </button>
</div>

<InputForMonthlyReport isOpen={showMonthly} onClose={() => setShowMonthly(false)} />
<InputForYearlyReport isOpen={showYearly} onClose={() => setShowYearly(false)} />
<InputForTotalReport isOpen={showTotal} onClose={() => setShowTotal(false)} />

      </div>
    </main>
  )
}
    </div>

    </div>
)
}