type TokenGetter = () => string | null;
type RefreshHandler = () => Promise<string | null>;

let getAccessToken: TokenGetter = () => null;
let refreshHandler: RefreshHandler | null = null;
let inflightRefresh: Promise<string | null> | null = null;

export function configureHttpAuth(options: {
  getAccessToken: TokenGetter;
  onUnauthorized?: RefreshHandler;
}): void {
  getAccessToken = options.getAccessToken;
  refreshHandler = options.onUnauthorized ?? null;
}

export function getAuthToken(): string | null {
  return getAccessToken();
}

export async function refreshAccessTokenSingleFlight(): Promise<string | null> {
  if (!refreshHandler) return null;
  if (!inflightRefresh) {
    inflightRefresh = refreshHandler().finally(() => {
      inflightRefresh = null;
    });
  }
  return inflightRefresh;
}
