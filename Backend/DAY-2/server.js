process.on('uncaughtException', (err) => {
    console.log('UNCAUGHT EXCEPTION !')
    console.log(err.name)
    console.log(err.message)
    process.exit(1)
})

import 'dotenv/config'
import app from './src/app.js'
const PORT = process.env.PORT || 5000
console.log(PORT)

const server = app.listen(PORT, () => {
    console.log(`🚀shopKart Backend Successfully started !`)
    console.log(`Environment : ${process.env.NODE_ENV}`)
    console.log(`server is running on : http://localhost:${PORT}`)
})

process.on('unhandledRejection', (err) => {
    console.log('UNHANDLED PROMISE REJECTION !')
    console.log(err.message)
    console.log(err.name)

    server.close(() => {
        process.exit(1)
    })
})
