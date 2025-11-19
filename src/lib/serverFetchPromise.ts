export default async function serverFetchPromise(url: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API}/${url}`,{next : {revalidate : 60 * 5}});
  return res.json();
}
