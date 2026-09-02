type AssetFetcher = {
  fetch(request: Request): Promise<Response>;
};

type WorkerEnvironment = {
  ASSETS: AssetFetcher;
};

export default {
  async fetch(request: Request, environment: WorkerEnvironment): Promise<Response> {
    const response = await environment.ASSETS.fetch(request);
    if (response.status !== 404 || request.method !== "GET") return response;

    const accept = request.headers.get("accept") ?? "";
    if (!accept.includes("text/html")) return response;

    const fallbackUrl = new URL("/", request.url);
    return environment.ASSETS.fetch(new Request(fallbackUrl, request));
  },
};
