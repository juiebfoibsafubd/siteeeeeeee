import { useState, useEffect } from "react";

export default function Home(){
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");

  useEffect(()=>{ fetchTasks() },[]);

  async function fetchTasks(){
    const res = await fetch("/api/tasks");
    const data = await res.json();
    setTasks(data);
  }

  async function addTask(e){
    e.preventDefault();
    if(!text.trim()) return;
    const res = await fetch("/api/tasks",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({title:text})
    });
    setText("");
    await fetchTasks();
  }

  async function toggleTask(id){
    await fetch("/api/tasks",{
      method:"PUT",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({id})
    });
    await fetchTasks();
  }

  async function deleteTask(id){
    await fetch("/api/tasks?id="+id,{ method:"DELETE" });
    await fetchTasks();
  }

  return (
    <main style={{padding:24,fontFamily:"Inter, system-ui, sans-serif",maxWidth:720,margin:"0 auto"}}>
      <h1 style={{fontSize:28,marginBottom:12}}>Gerenciador de Tarefas</h1>
      <form onSubmit={addTask} style={{display:"flex",gap:8,marginBottom:16}}>
        <input value={text} onChange={e=>setText(e.target.value)} placeholder="Nova tarefa" style={{flex:1,padding:8,borderRadius:6,border:"1px solid #ccc"}} />
        <button type="submit" style={{padding:"8px 12px",borderRadius:6,border:"none",cursor:"pointer"}}>Adicionar</button>
      </form>
      <ul style={{listStyle:"none",padding:0}}>
        {tasks.map(t=>(
          <li key={t.id} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:10,borderBottom:"1px solid #eee"}}>
            <div style={{display:"flex",alignItems:"center",gap:12}}>
              <input type="checkbox" checked={t.done} onChange={()=>toggleTask(t.id)} />
              <span style={{textDecoration:t.done?"line-through":"none"}}>{t.title}</span>
            </div>
            <div>
              <button onClick={()=>deleteTask(t.id)} style={{padding:"6px 8px",borderRadius:6,border:"none",cursor:"pointer"}}>Remover</button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
