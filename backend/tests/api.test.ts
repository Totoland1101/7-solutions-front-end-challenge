import request from 'supertest'
import app from '../src/app'
import * as userService from '../src/services/userService'
import type { User } from '../src/types'

const mockUsers: User[] = [
  {
    id: 1,
    firstName: 'John',
    lastName: 'Doe',
    age: 30,
    gender: 'male',
    hair: { color: 'Black', type: 'Straight' },
    address: { postalCode: '12345' },
    company: { department: 'Engineering' },
  },
]

describe('GET /users/department-summary', () => {
  beforeEach(() => {
    jest.spyOn(userService, 'fetchAllUsers').mockResolvedValue(mockUsers)
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('returns 200 with department summary', async () => {
    const res = await request(app).get('/users/department-summary')
    expect(res.status).toBe(200)
    expect(res.body.Engineering).toBeDefined()
    expect(res.body.Engineering.male).toBe(1)
    expect(res.body.Engineering.female).toBe(0)
    expect(res.body.Engineering.ageRange).toBe('30-30')
  })

  it('returns 500 when service throws', async () => {
    jest.spyOn(userService, 'fetchAllUsers').mockRejectedValue(new Error('Network error'))
    const res = await request(app).get('/users/department-summary')
    expect(res.status).toBe(500)
    expect(res.body.error).toBeDefined()
  })
})
