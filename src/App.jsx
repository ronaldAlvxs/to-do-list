import Tasks from "./components/Tasks"
import { useEffect, useState } from "react"
import AddTask from "./components/AddTask"
import { v4 } from "uuid"
import Title from "./components/Title"

function App() {
  const [tasks, setTasks] = useState(JSON.parse(localStorage.getItem("tasks")) || [])

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

  // Use effect com o segundo parâmetro sendo
  // uma lista vazia = a função só é executada 1x. QUANDO O USUÁRIO ACABOU
  // DE ACESSAR A APLICAÇÃO
  useEffect(() => {
    const fetchTasks = async () => {
      const response = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=10")
      const data = await response.json()
      
      setTasks(data);
    }
    // Se quiser, voce pode chamar uma api
    // para pegar as tarefas
    //fetchTasks();

  }, [])

  function onTaskClick(taskId) {
    const newTasks = tasks.map(task => {
      // preciso atualizar essa tarefa
      if (task.id === taskId) {
        return {...task, isCompleted: !task.isCompleted};
      }

      // não precisa atualizar essa tarefa
      return task;
    })

    setTasks(newTasks)
  }

  function onDeleteTaskClick(taskId) {
    const newTasks = tasks.filter((task) => task.id !== taskId)

    setTasks(newTasks)
  }

  function onAddTaskSubmit(title, description) {
    const newTask = {
      id: v4(),
      title: title,
      description: description,
      isCompleted: false,
    };

    setTasks([...tasks, newTask])
  }

  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[500px] space-y-4">
        <Title>Gerenciador de Tarefas</Title>
        <AddTask onAddTaskSubmit={onAddTaskSubmit}/>
        <Tasks tasks={tasks} onTaskClick={onTaskClick} onDeleteTaskClick={onDeleteTaskClick}/>
      </div>
    </div>
  );
}

export default App