import { LuConstruction } from "react-icons/lu";

export default function PlaceholderPage({ title }) {
  return (
    <div className="flex h-full min-h-[60vh] flex-col items-center justify-center gap-3 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-100">
        <LuConstruction size={22} className="text-gray-400" />
      </div>
      <h2 className="text-base font-semibold text-gray-700">{title}</h2>
      <p className="text-sm text-gray-400">This page is under construction.</p>
    </div>
  );
}

