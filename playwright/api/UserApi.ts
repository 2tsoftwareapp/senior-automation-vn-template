import { APIRequestContext } from '@playwright/test';

export class UserApi {
  constructor(private request: APIRequestContext) {}

  async createUser(data: { email: string; password: string }) {
    const response = await this.request.post('/api/users', { data });
    return response.json();
  }

  async deleteUser(userId: string) {
    await this.request.delete(`/api/users/${userId}`);
  }
}
