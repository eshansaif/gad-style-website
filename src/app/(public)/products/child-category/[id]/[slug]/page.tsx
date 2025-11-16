import CategoryProductClient from "../../../CategoryProductClient";

export const revalidate = 60;

export default function Page({ params, searchParams }: any) {
  const { id, slug } = params;
  const page = Number(searchParams.page) || 1;
  const limit = Number(searchParams.limit) || 20;

  const formatSlug = (s?: string) =>
    (s ?? "")
      .replace(/([a-z])([A-Z])/g, "$1 $2")
      .replace(/[-_]+/g, " ")
      .toLowerCase()
      .replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <CategoryProductClient
      id={id}
      slug={formatSlug(slug)}
      type="childcategory"
      initialPage={page}
      initialLimit={limit}
    />
  );
}
