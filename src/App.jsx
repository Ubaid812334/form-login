import Signup from './components/Signup'
import Login from './components/Login'
import './App.css'

function App() {

  return (
    <>
      <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-4xl">
        <Signup />
        <Login />
      </div>
    </div>
    </>
  )
}

export default App
