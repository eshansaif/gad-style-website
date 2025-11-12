import AllSearchClient from "./AllSearchClient";

export const revalidate = 60; // optional ISR

export default function Page({ searchParams }: { searchParams: any }) {
  const keyword = searchParams.q || "";
  const page = Number(searchParams.page) || 1;
  const limit = Number(searchParams.limit) || 20;

  return (
    <AllSearchClient
      keyword={keyword}
      initialPage={page}
      initialLimit={limit}
    />
  );
}
