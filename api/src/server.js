import 'dotenv/config';                     // loads .env into process.env (must be first)
import { app } from './app.js';

const port = process.env.PORT || 3001;
app.listen(port, (err) => {
    if (err) {
        console.error(`Failed to start server:`, err);
        process.exit(1);
    }
    console.log(`API running on http://localhost:${port}`);
});
