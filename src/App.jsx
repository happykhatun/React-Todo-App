import React from 'react'

const App = () => {
  return (
    <div>
      <section className='bg-linear-to-r from-slate-900 to-slate-700 min-h-screen'>
        <div className="container mx-auto">
          <h1 className=' text-center text-5xl py-10 text-white  font-bold'>My Todo App</h1>
          <form className="max-w-xl mx-auto bg-white shadow-2xl p-10 rounded-lg justify-center flex items-center gap-5  ">
            <div className="mb-5">
              <label htmlFor="email" className="block mb-2.5 text-sm font-medium text-heading">Enter Your Task</label>
              <input type="text" id="text" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand  w-100 py-4 px-3 shadow-xs placeholder:text-body" placeholder="Please enter your task" />
            </div>
            <div>
            <button type="submit" className="text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-lg text-sm px-4 py-2.5 focus:outline-none bg-amber-700 hover:bg-amber-900 cursor-pointer">Submit</button>
            </div>
          </form>
        </div>
      </section>



    </div>
  )
}

export default App
