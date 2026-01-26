const express = require('express')
const cors = require('cors')
const usersRoutes = require('./routes/users.routes')

const app = express()

app.use(cors())
app.use(express.json())

app.use('/users', usersRoutes)

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000')
})

