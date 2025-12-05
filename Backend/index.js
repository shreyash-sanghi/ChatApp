import { envProvider } from "./src/constant/envProvider.js";
import { connectDB } from "./src/db/database.js";
import {server} from "./src/server.js";
await connectDB();


server.listen(envProvider.port, () => {
  console.log(`Server is Running on port ${envProvider.port}`);
});