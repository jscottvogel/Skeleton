import type { ResourcesConfig } from 'aws-amplify';

export const amplifyConfig: ResourcesConfig = {
    Auth: {
        Cognito: {
            userPoolId: import.meta.env.VITE_USER_POOL_ID || 'us-east-1_mock',
            userPoolClientId: import.meta.env.VITE_USER_POOL_CLIENT_ID || 'mock_client_id',
        }
    }
};

export const isMockMode = !import.meta.env.VITE_USER_POOL_ID;
