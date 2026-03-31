//*** Sidebar NavLinks ***
import { RiUserCommunityLine } from "react-icons/ri";
import { LuTvMinimal, LuTvMinimalPlay, LuShield, LuBookOpenCheck, LuLibrary, LuIdCard, LuBot, LuColumns3, LuFileBox } from "react-icons/lu";
import { HiOutlineQueueList } from "react-icons/hi2";
import { AiOutlineThunderbolt } from "react-icons/ai";

//1. MY PROJECTS Sidebar NavLinks
export const MyProjectNavLinks = [
    {
        label: "Agents", href: '/agents', icon: LuBot  
    },
    {
        label: "AI Models", href: '/ai-models', icon: LuFileBox  
    },
    {
        label: "Library", href: '/library', icon: LuColumns3 
    }
];

//2. ORCHESTRATOR Sidebar NavLinks
export const OrchestratorNavLinks = [
    {
        label: "Published", href: '/published', icon: LuBot  
    },
    {
        label: "Machines", href: '/machines', icon: LuTvMinimal 
    },
    {
        label: "Queues", href: '/queues', icon: HiOutlineQueueList 
    },
    {
        label: "Triggers", href: '/triggers', icon: AiOutlineThunderbolt 
    },
    {
        label: "Jobs", href: '/jobs', icon: LuTvMinimalPlay 
    },
    {
        label: "Executions", href: '/executions', icon: LuTvMinimalPlay 
    },
    {
        label: "Vault", href: '/vault', icon: LuShield 
    },
    {
        label: "Knowledge Base", href: '/knowledge-base', icon: LuBookOpenCheck 
    },
    {
        label: "Key Store", href: '/key-store', icon: LuLibrary 
    },
];

//3. ADMIN Sidebar NavLinks
export const AdminNavLinks = [
    {
        label: "Tenant", href: '/tenant', icon: LuIdCard
    },
    {
        label: "Integrations", href: '/integrations', icon: RiUserCommunityLine
    },
];

export const INITIAL_KB_DATA = [];