import { QueryClient, type QueryFunction } from '@tanstack/react-query';
import Cookies from 'js-cookie';
import { redirect } from '@tanstack/react-router';

const queryClient = new QueryClient();

const fetchWithAuth: QueryFunction = async ({ queryKey, signal }) => {
  const [url] = queryKey;
  const accessToken = Cookies.get('accessToken');

  const options: RequestInit = {
    method: 'GET',
    signal,
  };

  if (accessToken) {
    options.headers = {
      ...options.headers,
      Authorization: `Bearer ${accessToken}`,
    };
  }

  const response = await fetch(url as RequestInfo | URL, options);

  if (response.status === 401) {
    const refreshToken = Cookies.get('refreshToken');

    const refreshResponse = await fetch('http://localhost:3001/api/auth/refresh', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ refreshToken }),
    });

    if (refreshResponse.ok) {
      const { accessToken: newAccessToken, refreshToken: newRefreshToken } = await refreshResponse.json();

      Cookies.set('accessToken', newAccessToken, { expires: 1 });
      Cookies.set('refreshToken', newRefreshToken, { expires: 7 });

      // @ts-ignore
      options.headers.Authorization = `Bearer ${newAccessToken}`;
      return fetch(url as RequestInfo | URL, options);
    } else {
      throw new Error('Session expired. Please log in again.');
    }
  }

  return response;
};

interface FetchOptions extends RequestInit {
  headers?: {
    [key: string]: string;
  };
}

export const fetchWithAuthorization = async (url: string, options: FetchOptions = {}): Promise<any> => {
  const accessToken = Cookies.get('accessToken');

  if (accessToken) {
    options.headers = {
      ...options.headers,
      Authorization: `Bearer ${accessToken}`,
    };
  }

  const response = await fetch(url, options);

  if (response.status === 401) {
    const refreshToken = Cookies.get('refreshToken');

    const refreshResponse = await fetch('http://localhost:3001/api/auth/refresh', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ refreshToken }),
    });

    if (refreshResponse.ok) {
      const { accessToken: newAccessToken, refreshToken: newRefreshToken } = await refreshResponse.json();

      Cookies.set('accessToken', newAccessToken, { expires: 1 / 48 });
      Cookies.set('refreshToken', newRefreshToken, { expires: 7 });

      // @ts-ignore
      options.headers.Authorization = `Bearer ${newAccessToken}`;
      return fetch(url, options);
    } else {
      Cookies.remove('accessToken');
      Cookies.remove('refreshToken');
      redirect({ to: '/auth/login', replace: true })
    }
  }

  return response;
};


queryClient.setDefaultOptions({
  queries: {
    queryFn: fetchWithAuth,
  },
});

export default queryClient;
