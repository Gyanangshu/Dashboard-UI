import { BsFiles } from "react-icons/bs";

const EmptyState = ({ isFiltered = false }) => {
    return (
        <div className='border-2 border-(--color-border) rounded-xl flex-1 mb-12 w-full flex items-center justify-center p-8'>
            <div className=" flex flex-col items-center justify-center gap-2.5">
                <BsFiles size={60} className="text-(--text-foreground)" />
                <h3 className="font-medium text-(--text-foreground)">{isFiltered ? 'No results found' : 'No Knowledge Bases Formed'}</h3>
            </div>
        </div>
    )
}

export default EmptyState
