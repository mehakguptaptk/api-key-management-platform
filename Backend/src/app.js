import express from "express";
import userRouter from "./routes/user.routes.js";
const app = express();

app.use(express.json());
app.use('/api/v1/users', userRouter);

app.get('/health', (req, res) => {
  res.json({
    "status": "ok",
    "message": "API is healthy"
  })
})
export default app;