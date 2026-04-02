import "dotenv/config"
import app from "./app.js";
import { env } from "process";

const PORT = env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

export default app;