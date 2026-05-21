import { useState } from 'react' 
import './App.css' 

function App() { 
  const [title, setTitle] = useState(''); 
  const [details, setDetails] = useState(''); 
  const [tasks, setTasks] = useState([]); 

  const submitHandler = (e) => { 
    e.preventDefault(); 
    setTasks([...tasks, { title, details }]); 
    setTitle(''); 
    setDetails(''); 
  } 

  const deleteBtn = (idx) => {
    const copyTask = [...tasks];
    copyTask.splice(idx,1);
    setTasks(copyTask);
  }

  return ( 
    <div className='h-screen lg:flex bg-gradient-to-br from-slate-900 via-gray-800 to-gray-900 text-white overflow-hidden'> 
      
      <form onSubmit={submitHandler} className='flex gap-4 lg:w-1/2 p-10 flex-col items-start backdrop-blur-sm bg-white/5 shadow-xl rounded-tr-3xl m-2 lg:m-0 lg:rounded-none'> 
        <h1 className='text-5xl mb-2 font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent'>Add Notes</h1> 
        
        <input 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          type="text" 
          placeholder='Enter Notes Heading' 
          className='px-5 w-full font-medium py-3 border border-gray-600 rounded-xl outline-none bg-gray-800/80 text-white placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500/50 transition-all duration-200' 
        /> 
        
        <textarea 
          value={details} 
          onChange={(e) => setDetails(e.target.value)} 
          placeholder='Write Details Here' 
          className='px-5 w-full font-medium py-3 border border-gray-600 rounded-xl outline-none bg-gray-800/80 text-white placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500/50 transition-all duration-200' 
        ></textarea> 
        
        <button type='submit' className='bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 active:scale-95 font-semibold w-full outline-none text-white px-5 py-3 rounded-xl shadow-lg hover:shadow-indigo-500/25 transition-all duration-300'>Submit</button> 
      </form> 
      
      <div className='lg:w-1/2 lg:border-l border-white/10 p-10 flex flex-col h-full'> 
        <h1 className='text-4xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent'>Recent Notes</h1> 
        
        <div className='flex flex-wrap items-start justify-start gap-5 mt-6 h-[90%] overflow-auto custom-scroll'> 
          {tasks.map((elem, idx) => ( 
            <div 
              key={idx} 
              style={{ backgroundImage: `url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjVnzb43mvhfrHuucJtc1ardWEFsmiT2cpZg&s')` }} 
              className="flex justify-between flex-col items-start relative h-52 w-40 bg-cover bg-center rounded-xl text-slate-800 pt-9 pb-4 px-4 hover:-translate-y-1 transition-all duration-300 ease-out shadow-md" 
            > 
              <div> 
                <h3 className='leading-tight text-lg font-bold line-clamp-2 text-slate-900'>{elem.title}</h3> 
                <p className='mt-2 leading-tight text-xs font-semibold text-slate-600 line-clamp-3'>{elem.details}</p> 
              </div> 
              <button onClick={() => deleteBtn(idx)} className='w-full cursor-pointer active:scale-95 bg-red-500 hover:bg-red-600 py-1.5 text-xs rounded-md font-bold text-white shadow transition-all duration-200'>Delete</button> 
            </div> 
          ))} 
        </div> 
      </div> 
      
    </div> 
  ) 
} 

export default App
