
import express from "express";
import cors from "cors";
import morgan from "morgan";
import studentRoutes from "./routes/student.route";
import {errorMiddleware} from "./middlewares/error.middleware";

const app=express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/students",studentRoutes);

app.use(errorMiddleware);

export default app;
