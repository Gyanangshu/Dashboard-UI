import { ROWS_PER_PAGE_OPTIONS } from '../../constants';
import { LuChevronLeft, LuChevronRight, LuChevronsLeft, LuChevronsRight } from "react-icons/lu";

const NavButton = ({ onClick, disabled, label, children }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    aria-label={label}
    className="flex h-8 w-8 items-center justify-center rounded-md border border-(--color-border)
                 text-gray-500 transition-colors duration-150
                 hover:border-primary hover:bg-primary-50 hover:text-primary
                 disabled:cursor-not-allowed disabled:opacity-40
                 disabled:hover:border-(--color-border) disabled:hover:bg-transparent disabled:hover:text-gray-500"
  >
    {children}
  </button>
);

const Pagination = ({
  total,
  currentPage,
  totalPages,
  perPage,
  onPageChange,
  onPerPageChange }) => {

  const canPrev = currentPage > 1;
  const canNext = currentPage < totalPages;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl px-4 text-sm font-semibold absolute bottom-0 left-0 right-0">
      <p>
        {total}{' '}
        {total === 1 ? 'row' : 'rows'}
      </p>

      <div className="flex flex-wrap items-center gap-6">
        {/* Per-page selector */}
        <div className="flex items-center gap-2">
          <label htmlFor="per-page" className="whitespace-nowrap">
            Rows per page
          </label>
          <select
            id="per-page"
            value={perPage}
            onChange={(e) => onPerPageChange(e.target.value)}
            className="rounded-md border border-(--color-border) bg-white px-2 py-1 text-xs
                       text-gray-700 focus:outline-none"
          >
            {ROWS_PER_PAGE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className='h-4 border border-(--color-border)' />

        {/* Page indicator */}
        <span>
          page{' '}{currentPage}{' '}of{' '}{totalPages}
        </span>

        {/* Nav buttons */}
        <div className="flex items-center gap-1">
          <NavButton
            label="First page"
            onClick={() => onPageChange(1)}
            disabled={!canPrev}
          >
            <LuChevronLeft size={14} />
          </NavButton>
          <NavButton
            label="Previous page"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={!canPrev}
          >
            <LuChevronsLeft size={14} />
          </NavButton>
          <NavButton
            label="Next page"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={!canNext}
          >
            <LuChevronRight size={14} />
          </NavButton>
          <NavButton
            label="Last page"
            onClick={() => onPageChange(totalPages)}
            disabled={!canNext}
          >
            <LuChevronsRight size={14} />
          </NavButton>
        </div>
      </div>
    </div>
  )
}

export default Pagination
