import React from "react";
import { Link } from "react-router-dom";

export default function Header(props) {
  return (
    <div className="flex p-5">
      <div className="flex items-center justify-between gap-1 bg-white h-20 px-5 w-full rounded-xl">
        <div className="flex flex-col gap-1">
            <span className="text-2xl font-semibold">Hello, Alberto Flores👋</span>
            <span className="text-base font-semibold">Good Morning👋</span>
        </div>
        <div className="flex">
            <Link to={props.createBtnLink} className="px-5 py-2 rounded-full border border-gray-200 hover:bg-gray-100">Create</Link>
        </div>
      </div>
    </div>
  );
}
