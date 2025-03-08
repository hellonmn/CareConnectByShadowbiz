import React, { useContext, useState, useEffect } from "react";
import doctorContext from "../../context/doctors/doctorContext";
import { Link, useNavigate } from "react-router-dom";
import Sidebar from "./layouts/Sidebar";
import Header from "./layouts/Header";
import { BarChart } from "@mui/x-charts/BarChart";
import Calendar from "./components/Calendar";

export default function Home(props) {
  const a = useContext(doctorContext);
  const monthlyData = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const seriesMonthlyData = [2, 5, 3, 6, 4, 3, 7, 3, 5, 4, 6, 5];
  const seriesWeeklyData = [3, 7, 3, 5, 4, 6, 5];
  const weeklyData = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const [data, setData] = useState(monthlyData);
  const [seriesData, setSeriesData] = useState(seriesMonthlyData);
  const [filterType, setFilterType] = useState("monthly");
  const [loadingScreenClass, setLoadingScreenClass] = useState("hidden");
  const authToken = props.authToken;
  const navigate = useNavigate();
  const changeFilter = (type) => {
    if (type == "monthly") {
      setData(monthlyData);
      setSeriesData(seriesMonthlyData);
      setFilterType("monthly");
    } else if (type == "weekly") {
      setData(weeklyData);
      setSeriesData(seriesWeeklyData);
      setFilterType("weekly");
    }
  };

  // useEffect(() => {
  //   if(!authToken){
  //     navigate('/admin/login')
  //   }
  //   if(props.isRedirected === undefined){
  //     setTimeout(() => setLoadingScreenClass('hidden'), 3000);
  //   }else{
  //     setLoadingScreenClass('hidden')
  //   }

  // }, 1);

  return (
    <>
      <div id="loadingScreen" className={`${loadingScreenClass} items-center justify-between h-screen w-screen bg-white fixed top-0 le0 z-50 overflow-hidden`}>
        <div className="flex items-center justify-center w-full">
          <div className="flex flex-col justify-center items-center gap-2 p-4">
            <div className="flex bg-[#10786c] p-2 rounded-xl">
              <img
                src="/assets/img/logo_bg_colored.png"
                className="h-28 rounded-xl"
                alt=""
              />
            </div>
            <div className="flex flex-col justify-center items-center -mt-1">
              <span className="text-[23px] font-bold text-[#10786c]">
                CareConnect
              </span>
              <span className="text-[9px] px-2 font-bold bg-[#10786c] rounded-md  text-gray-200">
                Your Digital Health Partner
              </span>
            </div>
          </div>

          <div className="loading-wave absolute bottom-5">
            <div className="loading-bar"></div>
            <div className="loading-bar"></div>
            <div className="loading-bar"></div>
          </div>
          
        </div>
      </div>
      <div className="flex flex-col pl-64 h-screen bg-white">
        {/* Sidebar */}
        <Sidebar />
        <div className="flex flex-col">
          <div className="flex p-5 h-32">
            <div className="flex items-center justify-between gap-1 bg-white h-20 px-5 w-full rounded-xl">
              <div className="flex flex-col gap-1">
                <span className="text-2xl font-semibold">
                  Apex Hospital, Jaipur
                </span>
                <span className="text-base font-semibold">Good Morning👋</span>
              </div>
              <div className="flex relative">
                <i className="fi fi-rr-search absolute left-3 top-3 my-auto text-gray-400"></i>
                <input
                  type="search"
                  name=""
                  id=""
                  placeholder="Search for anything"
                  className="w-72 bg-gray-100 px-5 pl-10 py-2 rounded-xl border border-gray-200 outline-none focus:ring-1 focus:ring-teal-400"
                />
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 p-6 -mt-6 h-full">
            <div className="flex flex-col bg-gray-100 w-full h-full rounded-xl p-5">
              <div className="grid grid-cols-4 gap-5 mb-5">
                <div className="flex flex-col bg-white border rounded-xl group hover:bg-slate-800 cursor-pointer">
                  <div className="flex items-center gap-2 p-5">
                    <i className="fi fi-rr-user w-10 h-10 text-blue-500 bg-blue-100 rounded-xl text-lg group-hover:bg-blue-500 group-hover:text-white"></i>
                    <span className="text-base text-gray-500">
                      Total Patients
                    </span>
                  </div>
                  <div className="flex items-center justify-center w-full">
                    <span className="text-3xl font-bold text-center group-hover:text-gray-200">
                      300k
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 p-5 w-full">
                    <span className="text-gray-500 font-semibold text-sm">
                      5% last Month
                    </span>
                    <Link to="/admin/patients">
                    <i className="fi fi-rr-angle-right w-8 h-8 bg-blue-100 text-blue-500 rounded-full text-xs group-hover:bg-slate-700 group-hover:text-gray-200"></i>
                    </Link>
                  </div>
                </div>

                <div className="flex flex-col bg-white border rounded-xl group hover:bg-slate-800 cursor-pointer transition-all">
                  <div className="flex items-center gap-2 p-5">
                    <i className="fi fi-rr-user-md w-10 h-10 text-green-500 bg-green-100 rounded-xl text-lg group-hover:bg-green-500 group-hover:text-white"></i>
                    <span className="text-base text-gray-500">
                      Total Doctors
                    </span>
                  </div>
                  <div className="flex items-center justify-center w-full">
                    <span className="text-3xl font-bold text-center group-hover:text-gray-200">
                      20+
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 p-5 w-full">
                    <span className="text-gray-500 font-semibold text-sm">
                      View all
                    </span>
                    <Link to="/admin/doctors">
                      <i className="fi fi-rr-angle-right w-8 h-8 bg-green-100 text-green-500 rounded-full text-xs group-hover:bg-slate-700 group-hover:text-gray-200"></i>
                    </Link>
                  </div>
                </div>

                <div className="flex flex-col bg-white border rounded-xl group hover:bg-slate-800 cursor-pointer transition-all">
                  <div className="flex items-center gap-2 p-5">
                    <i className="fi fi-rr-memo-circle-check w-10 h-10 text-indigo-500 bg-indigo-100 rounded-xl text-lg group-hover:bg-indigo-500 group-hover:text-white"></i>
                    <span className="text-base text-gray-500">
                      Total Appointments
                    </span>
                  </div>
                  <div className="flex items-center justify-center w-full">
                    <span className="text-3xl font-bold text-center group-hover:text-gray-200">
                      20k+
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 p-5 w-full">
                    <span className="text-gray-500 font-semibold text-sm">
                      10% last Month
                    </span>
                    <Link to="/admin/appointments">
                    <i className="fi fi-rr-angle-right w-8 h-8 bg-indigo-100 text-indigo-500 rounded-full text-xs group-hover:bg-slate-700 group-hover:text-gray-200"></i>
                    </Link>
                  </div>
                </div>

                <div className="flex flex-col bg-white border rounded-xl group hover:bg-slate-800 cursor-pointer transition-all">
                  <div className="flex items-center gap-2 p-5">
                    <i className="fi fi-rr-procedures w-10 h-10 text-violet-500 bg-violet-100 rounded-xl text-lg group-hover:bg-violet-500 group-hover:text-white"></i>
                    <span className="text-base text-gray-500">
                      Available Beds
                    </span>
                  </div>
                  <div className="flex items-center justify-center w-full">
                    <span className="text-3xl font-bold text-center group-hover:text-gray-200">
                      45
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 p-5 w-full">
                    <span className="text-gray-500 font-semibold text-sm">
                      View all
                    </span>
                    <i className="fi fi-rr-angle-right w-8 h-8 bg-violet-100 text-violet-500 rounded-full text-xs group-hover:bg-slate-700 group-hover:text-gray-200"></i>
                  </div>
                </div>
              </div>
              <div className="flex gap-5">
                <div className="flex flex-col bg-white border w-3/4 rounded-xl">
                  <div className="header w-full flex items-center justify-between p-5">
                    <div className="flex">
                      <span className="text-lg text-gray-700 font-semibold">
                        Patients Statistics
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => changeFilter("monthly")}
                        className={`text-sm ${
                          filterType === "monthly"
                            ? "bg-teal-500 text-white"
                            : "text-gray-700"
                        } rounded-full px-5 py-1`}
                      >
                        Monthly
                      </button>
                      <button
                        onClick={() => changeFilter("weekly")}
                        className={`text-sm ${
                          filterType === "weekly"
                            ? "bg-teal-500 text-white"
                            : "text-gray-700"
                        } rounded-full px-5 py-1`}
                      >
                        Weekly
                      </button>
                    </div>
                  </div>
                  <div className="graph">
                    <BarChart
                      xAxis={[
                        {
                          id: "barCategories",
                          data: data,
                          scaleType: "band",
                        },
                      ]}
                      series={[
                        {
                          data: seriesData,
                        },
                      ]}
                      width={900}
                      height={300}
                      borderRadius={10}
                    />
                  </div>
                </div>
                <div className="flex flex-col bg-slate-900 border w-1/4 rounded-xl">
                  <div className="header w-full flex items-center justify-between p-5">
                    <div className="flex w-full justify-between items-center">
                      <span className="text-lg text-gray-200 font-semibold">
                        Calendar
                      </span>
                      <div className="flex">
                        <i className="fi fi-rr-menu-dots-vertical text-gray-200"></i>
                      </div>
                    </div>
                  </div>
                  <div className="graph">
                    <Calendar />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
