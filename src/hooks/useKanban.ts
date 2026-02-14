import { useState, useCallback } from 'react'
import { Task } from '../components/types/activity'
import { TeamMember } from '../components/types/team'

export const useKanban = (initialTasks: Task[]) => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)

  const updateTaskStatus = useCallback(
    (taskId: string, newStatus: Task['status']) => {
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === taskId ? { ...task, status: newStatus } : task
        )
      )
    },
    []
  )

  const addTask = useCallback((task: Task) => {
    setTasks((prevTasks) => [...prevTasks, task])
  }, [])

  const updateTask = useCallback((updatedTask: Task) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => (task.id === updatedTask.id ? updatedTask : task))
    )
  }, [])

  const deleteTask = useCallback((taskId: string) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId))
  }, [])

  return {
    tasks,
    updateTaskStatus,
    addTask,
    updateTask,
    deleteTask,
  }
}
