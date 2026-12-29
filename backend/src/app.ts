import express from "express";
import cors from "cors";
import authRouter from "./routes/auth.routes.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import { loggerMiddleware } from "./middlewares/logger.middleware.js";
import organizationRouter from "./routes/organization.routes.js";

const app = express();

const allowedOrigins = ["http://localhost:5173"];

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin: (origin, callback) => {
        if(!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    }
}))
app.use(loggerMiddleware);

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/organizations", organizationRouter);

app.use(errorMiddleware);

export default app;