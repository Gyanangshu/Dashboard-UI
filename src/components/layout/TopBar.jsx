import { useEffect, useState } from 'react'
import Sidebar from './Sidebar';
import { useLocation } from 'react-router-dom';
import { IoClose } from "react-icons/io5";
import { LuMenu } from "react-icons/lu";
import { BsBell } from "react-icons/bs";
import Logo from "/logo.svg";
import Badge from '../ui/Badge';

const TopBar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        // might eslint error, will check later
        setIsOpen(false);
    }, [location.pathname]);

    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [isOpen]);

    return (
        <>
            <div className="flex h-14 items-center justify-between border-b border-gray-100 bg-linear-to-r from-(--color-secondary) via-[#2b2669] to-(--color-secondary) lg:hidden mt-2 px-2 rounded-xl">
                <div className="flex items-center gap-1.5">
                    <img className="h-6 w-7" src={Logo} alt="Logo" />
                    <Badge />
                </div>
                <div className='flex items-center gap-1.5'>
                    <div className="flex items-center gap-3">
                        <BsBell className="text-white" size={18} />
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

            {/* Overlay */}
            <div
                className={`fixed inset-0 z-40 lg:hidden transition-all duration-300
                    ${isOpen ? 'visible' : 'invisible'}`}
                aria-hidden={!isOpen}
            >
                {/* Backdrop */}
                <div
                    onClick={() => setIsOpen(false)}
                    className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300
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
