export const CATEGORY_PAGE_SIZE = 9;
export const MAX_CATEGORY_PAGE = 100;
export const MAX_CATEGORY_FILTER_VALUES = 50;
export const MAX_CATEGORY_PRICE = 1_000_000;
export const MAX_DATABASE_ID = 2_147_483_647;

export const sanitizeCategoryIds = (values?: readonly number[]) =>
  (values ?? [])
    .filter(
      (value) =>
        Number.isInteger(value) && value > 0 && value <= MAX_DATABASE_ID,
    )
    .slice(0, MAX_CATEGORY_FILTER_VALUES);
