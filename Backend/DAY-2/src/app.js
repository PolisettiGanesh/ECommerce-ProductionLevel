import express from 'express'
import userRoutes from '../routes/user.routes.js'
import productRoutes from '../routes/product.routes.js'
import healthRoutes from '../routes/health.routes.js'
const app = express()

app.use(express.json())
app.use('/api/v1', userRoutes)
app.use('/api/v1', productRoutes)
app.use('/api/v1', healthRoutes)

app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: '🚀 Welcome to shopKart Backend !',
    })
})
export default app
