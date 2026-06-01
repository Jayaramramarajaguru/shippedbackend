require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const connectDB =
require("./config/db");

connectDB();

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(
  "/api/auth",
  require("./routes/authRoutes")
);

app.use(
  "/api/admin",
  require("./routes/adminRoutes")
);

app.use(
  "/api/enterprise",
  require("./routes/enterpriseRoutes")
);

app.use(
  "/api/vehicles",
  require("./routes/vehicleRoutes")
);

app.use(
  "/api/orders",
  require("./routes/orderRoute")
);

app.use(
  "/api/cart",
  require("./routes/cartRoutes")
);

app.use(
  "/api/tracking",
  require("./routes/trackingRoutes")
);

app.use(
  "/api/drivers",
  require("./routes/driverRoutes")
);

app.use(
  "/api/dashboard",
  require("./routes/dashboardRoutes")
);

const {
  notFound,
  errorHandler,
} = require("./middleware/errorMiddleware");

app.use(
  "/api/contact",
  require("./routes/contactRoutes")
);

app.use(notFound);

app.use(errorHandler);

const PORT =
process.env.PORT || 5000;

app.listen(PORT,()=>{
 console.log(`Server Running ${PORT}`);
});