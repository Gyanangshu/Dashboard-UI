import Button from '../ui/Button'
import SearchBar from '../ui/SearchBar'
import useKnowledgeBase from '../../hooks/useKnowledgeBase'
import { FaPlus } from "react-icons/fa6";
import EmptyState from './EmptyState';
import Pagination from './Pagination';
import CreateSideBar from './CreateSideBar';
import KnowledgeBaseCard from './KnowledgeBaseCard';

const KnowledgeBasePage = () => {

  const {
    useForms,
    isDrawerOpen,
    setIsDrawerOpen,
    currentPage,
    setCurrentPage,
    perPage,
    setPerPage,
    search,
    setSearch,
    paginated,
    filteredForms,
    totalPages,
    page,
    addForm,
    handlePerPageChange
  } = useKnowledgeBase();

  const isEmpty = filteredForms.length === 0;
  const isFiltered = search.trim().length > 0;

  return (
    <>
      <div className='h-full flex flex-col gap-4'>
        <div className='flex-1 min-h-0'>
          {/* header */}
          <div className='flex items-center justify-between flex-wrap gap-4'>
            <h2 className='text-2xl font-bold'>Knowledge Base</h2>

            <div className='flex items-center gap-3 flex-wrap'>
              <SearchBar variant='page' />
              <Button type={"button"} click={() => setIsDrawerOpen(true)} icon={<FaPlus size={15} />} label="Create New" />
            </div>
          </div>

          {/* content */}
          {isEmpty ? (
            <EmptyState isFiltered={isFiltered} />
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 p-4 border-2 border-(--color-border) rounded-xl mt-6 overflow-y-auto sm:max-h-[88%] max-h-2/3 h-fit shadow">
              {paginated.map((form) => (
                <KnowledgeBaseCard key={form.id} form={form} />
              ))}
            </div>
          )}
        </div>

        <Pagination
          total={filteredForms.length}
          currentPage={page}
          totalPages={totalPages}
          perPage={perPage}
          onPageChange={setCurrentPage}
          onPerPageChange={handlePerPageChange}
        />
      </div>

      <CreateSideBar
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onSubmit={addForm}
      />
    </>
  )
}

export default KnowledgeBasePage
