import React from "react";

export default function LoadingDoctorDetails() {
  return (
    <>
      <div className="space-y-4 mt-4 p-4">
        <div className="animate-pulse border border-gray-100 rounded-lg p-2 flex items-center w-full">
          <div className="w-24 h-24 bg-slate-200 rounded-xl mr-4"></div>
          <div className="w-4/6 flex flex-col gap-3">
            <div className="w-full h-3 bg-slate-200 rounded col-span-2"></div>
            <div className="w-1/2 h-2 bg-slate-200 rounded col-span-2"></div>
            <div className="flex flex-col gap-1 mt-1">
              <div className="h-2 bg-slate-200 col-span-2 w-12 py-2 rounded-full"></div>
              <div className="h-2 bg-slate-200 col-span-2 w-16 py-2 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
      <div className="space-y-4 mt-4 p-4">
        <div className="animate-pulse border border-gray-100 rounded-lg p-2 flex items-center w-full">
          <div className="w-full flex flex-col gap-3">
            <div className="w-1/3 h-2 bg-slate-200 rounded col-span-2"></div>
            <div className="w-full h-3 bg-slate-200 rounded col-span-2"></div>
            <div className="w-3/4 h-3 bg-slate-200 rounded col-span-2"></div>
            <div className="w-4/6 h-3 bg-slate-200 rounded col-span-2"></div>
          </div>
        </div>
      </div>
      <div className="space-y-4 mt-4 pb-4 border-b p-4">
        <div className="animate-pulse border border-gray-100 rounded-lg p-2 flex items-center w-full">
          <div className="w-full flex justify-between gap-3">
            <div className="w-16 h-16 bg-slate-200 rounded-xl col-span-2"></div>
            <div className="w-16 h-16 bg-slate-200 rounded-xl col-span-2"></div>
            <div className="w-16 h-16 bg-slate-200 rounded-xl col-span-2"></div>
            <div className="w-16 h-16 bg-slate-200 rounded-xl col-span-2"></div>
          </div>
        </div>
      </div>
      <div className="space-y-4 mt-4 p-4">
        <div className="animate-pulse border border-gray-100 rounded-lg p-2 flex flex-col gap-3 items-center w-full">
          <div className="w-full flex justify-between gap-3">
            <div className="w-1/3 h-12 bg-slate-200 rounded-xl col-span-2"></div>
            <div className="w-1/3 h-12 bg-slate-200 rounded-xl col-span-2"></div>
            <div className="w-1/3 h-12 bg-slate-200 rounded-xl col-span-2"></div>
          </div>
          <div className="w-full flex justify-between gap-3">
            <div className="w-1/3 h-12 bg-slate-200 rounded-xl col-span-2"></div>
            <div className="w-1/3 h-12 bg-slate-200 rounded-xl col-span-2"></div>
            <div className="w-1/3 h-12 bg-slate-200 rounded-xl col-span-2"></div>
          </div>
          <div className="w-full flex justify-between gap-3">
            <div className="w-1/3 h-12 bg-slate-200 rounded-xl col-span-2"></div>
            <div className="w-1/3 h-12 bg-slate-200 rounded-xl col-span-2"></div>
            <div className="w-1/3 h-12 bg-white rounded-xl col-span-2"></div>
          </div>
        </div>
      </div>
    </>
  );
}
