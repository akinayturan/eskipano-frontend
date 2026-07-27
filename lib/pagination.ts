export const DEFAULT_PAGE_SIZE = 15;

export function pageFromParam(value: string | undefined) {
  const page = Number(value);
  return Number.isInteger(page) && page > 0 ? page : 1;
}

export function paginateItems<T>(items: T[], currentPage: number, pageSize = DEFAULT_PAGE_SIZE) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const page = Math.min(currentPage, totalPages);
  const start = (page - 1) * pageSize;

  return {
    page,
    pageCount: totalPages,
    totalPages,
    itemCount: items.length,
    itemPerPage: pageSize,
    items: items.slice(start, start + pageSize)
  };
}
