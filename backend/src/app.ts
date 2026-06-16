import express from 'express'
import { fetchAllUsers, groupByDepartment } from './services/userService'

const app = express()

app.get('/users/department-summary', async (_req, res) => {
  try {
    const users = await fetchAllUsers()
    res.json(groupByDepartment(users))
  } catch {
    res.status(500).json({ error: 'Failed to fetch user data' })
  }
})

export default app
