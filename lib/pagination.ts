import { notFound } from "next/navigation";

export type ListingQuery = { archive?: string; page?: string };

export function listingPath(path: string, { archive, page }: ListingQuery = {}) {
  const params = new URLSearchParams();
  if (archive !== undefined) {
    if (typeof archive !== "string" || !/^\d{4}-(0[1-9]|1[0-2])$/.test(archive)) notFound();
    params.set("archive", archive);
  }
  const number = pageFromParam(page);
  if (number > 1) params.set("page", String(number));
  return params.size ? `${path}?${params}` : path;
}

export function checkPage(requested: number, result: { currentPage: number; pageCount: number }) {
  if (requested > Math.max(1, result.pageCount) || requested !== result.currentPage) notFound();
}

export const DEFAULT_PAGE_SIZE = 15;

export function pageFromParam(value: string | undefined) {
  if (value === undefined) return 1;
  if (typeof value !== "string" || !/^[1-9]\d*$/.test(value) || Number(value) > 2147483647) notFound();
  return Number(value);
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
