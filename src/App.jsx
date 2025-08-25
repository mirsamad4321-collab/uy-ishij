import img from './assets/77.png'

function App() {
 

  return (
    <>
    <div className="flex justify-center pt-30">
        <div className="bg-gray-400 w-150 rounded-3xl  h-100">
        <p className="text-3xl ps-10 pt-10">Hello  my name is: <span className="text-yellow-300">name</span></p>
        <p className="text-3xl ps-10 pt-3">This is the day: <span className="text-yellow-300">12.12.2024</span></p>
        <p className="text-3xl ps-10 pt-3">A random number from 0 to 100:</p>
        <img className='ps-55 pt-15' src={img} alt="" />
      </div>
    </div>
     
    </>
  )
}

export default App
