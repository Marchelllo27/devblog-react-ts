type TMethod = "GET" | "POST" | "PUT" | "DELETE";
type TBody = object | null;
type THeaders =
  | {
      "Content-Type"?: string;
      Authorization?: string;
    }
  | {};

const httpRequest = async (url: string, method: TMethod = "GET", body: TBody = null, headers: THeaders = {}) => {
  const response = await fetch(url, {
    method,
    body: JSON.stringify(body),
    headers,
  });

  const responseData = await response.json();

  if (responseData.errors) return { ...responseData, status: response.status };

  if (!response.ok) {
    throw new Error(responseData.message);
  }

  return responseData;
};

export default httpRequest;
