function Sidebar() {
  return (
    <aside>
      <h2>Sidebar</h2>
      <p>Navigation links or options go here.</p>
    </aside>
  );
}

function MainContent() {
  return (
    <main>
      <h1>Main Content</h1>
      <p>This is the main area where dashboard details appear.</p>
    </main>
  );
}

function StatusFooter() {
  return (
    <footer>
      <p>Status: All systems are running normally.</p>
    </footer>
  );
}

export default function Dashboard() {
  return (
    <div>
      <Sidebar />
      <MainContent />
      <StatusFooter />
    </div>
  );
}
