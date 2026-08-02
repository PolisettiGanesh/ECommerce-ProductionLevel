import express from 'express'
import userRoutes from './routes/user.routes.js'
const app = express()

app.use(express.json())
app.use('/api/users', userRoutes)

app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: '🚀 Welcome to shopKart Backend !',
    })
})
export default app
