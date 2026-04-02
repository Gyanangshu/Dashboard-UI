import Logo from "/logo.svg";
import { BsBell } from "react-icons/bs";
import SearchBar from "../ui/SearchBar";
import Badge from "../ui/Badge";

const Header = () => {
  return (
    <header className="bg-linear-to-r from-(--color-secondary) via-[#2b2669] to-(--color-secondary) px-4 py-2.5 rounded-xl flex items-center justify-between mx-4 mt-4">
      <div className="flex items-center gap-3">
        <img className="h-7 w-8" src={Logo} alt="Logo" />
        <p className="text-2xl font-semibold text-white">Worcspace</p>
        <Badge />
      </div>

      <div className="mr-32">
        <SearchBar variant="header" />
      </div>

      <div className="flex items-center gap-6">
        <BsBell className="text-white" size={18} />
        <div className="rounded-full bg-[#aba7e5] py-1 px-1.75 border-2 border-[#363465]">
          <span className="text-[#363465] font-bold text-sm">GK</span>
        </div>
      </div>
    </header>
  )
}

export default Header;