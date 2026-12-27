import dotnev from "dotenv";
dotnev.config();

export const env = {
    PORT: Number(process.env.PORT) || 3000,
}