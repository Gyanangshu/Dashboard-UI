import { BsThreeDotsVertical } from "react-icons/bs";

const KnowledgeBaseCard = ({ form }) => {

  const { name, description, createdAt } = form;

  const formattedDate = new Date(createdAt).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  return (
    <div className='border-2 border-(--color-border) rounded-xl p-4 flex flex-col justify-between h-52 shadow overflow-y-auto'>
      <div className="flex flex-col gap-1">
        <div className="flex justify-between items-start gap-2">
          <h3 className='text-lg font-semibold line-clamp-1'>{name}</h3>
          <BsThreeDotsVertical className="shrink-0 mt-1"/>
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
