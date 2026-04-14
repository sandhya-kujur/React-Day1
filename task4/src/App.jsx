import './App.css'

function App() {
  const currentYear = new Date().getFullYear();
  const JSXelement=<h1 className="title">Current year: {currentYear}</h1>
   return (
    <>{JSXelement}</>  
  )
}

export default App
