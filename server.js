require('dotenv').config();
const app=require('./src/app');
const connectDB=require('./src/db/db');

// Validate required environment variables
if (!process.env.IMAGEKIT_PUBLIC_KEY || !process.env.IMAGEKIT_PRIVATE_KEY || !process.env.IMAGEKIT_URL_ENDPOINT) {
  console.error('Missing required ImageKit environment variables');
  process.exit(1);
}

connectDB();

app.listen(3000,()=>{
  console.log("Server is running on port 3000");
})


