type PaginationItem = number | string;

type TProps = {
  currentPage: number;
  totalPages: number;
  sign?: string;
};

export function getPaginationRange({
  currentPage,
  totalPages,
  sign = "..."
}: TProps): PaginationItem[] {
  if (currentPage < 1 || currentPage > totalPages || totalPages < 1) {
    // console.error(
    //   "Pagination is not valid data",
    //   `currentPage: ${currentPage}`,
    //   `totalPages: ${totalPages}`
    // );
    return [];
  }

  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const range: PaginationItem[] = [];

  const first = 1;
  const last = totalPages;
  const middle = currentPage;

  let left = middle - 1;
  let right = middle + 1;

  if (middle <= 4) {
    left = 2;
    right = 5;
  } else if (middle >= totalPages - 3) {
    left = totalPages - 4;
    right = totalPages - 1;
  }

  range.push(first);

  if (left > 2) {
    range.push(sign);
  }

  for (let i = left; i <= right; i++) {
    range.push(i);
  }

  if (right < totalPages - 1) {
    range.push(sign);
  }

  range.push(last);

  return range;
}