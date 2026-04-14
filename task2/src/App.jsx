import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Button from './components/common/Button'
import './assets/styles.css'

function App() {
  const handleClick = () => {
    alert('Button clicked!');
  };
  return (
      <div>
      <Navbar />
      <main>
        <h2>Welcome to MyWebsite</h2>
        <p>This is the main content area.</p>
         <Button label="Click Me" onClick={handleClick} />
      </main>
      <Footer />
    </div>
  )
}

export default App
