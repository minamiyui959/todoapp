"use client"

import { useState, useEffect } from "react";
import TaskForm from "./task-form"
import TaskList from "./task-list"
import type { Task } from "@/types/task"
import { v4 as uuidv4 } from "uuid"
export default function TodoApp() {
 
  const [tasks, setTasks] = useState<Task[]>([]);
  const [updateTrigger, setUpdateTrigger] = useState(false);

   useEffect(() => {
      fetch("/api/tasks")
      .then((response) => {
      if (!response.ok) {
        throw new Error(`取得に失敗しました: ${response.status}`);
      }
      return response.json();
    })
       .then((data) => setTasks(data.tasks))
       .catch((error) => console.error("エラーが発生しました", error));
    }, [updateTrigger]);

const addTask = async (name: string) => {
  if (!name.trim()) {
    console.error("タスク名は必須です");
    return;
  }

  const id = uuidv4();
  const completed = false;

  try {
    const response = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, name, completed }),
    });

    if(!response.ok) {
      throw new Error("タスクの追加に失敗しました");
    }

   setUpdateTrigger(!updateTrigger);
  } catch (error) {
    console.error("エラーが発生しました", error);
 }
};

  const deleteTask = async (id: string) => {
    try {

  const response = await fetch("/api/tasks", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id }),
  });

  if (!response.ok) {
    throw new Error("タスクの削除に失敗しました");
  }

  const data = await response.json();
  setUpdateTrigger(!updateTrigger);
}catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error("エラーが発生しました", message);
}
};



 const editTask = async (id: string, name: string) => {
  const completed = false;

  try{
  const response = await fetch("/api/tasks", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, name, completed }),
  });

  if (!response.ok) {
    throw new Error("タスクの更新に失敗しました");
  }
  setUpdateTrigger(!updateTrigger);
}  catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error("エラーが発生しました", message);
}
};


  return (
    <div className="flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-8">Todoアプリ</h1>
      <TaskForm onAddTask={addTask} />
      <TaskList tasks={tasks} onDeleteTask={deleteTask} onEditTask={editTask} />
    </div>
  )
}
