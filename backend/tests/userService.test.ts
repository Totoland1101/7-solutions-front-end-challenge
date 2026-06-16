import { groupByDepartment } from '../src/services/userService'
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
  {
    id: 2,
    firstName: 'Jane',
    lastName: 'Smith',
    age: 25,
    gender: 'female',
    hair: { color: 'Blond', type: 'Curly' },
    address: { postalCode: '67890' },
    company: { department: 'Engineering' },
  },
  {
    id: 3,
    firstName: 'Bob',
    lastName: 'Jones',
    age: 40,
    gender: 'male',
    hair: { color: 'Brown', type: 'Wavy' },
    address: { postalCode: '11111' },
    company: { department: 'Marketing' },
  },
]

describe('groupByDepartment', () => {
  it('groups users by department', () => {
    const result = groupByDepartment(mockUsers)
    expect(Object.keys(result)).toContain('Engineering')
    expect(Object.keys(result)).toContain('Marketing')
  })

  it('counts gender correctly', () => {
    const result = groupByDepartment(mockUsers)
    expect(result.Engineering.male).toBe(1)
    expect(result.Engineering.female).toBe(1)
    expect(result.Marketing.male).toBe(1)
    expect(result.Marketing.female).toBe(0)
  })

  it('calculates age range correctly', () => {
    const result = groupByDepartment(mockUsers)
    expect(result.Engineering.ageRange).toBe('25-30')
    expect(result.Marketing.ageRange).toBe('40-40')
  })

  it('counts hair colors correctly', () => {
    const result = groupByDepartment(mockUsers)
    expect(result.Engineering.hair.Black).toBe(1)
    expect(result.Engineering.hair.Blond).toBe(1)
  })

  it('maps addressUser as firstNameLastName → postalCode', () => {
    const result = groupByDepartment(mockUsers)
    expect(result.Engineering.addressUser.JohnDoe).toBe('12345')
    expect(result.Engineering.addressUser.JaneSmith).toBe('67890')
    expect(result.Marketing.addressUser.BobJones).toBe('11111')
  })

  it('returns empty object for empty input', () => {
    expect(groupByDepartment([])).toEqual({})
  })
})
