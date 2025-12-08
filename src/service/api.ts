import axios, { type AxiosResponse } from 'axios';
import type { Agent, ApiResponse, GetAgentResponse } from '../dto/types';

const REACT_APP_API_KEY = 'finance-app-api-key-1234';
const AUTH_URL = 'http://localhost:8083/api/authentication/login';
const BASE_URL = 'http://localhost:8080/api/agents';

export const loginAndGetToken = async (email: string, password: string): Promise<string> => {
    try {
        const response = await axios.get(AUTH_URL, {
            headers: {
                'username': email,
                'password': password,
                'x-api-key': REACT_APP_API_KEY
            },
            withCredentials: true
        });
        if (response.status !== 200) {
            throw new Error('Token not found in response');
        }
        localStorage.setItem('authToken', response.data.access_token);
        return response.data.access_token;
    } catch (error: any) {
        console.error('Login failed:', error.response?.data || error.message);
        throw error;
    }
};

export const createAgent = async (newAgent: Agent): Promise<ApiResponse> => {
    try {
        const authToken = localStorage.getItem('authToken');
        if (!authToken) {
            throw new Error('Authentication token not found.');
        }

        const response: AxiosResponse<ApiResponse> = await axios.post(BASE_URL, newAgent,
            {
                headers: {
                    Authorization: `Bearer ${authToken}`,
                    'x-api-key': REACT_APP_API_KEY,
                    'Content-Type': 'application/json',
                },
            }
        );
        return response.data;
    } catch (error: any) {
        console.error('Create Agent Failed:', error.response?.data || error.message);
        throw error;
    }
};

export async function fetchAgents(params: Record<string, any>): Promise<ApiResponse<GetAgentResponse<Agent>>> {
    const authToken = localStorage.getItem('authToken');

    const response = await axios.get<ApiResponse<GetAgentResponse<Agent>>>(BASE_URL, {
        params,
        headers: {
            Authorization: authToken ? `Bearer ${authToken}` : '',
            'x-api-key': REACT_APP_API_KEY,
        },
    });
    console.log(response.data)

    return response.data;
}




