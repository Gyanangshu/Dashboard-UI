import { IoIosArrowDown } from "react-icons/io";

const Badge = () => {
  return (
    <div className="rounded-3xl bg-[#1b2f6c] h-fit py-0.5 ml-0.5">
      <div className="text-sm font-medium text-white flex items-center gap-1 px-3">
        Worcspace 1 <span><IoIosArrowDown /></span>
      </div>
    </div>
  )
}

export default Badge
