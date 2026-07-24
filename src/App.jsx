import React, { useState } from 'react'

const App = () => {

  // Usestate for inputs
  const [title, settitle]= useState("")
  const [details, setdetails]= useState("")

  const [task, setTask]= useState([])

  // SubmitHsndler Function
  const submitHandler=(e)=>{
    e.preventDefault()
    
    const copytask= [...task]
    copytask.push({title, details})
    
    setTask(copytask)
    console.log(task);
    

    settitle('')
    setdetails('')
  }

  const deletetask=(idx)=>{
    const copytask= [...task]

    copytask.splice(idx,1)

    setTask(copytask)
  }

  return (
    <div className='h-screen lg:flex bg-black text-white '>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className='flex gap-4 flex-col lg:w-1/2 items-start p-10'>
          <h1 className='text-3xl font-bold'>Add Notes</h1>

          // Normal input
          <input 
          value={title}
          onChange={(e)=>{
            settitle(e.target.value)
          }}
        type='text' 
        placeholder='Enter Note Heading'
        className='px-5 w-full py-2 font-medium outline-none border-2 rounded'
        />

          // Detailed input
        <textarea 
        value={details}
        onChange={(e)=>{
          setdetails(e.target.value)
        }}
        className='px-5 w-full h-32 flex font-medium items-start flex-row outline-none py-2 border-2 rounded'
        type='text' 
        placeholder='Write Details'
        />

        // Submit Button
        <button className='bg-white active:bg-gray-300 font-medium outline-none w-full text-black px-5 py-2 rounded'>submit</button>       

      </form>

      <div className=' lg:w-1/2 lg:border-l-2 p-10'>
      <h1 className='text-3xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap items-start justify-start gap-5 mt-5 h-[90%] overflow-auto'>
          {task.map(function(elem,idx){
            return <div key={idx} className='flex justify-between flex-col items-start relative h-52 w-40 rounded-xl text-black bg-cover py-9 px-4 pb-4 bg-[url("https://www.onlygfx.com/wp-content/uploads/2022/03/realistic-notebook-notepage-paper-background-2-cover.jpg")]'> 
              <div>
                <h3 className='leading-tight text-lg font-bold'>{elem.title}</h3>
                <p className='mt-4 leading-tight text-sm font-medium text-gray-500'>{elem.details}</p>
              </div>
              <button onClick={()=>{
                deletetask(idx)
              }} className='w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white'>Delete</button>
            </div>
          })}
        </div>
      </div>

    </div>
  )
}

export default App
