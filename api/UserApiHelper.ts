import { APIRequestContext, expect } from '@playwright/test';
import { UserData } from '../utils/userDataGenerator';

export class UserApiHelper {
  constructor(private request: APIRequestContext) {}

  async createUser(user: UserData): Promise<void> {
    const response = await this.request.post('https://automationexercise.com/api/createAccount', {
      form: {
        name: user.name,
        email: user.email,
        password: user.password,
        title: 'Mr',
        birth_date: '24',
        birth_month: '12',
        birth_year: '1990',
        firstname: user.firstName,
        lastname: user.lastName,
        company: user.company,
        address1: user.address,
        address2: '',
        country: user.country,
        zipcode: user.zipcode,
        state: user.state,
        city: user.city,
        mobile_number: user.mobileNumber,
      },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.responseCode).toBe(201);
  }

  async deleteUser(email: string, password: string): Promise<void> {
    const response = await this.request.delete('https://automationexercise.com/api/deleteAccount', {
      form: {
        email,
        password,
      },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.responseCode).toBe(200);
  }
}
