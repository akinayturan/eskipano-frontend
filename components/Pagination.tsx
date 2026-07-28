import Link from "next/link";
import { text, type Locale } from "@/lib/locale";

type PaginationSource = {
  page?: number;
  currentPage?: number;
  itemPerPage?: number;
  pageSize?: number;
  total?: number;
  totalCount?: number;
  total_count?: number;
  count?: number;
  itemCount?: number;
  itemsCount?: number;
  totalItems?: number;
  pageCount?: number;
  totalPages?: number;
};

type Props = {
  data?: PaginationSource;
  page?: number;
  itemPerPage?: number;
  total?: number;
  totalPages?: number;
  pathname: string;
  searchParams?: Record<string, string | string[] | undefined>;
  siblingCount?: number;
  locale?: Locale;
};

export function getPaginationMeta({ data, page, itemPerPage, total, totalPages }: Omit<Props, "pathname" | "searchParams" | "siblingCount">) {
  const currentPage = Math.max(1, Number(page ?? data?.page ?? data?.currentPage ?? 1) || 1);
  const perPage = Math.max(1, Number(itemPerPage ?? data?.itemPerPage ?? data?.pageSize ?? 15) || 15);
  const totalItems = Math.max(0, Number(
    total ?? data?.total ?? data?.total_count ?? data?.totalCount ?? data?.count ??
    data?.itemCount ?? data?.itemsCount ?? data?.totalItems ?? 0
  ) || 0);
  const pageCount = Math.max(1, Number(totalPages ?? data?.pageCount ?? data?.totalPages ?? Math.ceil(totalItems / perPage)) || 1);

  return {
    currentPage: Math.min(currentPage, pageCount),
    itemPerPage: perPage,
    totalItems,
    totalPages: pageCount
  };
}

export function getPaginationPages(currentPage: number, totalPages: number, siblingCount = 2) {
  const start = Math.max(1, currentPage - siblingCount);
  const end = Math.min(totalPages, currentPage + siblingCount);

  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
}

function pageHref(pathname: string, searchParams: Props["searchParams"], page: number) {
  const params = new URLSearchParams();

  Object.entries(searchParams ?? {}).forEach(([key, value]) => {
    if (key === "page" || value == null) return;

    if (Array.isArray(value)) {
      value.forEach((item) => params.append(key, item));
      return;
    }

    params.set(key, value);
  });

  if (page > 1) params.set("page", String(page));
  const query = params.toString();

  return query ? `${pathname}?${query}` : pathname;
}

export default function Pagination(props: Props) {
  const { currentPage, totalItems, totalPages } = getPaginationMeta(props);
  const pages = getPaginationPages(currentPage, totalPages, props.siblingCount);

  if (totalPages <= 1) return null;

  const isFirst = currentPage === 1;
  const isLast = currentPage === totalPages;

  return (
    <nav className="pagination-nav" aria-label={text(props.locale ?? "en", "pagination")}>
      <span className="pagination-summary">{totalItems} {text(props.locale ?? "en", "posts")}</span>
      <ul>
        <li>
          <Link aria-disabled={isFirst} className={isFirst ? "disabled" : ""} href={pageHref(props.pathname, props.searchParams, 1)}>
            {text(props.locale ?? "en", "first")}
          </Link>
        </li>
        <li>
          <Link aria-disabled={isFirst} className={isFirst ? "disabled" : ""} href={pageHref(props.pathname, props.searchParams, Math.max(1, currentPage - 1))}>
            {text(props.locale ?? "en", "previous")}
          </Link>
        </li>
        {pages[0] > 1 ? <li><span aria-hidden="true">...</span></li> : null}
        {pages.map((page) => (
          <li key={page}>
            <Link aria-current={page === currentPage ? "page" : undefined} href={pageHref(props.pathname, props.searchParams, page)}>
              {page}
            </Link>
          </li>
        ))}
        {pages[pages.length - 1] < totalPages ? <li><span aria-hidden="true">...</span></li> : null}
        <li>
          <Link aria-disabled={isLast} className={isLast ? "disabled" : ""} href={pageHref(props.pathname, props.searchParams, Math.min(totalPages, currentPage + 1))}>
            {text(props.locale ?? "en", "next")}
          </Link>
        </li>
        <li>
          <Link aria-disabled={isLast} className={isLast ? "disabled" : ""} href={pageHref(props.pathname, props.searchParams, totalPages)}>
            {text(props.locale ?? "en", "last")}
          </Link>
        </li>
      </ul>
    </nav>
  );
}
