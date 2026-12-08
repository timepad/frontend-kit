export const Media = {
  mobile: "(max-width: 767px)",
  tablet: "(min-width: 768px) and (max-width: 1279px)",
} as const;

export type CustomMedia = Record<string, number | string | undefined>;

export type MediaObject<T extends CustomMedia> = Record<
  keyof typeof Media,
  boolean
> &
  Record<keyof T, boolean | undefined>;
