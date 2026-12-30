import axios from 'axios';
import { InteractionRequiredAuthError } from '@azure/msal-browser';
import { msalInstance } from './msalInstance';
import { apiTokenRequest } from './authConfig';

const api = axios.create({ baseURL: process.env.REACT_APP_API_URL });

api.interceptors.request.use(async (config) => {
  const account = msalInstance.getActiveAccount() ?? msalInstance.getAllAccounts()[0];
  if (!account) throw new Error('Not signed in');
  try {
    // Returns a cached token, or silently gets a fresh one when it expires.
    const { accessToken } = await msalInstance.acquireTokenSilent({ ...apiTokenRequest, account });
    config.headers.Authorization = `Bearer ${accessToken}`;
  } catch (err) {
    if (err instanceof InteractionRequiredAuthError) {
      await msalInstance.acquireTokenRedirect({ ...apiTokenRequest, account });
    }
    throw err;
  }
  return config;
});

export default api;