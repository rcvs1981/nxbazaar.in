
export async function getData<T>(endpoint: string): Promise<T[]> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    const response = await fetch(`${baseUrl}/api/${endpoint}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch: ${response.statusText}`);
    }

    const data: T[] = await response.json();
    return data;
  } catch (error) {
    console.error("getData error:", error);
    return [] as T[];
  }
}
