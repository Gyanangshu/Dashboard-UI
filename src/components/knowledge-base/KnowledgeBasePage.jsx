import Button from '../ui/Button'
import SearchBar from '../ui/SearchBar'
import useKnowledgeBase from '../../hooks/useKnowledgeBase'
import { FaPlus } from "react-icons/fa6";
import EmptyState from './EmptyState';
import Pagination from './Pagination';
import CreateSideBar from './CreateSideBar';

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
      <div className='h-full relative flex flex-col gap-4'>
        {/* header */}
        <div className='flex items-center justify-between'>
          <h2 className='text-2xl font-bold'>Knowledge Base</h2>

          <div className='flex items-center gap-3'>
            <SearchBar variant='page' />
            <Button type={"button"} click={() => setIsDrawerOpen(true)} icon={<FaPlus size={15} />} label="Create New" />
          </div>
        </div>

        {/* content */}
        {isEmpty ? (
          <EmptyState isFiltered={isFiltered} />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {paginated.map((form) => (
              <KBCard key={form.id} form={form} />
            ))}
          </div>
        )}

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
