import express from 'express'
import employeesRoutes from './routes/employees.routes.js'
import indexRoutes from './routes/index.routes.js'

const port = 3000
const app = express()

app.use(express.json())

app.use(indexRoutes)
app.use('/api', employeesRoutes)

console.log(`Server is running on port: ${port}`)
app.listen(port)
