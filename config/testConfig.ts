import dotenv from 'dotenv';

dotenv.config();
export const config = {
    amazonBaseUrl: process.env.AMAZON_BASE_URL || '',
    petstoreBaseUrl: (process.env.PETSTORE_BASE_URL || 'https://petstore.swagger.io/v2').replace(/\/?$/, '/'),
    petEndpoint: process.env.PET_ENDPOINT || ''
};
