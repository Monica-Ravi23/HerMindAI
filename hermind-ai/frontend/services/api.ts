/**
 * API service - base URL and auth header for HerMindAI backend
 * Token storage: SecureStore on native, AsyncStorage/localStorage on web
 */
const API_BASE = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000';
const TOKEN_KEY = 'auth_token';

export async function getToken(): Promise<string | null> {
  try {
    if (typeof localStorage !== 'undefined') {
      return localStorage.getItem(TOKEN_KEY);
    }
    const { getItemAsync } = await import('@react-native-async-storage/async-storage');
    return await getItemAsync(TOKEN_KEY);
  } catch {
    try {
      const { getItemAsync } = await import('expo-secure-store');
      return await getItemAsync(TOKEN_KEY);
    } catch {
      return null;
    }
  }
}

export async function setToken(token: string): Promise<void> {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(TOKEN_KEY, token);
      return;
    }
    const { setItemAsync } = await import('@react-native-async-storage/async-storage');
    await setItemAsync(TOKEN_KEY, token);
  } catch {
    const { setItemAsync } = await import('expo-secure-store');
    await setItemAsync(TOKEN_KEY, token);
  }
}

export async function clearToken(): Promise<void> {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(TOKEN_KEY);
      return;
    }
    const { removeItem } = await import('@react-native-async-storage/async-storage');
    await removeItem(TOKEN_KEY);
  } catch {
    try {
      const { deleteItemAsync } = await import('expo-secure-store');
      await deleteItemAsync(TOKEN_KEY);
    } catch (_) {}
  }
}

export async function fetchApi<T>(
  path: string,
  options: RequestInit & { skipAuth?: boolean } = {}
): Promise<T> {
  const { skipAuth, ...rest } = options;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((rest.headers as Record<string, string>) || {}),
  };
  if (!skipAuth) {
    const token = await getToken();
    if (token) headers['Authorization'] = `Bearer ${token}`;
  }
  const res = await fetch(`${API_BASE}${path}`, { ...rest, headers });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    let msg: string;
    if (typeof err.detail === 'string') {
      msg = err.detail;
    } else if (Array.isArray(err.detail)) {
      msg = err.detail.map((e: { msg?: string }) => e?.msg).filter(Boolean).join('. ') || res.statusText;
    } else {
      msg = res.statusText;
    }
    throw new Error(msg || res.statusText);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

export const api = {
  auth: {
    signup: (data: { name: string; email: string; password: string }) =>
      fetchApi<{ access_token: string }>('/auth/signup', { method: 'POST', body: JSON.stringify(data), skipAuth: true }),
    login: (data: { email: string; password: string }) =>
      fetchApi<{ access_token: string }>('/auth/login', { method: 'POST', body: JSON.stringify(data), skipAuth: true }),
    profile: () => fetchApi<{ id: number; name: string; email: string }>('/auth/profile'),
  },
  user: {
    getPersonalization: () => fetchApi<any>('/user/personalization'),
    updatePersonalization: (data: object) =>
      fetchApi<any>('/user/personalization', { method: 'PUT', body: JSON.stringify(data) }),
    savePersonalization: (data: object) =>
      fetchApi<any>('/user/personalization', { method: 'POST', body: JSON.stringify(data) }),
  },
  mood: {
    log: (data: { mood: string; intensity?: number; note?: string; trigger?: string; symptoms?: string }) =>
      fetchApi<any>('/mood', { method: 'POST', body: JSON.stringify(data) }),
    history: (days?: number) => fetchApi<any[]>(`/mood/history?days=${days ?? 30}`),
    analyze: (data: { mood: string; intensity?: number; note?: string }) =>
      fetchApi<any>('/ai/analyze-mood', { method: 'POST', body: JSON.stringify(data) }),
  },
  ai: {
    coach: (message: string) =>
      fetchApi<{ response: string }>('/ai/coach', { method: 'POST', body: JSON.stringify({ message }) }),
    voiceAssistant: (transcript: string) =>
      fetchApi<any>('/ai/voice-assistant', { method: 'POST', body: JSON.stringify({ transcript }) }),
  },
  cycle: {
    log: (data: object) => fetchApi<any>('/cycle/log', { method: 'POST', body: JSON.stringify(data) }),
    history: () => fetchApi<any[]>('/cycle/history'),
    predictions: () => fetchApi<any>('/cycle/predictions'),
    insights: () => fetchApi<any>('/cycle/insights'),
  },
  recommendations: {
    diet: (mood?: string) => fetchApi<any>(`/recommendations/diet?mood=${mood ?? 'neutral'}`),
    exercise: (mood?: string, energy?: string) =>
      fetchApi<any>(`/recommendations/exercise?mood=${mood ?? 'neutral'}&energy=${energy ?? 'medium'}`),
    relax: (mood?: string, time_min?: number) =>
      fetchApi<any>(`/recommendations/relax?mood=${mood ?? 'neutral'}&time_min=${time_min ?? 10}`),
    games: (stress?: string, mood?: string) =>
      fetchApi<any>(`/recommendations/games?stress=${stress ?? 'medium'}&mood=${mood ?? 'neutral'}`),
    dailyPlan: (mood?: string) => fetchApi<any>(`/recommendations/daily-plan?mood=${mood ?? 'neutral'}`),
  },
  progress: {
    dashboard: (days?: number) => fetchApi<any>(`/progress/dashboard?days=${days ?? 30}`),
    mindScore: () => fetchApi<{ mind_score: number }>('/progress/mind-score'),
    insights: (days?: number) => fetchApi<any>(`/progress/insights?days=${days ?? 30}`),
  },
};
