import { useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/solid";
import { format, addMonths, subMonths, startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, isSameMonth, isSameDay } from "date-fns";

export default function Calendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const nextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  const prevMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1));
  };

  const renderHeader = () => {
    return (
      <div className="flex justify-between items-center p-2 bg-slate-900">
        <button onClick={prevMonth} className="flex items-center justify-center bg-slate-800 h-8 w-8 rounded-full text-gray-200 hover:text-gray-600">
          <ChevronLeftIcon className="w-6 h-6" />
        </button>
        <div className="text-lg text-gray-200 font-semibold">
          {format(currentMonth, "MMMM yyyy")}
        </div>
        <button onClick={nextMonth} className="flex items-center justify-center bg-slate-800 h-8 w-8 rounded-full text-gray-200 hover:text-gray-600">
          <ChevronRightIcon className="w-6 h-6" />
        </button>
      </div>
    );
  };

  const renderDaysOfWeek = () => {
    const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    return (
      <div className="grid grid-cols-7 gap-1 bg-slate-900 p-4 pb-0 text-gray-300 text-sm font-semibold">
        {daysOfWeek.map((day) => (
          <div key={day} className="text-center">
            {day}
          </div>
        ))}
      </div>
    );
  };

  const renderCells = () => {
    const startDate = startOfWeek(startOfMonth(currentMonth));
    const endDate = endOfWeek(endOfMonth(currentMonth));
    const rows = [];
    let days = [];
    let day = startDate;

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        days.push(
          <div
            key={day}
            className={`h-8 w-8 flex items-center justify-center text-sm text-gray-200 rounded-full hover:bg-teal-900 cursor-pointer text-center ${
              isSameMonth(day, currentMonth) ? "" : "text-gray-600"
            } ${isSameDay(day, new Date()) ? "bg-teal-500 text-white" : ""}`}
          >
            {format(day, "d")}
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div key={day} className="grid grid-cols-7 gap-1">
          {days}
        </div>
      );
      days = [];
    }

    return <div className="p-4 bg-slate-900">{rows}</div>;
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
      {renderHeader()}
      {renderDaysOfWeek()}
      {renderCells()}
    </div>
  );
}
