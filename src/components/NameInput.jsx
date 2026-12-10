import { useState } from "react";
import { HiUser } from "react-icons/hi";

export function NameInput({ name, setName }){
   return <div className="w-full flex flex-col mb-3">
    <div className="text-sm font-medium text-customIndigoDark dark:text-customLavender pb-1.5">Name</div>
    <div className="relative flex items-center w-full">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
        <HiUser className="w-5 h-5" />
        </span>

    <input 
    id="name"
    placeholder="Enter your Name"
    value={name || ""}
    onInput={(e)=> setName(e.target.value)}
    className="font-segoe pl-10 p-2.5 w-full text-sm rounded-lg shadow-sm border border-gray-300 text-gray-900 bg-white dark:bg-gray-800 dark:text-white dark:border-gray-600 focus:ring-customBlue focus:border-customBlue"
    required     
    />
   </div>
   </div>
}