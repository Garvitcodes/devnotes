import 'dotenv/config';                     // loads .env into process.env (must be first)
import { app } from './app.js';
import { connectDB } from './config/db.js';

const port = process.env.PORT || 3001;

await connectDB(process.env.MONGODB_URI);  // must be before app.listen() so DB is ready for requests
app.listen(port, (err) => {
    if (err) {
        console.error(`Failed to start server:`, err);
        process.exit(1);
    }
    console.log(`API running on http://localhost:${port}`);
});
