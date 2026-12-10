import { Button } from 'react-bootstrap';

function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 0) {
    return null;
  }

  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mt-4">
      <div className="d-flex flex-wrap align-items-center gap-2">
        <Button
          variant="outline-secondary"
          size="sm"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          Previous
        </Button>

        {pageNumbers.map((pageNum) => (
          <Button
            key={pageNum}
            variant={pageNum === currentPage ? 'primary' : 'outline-secondary'}
            size="sm"
            disabled={pageNum === currentPage}
            onClick={() => onPageChange(pageNum)}
          >
            {pageNum}
          </Button>
        ))}

        <Button
          variant="outline-secondary"
          size="sm"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          Next
        </Button>
      </div>

      <span className="text-muted small">
        Page {currentPage} of {totalPages}
      </span>
    </div>
  );
}

export default Pagination;