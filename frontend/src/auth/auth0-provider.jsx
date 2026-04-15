import { Auth0Provider } from '@auth0/auth0-react';

export function AuthProviderWithNavigate({ children }) {
  const authEnabled = (import.meta.env.VITE_AUTH_ENABLED || 'false') === 'true';

  if (!authEnabled) {
    return children;
  }

  return (
    <Auth0Provider
      domain={import.meta.env.VITE_AUTH0_DOMAIN}
      clientId={import.meta.env.VITE_AUTH0_CLIENT_ID}
      authorizationParams={{
        redirect_uri: window.location.origin,
        audience: import.meta.env.VITE_AUTH0_AUDIENCE,
      }}
      cacheLocation="localstorage"
      useRefreshTokens
    >
      {children}
    </Auth0Provider>
  );
}
