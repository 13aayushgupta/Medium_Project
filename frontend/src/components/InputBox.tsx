import type { ChangeEvent } from "react";

interface inputBoxType {
    title: string;
    placeholder: string;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
    type?: string
}

export const InputBox = ({ title, placeholder, onChange, type }: inputBoxType) => {
    return (
        <div className="flex justify-center">
            <div className="w-100">
                <label className="block text-sm font-medium text-black p-1 pt-3">{title}</label>
                <input type={type || "text"} onChange={onChange} className="bg-gray-100 border-2 border-gray-400 text-gray-600 text-sm rounded-lg outline-0 focus:border-blue-600 block w-full p-2.5 focus:bg-gray-200" placeholder={placeholder} required />
            </div>
        </div>
    )
}