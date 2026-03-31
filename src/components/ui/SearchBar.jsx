import { LuSearch } from "react-icons/lu";
import { BsWindows } from "react-icons/bs";
import { cva } from "class-variance-authority";

const searchBarWrapper = cva(
  "relative flex items-center placeholder:text-gray-400",
  {
    variants: {
      variant: {
        header: "bg-[#423c7a] rounded-xl px-3 py-2 w-96 text-white",
        page: "bg-white rounded-lg px-3 py-2 w-60 border border-gray-300 shadow",
      },
    },
    defaultVariants: {
      variant: "header",
    },
  }
);

const SearchBar = ({ variant = "header" }) => {
  const isHeader = variant === "header";

  return (
    <div className={searchBarWrapper({ variant })}>
      <LuSearch
        size={18}
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
      />

      <input
        type="text"
        className="ml-7 bg-transparent placeholder:text-gray-400 focus:outline-none w-full mt-0.5"
        placeholder="Search..."
      />

      {isHeader && (
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 flex items-center gap-1">
          <BsWindows size={15} />K
        </span>
      )}
    </div>
  );
};

export default SearchBar
