import { useEffect, useRef, useState } from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { LuPencil, LuTrash2 } from "react-icons/lu";

const KnowledgeBaseCard = ({ form, onEdit, onDelete }) => {

  const { name, description, createdAt } = form;
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const formattedDate = new Date(createdAt).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  // close the dropdown menu when clicked outside
  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div className='border-2 border-(--color-border) rounded-xl p-4 flex flex-col justify-between lg:h-52 min-h-52 shadow overflow-y-auto'>
      <div className="flex flex-col gap-1">
        <div className="flex justify-between items-start gap-2">
          <h3 className='text-lg font-semibold line-clamp-1'>{name}</h3>
          <div ref={menuRef} className="relative shrink-0">
            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              className="p-1 rounded-md text-gray-400 hover:bg-hover-background hover:text-(--color-primary) transition-colors cursor-pointer"
            >
              <BsThreeDotsVertical className="mt-1" />
            </button>

            {menuOpen && (
              <div className="absolute right-2 top-8 z-10 w-36 rounded-lg border border-(--color-border) bg-white shadow-lg">
                <button
                  onClick={() => { onEdit(form); setMenuOpen(false); }}
                  className="flex items-center gap-2.5 w-full px-3 py-2 text-sm hover:bg-hover-background hover:text-(--color-primary) transition-colors cursor-pointer"
                >
                  <LuPencil size={14} />
                  Edit
                </button>
                <button
                  onClick={() => { onDelete(form.id); setMenuOpen(false); }}
                  className="flex items-center gap-2.5 w-full px-3 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors cursor-pointer border-t border-border"
                >
                  <LuTrash2 size={14} />
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>
        <p className="font-medium text-(--text-foreground) line-clamp-3 text-sm">{description}</p>
      </div>
      <div className="border-t-2 pt-3 border-(--color-border) text-sm font-medium">
        <p className="text-(--text-foreground)">Created On: <span className="text-black">{formattedDate}</span></p>
      </div>
    </div>
  )
};

export default KnowledgeBaseCard;