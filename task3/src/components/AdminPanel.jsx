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
export default AdminPanel;