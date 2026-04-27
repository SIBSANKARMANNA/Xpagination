import { useState,useEffect} from 'react'
import './App.css'
import axios from 'axios';
import { useSnackbar } from 'notistack'



function App() {
  const [users,setUsers]=useState([])
  const [currentPage,setCurrentPage]=useState(1);
  const Items_Per_Page=10;
  const { enqueueSnackbar } = useSnackbar();
 
  useEffect(()=>{
    const ExtractUsers=async ()=>{
      try{
        let res=await axios.get('https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json');
        setUsers(res.data)
      }
      catch(e){
        alert("failed to fetch data");
        enqueueSnackbar('failed to fetch data', { variant: 'error' });
        console.log(e);
        console.error('failed to fetch data');
      }
    };
    ExtractUsers();
  },[])

  const total_pages=Math.ceil(users.length/Items_Per_Page);
  const start_index=(currentPage-1)*Items_Per_Page;
  const end_index=start_index+Items_Per_Page;
  const currentUsers=users.slice(start_index,end_index);

  return (
    <div className='App'>
      <h1 className='title'>Employee Data Table</h1>
      <table>
        <thead>
          <tr>
            <th className='head'>ID</th>
            <th className='head'>Name</th>
            <th className='head'>Email</th>
            <th className='head'>Role</th>
          </tr>
        </thead>
        <tbody>
          {currentUsers.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className='pagination'>
        <button onClick={()=>setCurrentPage(currentPage-1)} disabled={currentPage===1}>
          Previous
        </button>
        {Array.from({length:total_pages},(_,i)=>i+1).map(page=>(
          <button key={page} onClick={()=>setCurrentPage(page)} className={currentPage===page?'active':''}>{page}</button>
        ))}
        <button onClick={()=>setCurrentPage(currentPage+1)} disabled={currentPage===total_pages}>
          Next
        </button>
      </div>
    </div>
  )
}

export default App
