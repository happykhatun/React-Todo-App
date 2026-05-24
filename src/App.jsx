import React, { useEffect, useState } from 'react'
import { ToastContainer, toast, Bounce, Slide } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { getDatabase, onValue, ref, set, push, update, remove } from "firebase/database";


const App = () => {
  // Input Task 
  const [task, setTask] = useState("")

  // All Task Store
  const [Alltask, setAllTask] = useState([])

  // Input Value Change Function
  const handlClick = (e) => {
    setTask(e.target.value)
  }

  //  ADD TASK
  const click = (e) => {
    e.preventDefault()

    // Input Validation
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
    }
    else {

      // Firebase Database
      const db = getDatabase();
      set(push(ref(db, "TodoName")), {
        TodoName: task
      })

      // Success Message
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
      setTask("")
    }
  }

  useEffect(() => {
    const db = getDatabase();
    let todoRef = ref(db, "TodoName")
    onValue(todoRef, (snapshot) => {
      let Arr = []
      snapshot.forEach((item) => {
        Arr.push({
          ...item.val(),
          id: item.key
        })
      })
      setAllTask(Arr)
    })
  }, [])

  // Delete task

  const handleDelete = (id) => {
    const db = getDatabase()
    remove(ref(db, "TodoName/" + id))
  }
  const handleEdit = (id, oldTask) => {
    let newTask = prompt("Edit Your Task", oldTask)
    if (newTask) {
      const db = getDatabase()
      update(ref(db, "TodoName/" + id), {
        TodoName: newTask
      })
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
              value={task}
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

          <ul className='mt-6 space-y-4'>
            {
              Alltask.map((item, index) => {
                return (
                  <li
                    key={index}
                    className='bg-white/10 border border-white/20 rounded-2xl px-5 py-4 flex items-center justify-between shadow-lg'
                  >

                    {/* Task Text */}
                    <h2 className='text-white text-lg font-medium'>
                      {item.TodoName}
                    </h2>

                    {/* Buttons */}
                    <div className='flex gap-3'>

                      <button
                        onClick={() => handleEdit(item.id, item.TodoName)}
                        className='px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-semibold transition-all cursor-pointer'
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className='px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white font-semibold transition-all cursor-pointer'
                      >
                        Delete
                      </button>

                    </div>
                  </li>
                )
              })
            }
          </ul>
        </div>
      </section>
    </div>
  )
}

export default App
