
const corsOptions = {
  origin: "http://localhost:5173",
  methods: ["GET","POST","PUT","DELETE","OPTIONS","PATCH","HEAD"],
  credentials: true,
  allowedHeaders: ["Content-Type","Authorization"],
  preflightContinue: false,
  optionsSuccessStatus: 204
};