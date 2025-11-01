let tasks = [
  { id: 1, title: "Exemplo de tarefa", done: false }
];

export default function handler(req, res){
  if(req.method === "GET"){
    res.status(200).json(tasks);
    return;
  }
  if(req.method === "POST"){
    const { title } = req.body;
    const id = tasks.length ? Math.max(...tasks.map(t=>t.id)) + 1 : 1;
    const item = { id, title: String(title), done: false };
    tasks.push(item);
    res.status(201).json(item);
    return;
  }
  if(req.method === "PUT"){
    const { id } = req.body;
    const idx = tasks.findIndex(t=>t.id === id);
    if(idx !== -1){
      tasks[idx].done = !tasks[idx].done;
      res.status(200).json(tasks[idx]);
      return;
    }
    res.status(404).json({ error: "not found" });
    return;
  }
  if(req.method === "DELETE"){
    const id = parseInt(req.query.id || "")
    const before = tasks.length;
    tasks = tasks.filter(t=>t.id !== id);
    if(tasks.length < before){
      res.status(200).json({ success: true });
      return;
    }
    res.status(404).json({ error: "not found" });
    return;
  }
  res.status(405).end();
}
