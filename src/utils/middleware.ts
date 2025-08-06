
import { QueryClient, type QueryFunction } from '@tanstack/react-query';
import Cookies from 'js-cookie';
import { redirect } from '@tanstack/react-router';

const BASE_URL = 'http://localhost:3001/api'; // Define la base URL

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
      Authorization: `Bearer ${accessToken}`, // Corregido
    };
  }

  const response = await fetch(`${BASE_URL}${url}`, options); // Concatenar la base URL

  if (response.status === 401) {
    const refreshToken = Cookies.get('refreshToken');

    const refreshResponse = await fetch(`${BASE_URL}/auth/refresh`, { // Concatenar la base URL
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
      options.headers.Authorization = `Bearer ${newAccessToken}`; // Corregido
      return fetch(`${BASE_URL}${url}`, options); // Concatenar la base URL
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
      Authorization: `Bearer ${accessToken}`, // Corregido
    };
  }

  const response = await fetch(`${BASE_URL}${url}`, options); // Concatenar la base URL

  if (response.status === 401) {
    const refreshToken = Cookies.get('refreshToken');

    const refreshResponse = await fetch(`${BASE_URL}/auth/refresh`, { // Concatenar la base URL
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
      options.headers.Authorization = `Bearer ${newAccessToken}`; // Corregido
      return fetch(url, options); // Concatenar la base URL
    } else {
      Cookies.remove('accessToken');
      Cookies.remove('refreshToken');
      redirect({ to: '/auth/login', replace: true });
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