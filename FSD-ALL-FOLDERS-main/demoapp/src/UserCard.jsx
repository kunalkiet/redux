export default function UserCard({ user }) {
  return (
    <div>
      <h2>Username: {user.name}</h2>
      <h2>Role: {user.role}</h2>
      <h2>Country: {user.country}</h2>
    </div>
  )
}
