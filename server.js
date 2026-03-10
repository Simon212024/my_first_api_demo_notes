import express from "express";
import connectDatabase from "./src/database/connect.js";
import notesRoutes from "./src/notes/note-routes.js";
import globalErrorHandler from "./src/middlewares/error_middleware.js";
import authRouter from "./src/auth/auth_routes.js";
import dotenv from 'dotenv';
import notFoundMiddleware from "./src/middlewares/not_found_middleware.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// Routes
app.use("/api/notes", notesRoutes);
app.use('/api/auth',authRouter);
app.use(notFoundMiddleware);
//app.all('*', notFoundMiddleware);
app.use(globalErrorHandler);


// Start Server
const startServer = async () => {
  try {
    await connectDatabase();
    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Failed to connect to database:", error.message);
    process.exit(1);
  }
};

startServer();