import CategoryProductClient from "../../CategoryProductClient";

export const revalidate = 60;

export default function Page({ params, searchParams }: any) {
  const id = params.id;
  const page = Number(searchParams.page) || 1;
  const limit = Number(searchParams.limit) || 20;

  return (
    <CategoryProductClient
      id={id}
      type="childcategory"
      initialPage={page}
      initialLimit={limit}
    />
  );
}
