export default async function dataFetchPromise(url: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API}/${url}`,{cache: 'no-cache'});
  return res.json();
}
