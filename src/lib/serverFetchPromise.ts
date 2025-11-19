export default async function serverFetchPromise(url: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API}/${url}`,
    // {next : {revalidate : 60 * 1}}
    {cache : "no-cache"}
  
  );
  return res.json();
}
