export const Pagation = ({ currentPage, onPageChange }) => {
  return (
    <nav aria-label="Deals pagination" className="mt-8 flex justify-center gap-2">
      {[1, 2, 3, 4, 5].map((page) => (
        <button
          key={page}
          type="button"
          onClick={() => onPageChange(page)}
          aria-label={`Page ${page}`}
          aria-current={currentPage === page ? "page" : undefined}
          className={`h-10 w-10 rounded-lg border font-medium ${
            currentPage === page
              ? "border-green-600 bg-green-600 text-white"
              : "border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
          }`}
        >
          {page}
        </button>
      ))}
    </nav>
  )
}
