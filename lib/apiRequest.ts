import toast from "react-hot-toast";

type SetLoadingType = (loading: boolean) => void;
type ResetType = () => void;
type RedirectType = () => void;

interface ApiResponse {
  message?: string;
  [key: string]: any;
}

export async function makePostRequest(
  setLoading: SetLoadingType,
  endpoint: string,
  data: Record<string, any>,
  resourceName: string,
  reset: ResetType,
  redirect: RedirectType
): Promise<void> {
  try {
    setLoading(true);
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    if (!baseUrl) throw new Error("NEXT_PUBLIC_BASE_URL is not defined");

    const response = await fetch(`${baseUrl}/${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const responseData: ApiResponse = await response.json();

    if (response.ok) {
      setLoading(false);
      toast.success(`New ${resourceName} Created Successfully`);
      reset();
      redirect();
    } else {
      setLoading(false);
      if (response.status === 409) {
        toast.error(`${responseData.message}`);
      } else {
        toast.error("Something went wrong, please try again");
      }
    }
  } catch (error) {
    setLoading(false);
    console.error(error);
  }
}

export async function makePutRequest(
  setLoading: SetLoadingType,
  endpoint: string,
  data: Record<string, any>,
  resourceName: string,
  redirect: RedirectType,
  reset?: ResetType // made optional since you didn't call it in original code
): Promise<void> {
  try {
    setLoading(true);
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    if (!baseUrl) throw new Error("NEXT_PUBLIC_BASE_URL is not defined");

    const response = await fetch(`${baseUrl}/${endpoint}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      setLoading(false);
      toast.success(`${resourceName} Updated Successfully`);
      redirect();
    } else {
      setLoading(false);
      toast.error("Something went wrong");
    }
  } catch (error) {
    setLoading(false);
    console.error(error);
  }
}
