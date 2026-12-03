import { useMemo } from 'react';

export const DOTS = 'DOTS';

const range = (start, end) =>
    Array.from({ length: end - start + 1 }, (_, index) => start + index);

export const usePagination = ({
    totalCount,
    pageSize,
    siblingCount = 1,
    currentPage
}) => {
    const paginationRange = useMemo(() => {
        if (totalCount <= 0 || pageSize <= 0) {
            return [];
        }

        const totalPageCount = Math.ceil(totalCount / pageSize);
        const totalPageNumbers = siblingCount * 2 + 5;

        if (totalPageNumbers >= totalPageCount) {
            return range(1, totalPageCount);
        }

        const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
        const rightSiblingIndex = Math.min(
            currentPage + siblingCount,
            totalPageCount
        );

        const shouldShowLeftDots = leftSiblingIndex > 2;
        const shouldShowRightDots = rightSiblingIndex < totalPageCount - 1;
        const firstPageIndex = 1;
        const lastPageIndex = totalPageCount;

        if (!shouldShowLeftDots && shouldShowRightDots) {
            const leftItemCount = 3 + 2 * siblingCount;
            return [...range(1, leftItemCount), DOTS, lastPageIndex];
        }

        if (shouldShowLeftDots && !shouldShowRightDots) {
            const rightItemCount = 3 + 2 * siblingCount;
            return [
                firstPageIndex,
                DOTS,
                ...range(totalPageCount - rightItemCount + 1, totalPageCount)
            ];
        }

        if (shouldShowLeftDots && shouldShowRightDots) {
            const middleRange = range(leftSiblingIndex, rightSiblingIndex);
            return [
                firstPageIndex,
                DOTS,
                ...middleRange,
                DOTS,
                lastPageIndex
            ];
        }

        return range(1, totalPageCount);
    }, [totalCount, pageSize, siblingCount, currentPage]);

    return paginationRange;
};