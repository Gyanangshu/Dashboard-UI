import { useEffect, useState } from 'react'
import Sidebar from './Sidebar';
import { useLocation } from 'react-router-dom';
import { IoClose } from "react-icons/io5";
import { LuMenu, LuSearch } from "react-icons/lu";
import { BsBell } from "react-icons/bs";
import Logo from "/logo.svg";
import Badge from '../ui/Badge';
import SearchBar from "../ui/SearchBar"

const TopBar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [toggleSearch, setToggleSearch] = useState(false);
    const location = useLocation();

    const handleSearchToggle = () => {
        setToggleSearch(prev => !prev);
    }

    useEffect(() => {
        // might eslint error, will check later
        // eslint-disable-next-line
        setIsOpen(false);
    }, [location.pathname]);

    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [isOpen]);

    console.log(toggleSearch)

    return (
        <>
            <div className='border-b border-gray-100 bg-linear-to-r from-secondary via-[#2b2669] to-secondary lg:hidden mt-2 px-2 rounded-xl'>
                <div className='flex items-center justify-between h-14'>
                    <div className="flex items-center gap-1.5">
                        <img className="h-6 w-7 hidden xs:block " src={Logo} alt="Logo" />
                        <p className="text-2xl font-semibold text-white md:block hidden">Worcspace</p>
                        <Badge />
                    </div>
                    <div className='flex items-center gap-0.5'>
                        <div className="flex items-center gap-2">
                            <div
                                className={`p-1 rounded-full cursor-pointer border transition-colors duration-200
            ${toggleSearch
                                        ? 'bg-(--color-primary) border-(--color-primary)'
                                        : 'bg-header-icon-background border-primary'
                                    }`}
                                onClick={handleSearchToggle}
                            >
                                <LuSearch size={21} className='text-white' />
                            </div>
                            <BsBell className="text-white" size={21} />
                            <div className="rounded-full bg-[#aba7e5] py-1 px-1.75 border-2 border-[#363465]">
                                <span className="text-[#363465] font-bold text-sm">GK</span>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsOpen(true)}
                            aria-label="Open navigation"
                            className="flex h-9 w-9 items-center justify-center rounded-lg text-white"
                        >
                            <LuMenu size={20} />
                        </button>
                    </div>
                </div>

                {/* search bar */}
                <div className={`grid justify-center transition-all duration-300 ease-in-out ${toggleSearch ? 'grid-rows-[1fr] pb-3' : 'grid-rows-[0fr]'}`}>
                    <div className="overflow-hidden">
                        <SearchBar variant="topbar" />
                    </div>
                </div>

            </div>

            {/* Overlay */}
            <div
                className={`fixed inset-0 z-40 lg:hidden transition-all duration-300
                    ${isOpen ? 'visible' : 'invisible'}`}
            >
                {/* Backdrop */}
                <div
                    onClick={() => setIsOpen(false)}
                    className={`absolute inset-0 bg-black/40 transition-opacity duration-300
                      ${isOpen ? 'opacity-100' : 'opacity-0'}`}
                />

                {/* Sidebar Panel */}
                <div
                    className={`absolute left-0 top-0 h-full w-64 shadow-xl transition-transform duration-300 ease-out
                      ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
                >
                    {/* Close button */}
                    <button
                        onClick={() => setIsOpen(false)}
                        aria-label="Close navigation"
                        className="absolute right-3 top-3.5 z-10 flex h-8 w-8 items-center justify-center
                       rounded-lg text-(--text-foreground) transition hover:bg-gray-200 hover:text-gray-700 cursor-pointer"
                    >
                        <IoClose size={18} />
                    </button>

                    <Sidebar onNavClick={() => setIsOpen(false)} />
                </div>
            </div>
        </>
    )
}

export default TopBar
