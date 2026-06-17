// Neon Specific Fix
import net from "node:net";
net.setDefaultAutoSelectFamily(false);

import "dotenv/config";
import app from "./src/app.js";


const PORT = process.env.PORT || 3000;
// Server Running
app.listen(PORT, () => {
  console.log(`Server Running on PORT:${PORT}`);
});
