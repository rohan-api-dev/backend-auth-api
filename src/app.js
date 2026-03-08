const express = require("express");
const connectDB = require("./db/db");
const loggerMiddleware = require("./middlewares/logger.middleware")
const authRoutes = require("./routes/auth.route");
const app = express();

connectDB();

app.use(express.json());
app.use(loggerMiddleware);
app.use("/api/users", require("./routes/user.routes"));
app.use(require("./middlewares/error.middlewares"));
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
    res.json({ message: "Backend mentorship started"});
});

module.exports = app;
