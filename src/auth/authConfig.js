export const apiScope = `api://${process.env.REACT_APP_API_CLIENT_ID}/access_as_user`;

export const msalConfig = {
  auth: {
    clientId: process.env.REACT_APP_SPA_CLIENT_ID,
    authority: `https://login.microsoftonline.com/${process.env.REACT_APP_TENANT_ID}`,
    redirectUri: window.location.origin,
    postLogoutRedirectUri: window.location.origin,
  },
  cache: { cacheLocation: 'sessionStorage' },
};

export const loginRequest = { scopes: [apiScope] };
export const apiTokenRequest = { scopes: [apiScope] };