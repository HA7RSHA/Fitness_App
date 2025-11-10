import { API_URL } from '@/lib/config';

export async function loginUser(email: string, password: string) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
}

export async function registerUser(name: string, email: string, password: string) {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
}

export async function getWorkouts(token: string) {
  const response = await fetch(`${API_URL}/workouts`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
}

export async function addWorkout(workout: any, token: string) {
  const response = await fetch(`${API_URL}/workouts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(workout)
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
}

export async function getNutrition(token: string) {
  const response = await fetch(`${API_URL}/nutrition`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
}

export async function addNutrition(nutrition: any, token: string) {
  const response = await fetch(`${API_URL}/nutrition`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(nutrition)
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
}