const toOrigin = (value: string | undefined) => {
  if (!value) return null;

  try {
    return new URL(value).origin;
  } catch {
    return null;
  }
};

const mediaOrigins = Array.from(
  new Set(
    [
      toOrigin(process.env.NEXT_PUBLIC_MEDIA_URL),
      toOrigin(process.env.NEXT_PUBLIC_MEDIA_PUBLIC_URL),
    ].filter((origin): origin is string => Boolean(origin)),
  ),
);

const MediaPreconnect = () => (
  <>
    {mediaOrigins.map((origin) => (
      <link key={origin} rel="preconnect" href={origin} />
    ))}
  </>
);

export default MediaPreconnect;
