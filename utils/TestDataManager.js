import dotenv from 'dotenv';

dotenv.config({ path: './env/.env.test' });

export const dataSet ={
cred:
    {
        username: process.env.USERNAME,
        password: process.env.PASSWORD,
        productName: "ZARA COAT 3"
    }
};
