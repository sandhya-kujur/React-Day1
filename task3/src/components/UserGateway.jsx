function AdminPanel({ user }) {
  return (
    <div>
      <h2>Admin Panel</h2>
      <p>Welcome, {user.name}</p>
      <p>Role: {user.role}</p>
      <p>Status: {user.status}</p>
    </div>
  );
}

function UserGateway() {
  const user = { name: "Alex", role: "admin", status: "active" }
 //const user = { name: "Rick", role: "developer", status: "suspended" }
 //const user = { name: "Marshal", role: "developer", status: "active" }

  if (user.status == "suspended") {
    return (
      <div>
        <h2>Account Suspended</h2>
        <p>Contact Support</p>
      </div>
    )
  }
   if (user.role === "admin") {
    return <AdminPanel user={user} />;
  }

  return (
    <div>
      <h2>Welcome, {user.name}</h2>
      <p>Role: {user.role}</p>
      <p>Status: {user.status}</p>
    </div>
  )
}
export default UserGateway;