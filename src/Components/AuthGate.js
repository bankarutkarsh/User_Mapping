import { AuthenticatedTemplate, UnauthenticatedTemplate, useMsal } from '@azure/msal-react';
import { InteractionStatus } from '@azure/msal-browser';
import { loginRequest } from '../auth/authConfig';
import Home from './Home';

export default function AuthGate() {
  const { instance, inProgress } = useMsal();
  return (
    <>
      <AuthenticatedTemplate>
        <Home />
      </AuthenticatedTemplate>
      <UnauthenticatedTemplate>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, height: '100vh', alignItems: 'center', justifyContent: 'center' }}>
          <h1 className='title'>User Mapping</h1>
          <button
            className='button is-primary'
            disabled={inProgress !== InteractionStatus.None}
            onClick={() => instance.loginRedirect(loginRequest)}
          >
            Sign in with Microsoft
          </button>
        </div>
      </UnauthenticatedTemplate>
    </>
  );
}