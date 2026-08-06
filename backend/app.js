import express from 'express';
import product from './routes/productRoutes.js' 
import errorHandleMiddleware from './middleware/error.js'
const app=express()

//middleware .pass incomming request with json payload
app.use(express.json())

//route
app.use('/api/v1',product)

//use this middleware only after the routes
app.use(errorHandleMiddleware)

export default app;