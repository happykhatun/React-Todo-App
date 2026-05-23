import React, { useState } from 'react'
import { ToastContainer, toast, Bounce, Slide } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const App = () => {
  const [task, setTask] = useState("")

  const handlClick = (e) => {
    setTask(e.target.value)
  }

  const click = (e) => {
    e.preventDefault()
    if (task == "") {
      toast.error('Please Enter Your Task', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      })
    } else {
      toast.success('Task Added Successfully', {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Slide,
      });
    }
  }



  return (
    <div>
      <ToastContainer />
      <section className="min-h-screen bg-linear-to-r from-slate-900 to-slate-700 flex items-center justify-center px-4">
        <div className="w-full max-w-2xl bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-10">

          <h1 className="text-5xl font-bold text-center text-white mb-3">
            My Todo App
          </h1>

          <p className="text-center text-slate-300 mb-8">
            Organize your daily tasks easily
          </p>

          <form className="flex flex-col md:flex-row gap-4">

            <input
              type="text"
              onChange={handlClick}
              placeholder="Enter your task..."
              className="flex-1 px-5 py-4 rounded-xl bg-white/20 text-white placeholder:text-slate-300 outline-none border border-white/20 focus:border-amber-400 focus:ring-2 focus:ring-amber-500 transition-all"
            />

            <button
              type="submit"
              onClick={click}
              className="px-8 py-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-semibold shadow-lg transition-all duration-300 cursor-pointer"
            >
              Add Task
            </button>

          </form>
        </div>
      </section>
    </div>
  )
}

export default App
