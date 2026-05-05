import './App.css'
import Wrapper from './Wrapper'
import UserCard from './UserCard'

export default function App() {
  const users = [
    {
      name: "Virat Kohli",
      role: "Batsman",
      country: "India"
    },
    {
      name: "Manish",
      role: "Student",
      country: "India"
    }
  ]

  return (
    <>
      <h1>Users Dashboard</h1>

      <Wrapper title="User List">
        {users.map((user, index) => (
          <UserCard key={index} user={user} />
        ))}
      </Wrapper>
    </>
  )
}
