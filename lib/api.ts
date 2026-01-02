const BASE_URL = "http://localhost:8000/api";

export const api = {
  async getTasks(userId: string, token: string) {
    const res = await fetch(`${BASE_URL}/tasks`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    return res.json();
  },
  
  async createTask(title: string, userId: string, token: string) {
    const res = await fetch(`${BASE_URL}/tasks`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}` 
      },
      body: JSON.stringify({ title, completed: false })
    });
    return res.json();
  }
};