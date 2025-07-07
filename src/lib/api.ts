export async function getCategoriesFromServer() {
  const BASE_API_URL = process.env.NEXT_PUBLIC_API
  const DEFAULT_USER_ID = process.env.NEXT_PUBLIC_USER_ID

  const res = await fetch(`${BASE_API_URL}/public/categories/${DEFAULT_USER_ID}`, {
    next: { revalidate: 60 }, // ✅ ISR
  })

  if (!res.ok) {
    throw new Error("Failed to fetch categories")
  }

  return res.json() // ✅ returns data
}

export async function getNewArrivalsFromServer() {
  const BASE_API_URL = process.env.NEXT_PUBLIC_API
  const DEFAULT_USER_ID = process.env.NEXT_PUBLIC_USER_ID

  const res = await fetch(`${BASE_API_URL}/public/new-arrivals/${DEFAULT_USER_ID}`, {
    next: { revalidate: 60 }, // ✅ ISR
  })

  if (!res.ok) {
    throw new Error("Failed to fetch new arrivals")
  }

  return res.json() // ✅ returns data
}

export async function getSlidersFromServer() {
  const BASE_API_URL = process.env.NEXT_PUBLIC_API!
  const DEFAULT_USER_ID = process.env.NEXT_PUBLIC_USER_ID!
  const url = `${BASE_API_URL}/get-sliders/${DEFAULT_USER_ID}`

  console.log("Fetching sliders from:", url)

  const res = await fetch(url, {
    next: { revalidate: 60 },
  })

  if (!res.ok) {
    const errorText = await res.text()
    console.error("Failed to fetch sliders:", res.status, errorText)
    throw new Error("Failed to fetch sliders")
  }

  const json = await res.json()
  return json.data // Assuming the API wraps actual data under "data"
}

export async function getBannerFromServer() {
  const BASE_API_URL = process.env.NEXT_PUBLIC_API!
  const DEFAULT_USER_ID = process.env.NEXT_PUBLIC_USER_ID!
  const url = `${BASE_API_URL}/get-banners/${DEFAULT_USER_ID}`

  console.log("Fetching banner from:", url)

  const res = await fetch(url, {
    next: { revalidate: 60 },
  })

  if (!res.ok) {
    const errorText = await res.text()
    console.error("Failed to fetch sliders:", res.status, errorText)
    throw new Error("Failed to fetch sliders")
  }

  const json = await res.json()
  return json.data // Assuming the API wraps actual data under "data"
}
