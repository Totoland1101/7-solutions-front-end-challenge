import type { User, DepartmentStats, DepartmentSummary } from '../types'

export async function fetchAllUsers(): Promise<User[]> {
  const res = await fetch('https://dummyjson.com/users?limit=0')
  if (!res.ok) throw new Error(`Failed to fetch users: ${res.statusText}`)
  const data = (await res.json()) as { users: User[] }
  return data.users
}

export function groupByDepartment(users: User[]): DepartmentSummary {
  type Accumulator = {
    male: number
    female: number
    ages: number[]
    hair: Record<string, number>
    addressUser: Record<string, string>
  }

  const grouped = users.reduce<Record<string, Accumulator>>((acc, user) => {
    const dept = user.company.department

    if (!acc[dept]) {
      acc[dept] = { male: 0, female: 0, ages: [], hair: {}, addressUser: {} }
    }

    const entry = acc[dept]
    entry[user.gender === 'male' ? 'male' : 'female']++
    entry.ages.push(user.age)
    entry.hair[user.hair.color] = (entry.hair[user.hair.color] ?? 0) + 1
    entry.addressUser[`${user.firstName}${user.lastName}`] = user.address.postalCode

    return acc
  }, {})

  return Object.fromEntries(
    Object.entries(grouped).map(([dept, data]): [string, DepartmentStats] => [
      dept,
      {
        male: data.male,
        female: data.female,
        ageRange: `${Math.min(...data.ages)}-${Math.max(...data.ages)}`,
        hair: data.hair,
        addressUser: data.addressUser,
      },
    ]),
  )
}
