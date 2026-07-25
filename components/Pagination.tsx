import Link from "next/link";

type Props = {
  basePath: string;
  currentPage: number;
  totalPages: number;
  params?: Record<string, string | undefined>;
};

export function Pagination({ basePath, currentPage, totalPages, params = {} }: Props) {
  if (totalPages <= 1) {
    return null;
  }

  const pages = visiblePages(currentPage, totalPages);

  return (
    <nav className="pagination" aria-label="Pagination">
      {currentPage === 1 ? (
        <span aria-disabled="true" className="disabled">Previous</span>
      ) : (
        <Link aria-label="Previous page" href={pageHref(basePath, currentPage - 1, params)}>Previous</Link>
      )}
      {pages.map((page) => (
        <Link aria-current={page === currentPage ? "page" : undefined} aria-label={`Page ${page}`} href={pageHref(basePath, page, params)} key={page}>
          {page}
        </Link>
      ))}
      {currentPage === totalPages ? (
        <span aria-disabled="true" className="disabled">Next</span>
      ) : (
        <Link aria-label="Next page" href={pageHref(basePath, currentPage + 1, params)}>Next</Link>
      )}
    </nav>
  );
}

function pageHref(basePath: string, page: number, params: Record<string, string | undefined>) {
  const query = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (value) {
      query.set(key, value);
    }
  }

  if (page > 1) {
    query.set("page", String(page));
  } else {
    query.delete("page");
  }

  const queryString = query.toString();
  return queryString ? `${basePath}?${queryString}` : basePath;
}

function visiblePages(currentPage: number, totalPages: number) {
  const start = Math.max(1, currentPage - 2);
  const end = Math.min(totalPages, currentPage + 2);
  const pages = [];

  for (let page = start; page <= end; page += 1) {
    pages.push(page);
  }

  return pages;
}
