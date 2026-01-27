import express from 'express';
import path from 'path';
import { clerkMiddleware } from '@clerk/express'
// import {serve} from 'inngest/express'
// import {  functions, inngest } from './config/inngest.js';
import { ENV } from './config/env.js';
import { connectDB } from './config/db.js';


import adminRoutes from './routes/admin.route.js';
import userRoutes from './routes/user.route.js';
import orderRoutes from './routes/order.route.js';




const app = express() ;
const __dirname = path.resolve();
app.use(express.json());

app.use(clerkMiddleware())
// app.use('/api/inngest', serve({client: inngest, functions: [functions.syncUser, functions.deleteUserFromDB]}))

app.get('/api/admin', adminRoutes)
app.get('/api/user', userRoutes)
app.get('/api/orders', orderRoutes)


app.get('/api/health',(req,res)=>{
    res.status(200).json({message:'the first api is connected sucessfully'})
})

if (ENV.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, '../admin/dist')));
    app.get('*', (req, res) =>
      res.sendFile(path.join(__dirname, '../admin/dist/index.html'))
    );
} else {
    app.get('/', (req, res) => {
      res.send('API is running....');
    });
}

const startServer = async () => {
  await connectDB();
  app.listen(ENV.PORT, () => {
    console.log(`Server is running on port ${ENV.PORT}`);
  });
};

startServer();
