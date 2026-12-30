"use server";

import { CreateTask, GetTask } from "@/actions";
import { ClientPage } from "@/components/ClientPage";
import { TaskType } from "@/types";

export default async function Home() {
  const tasks = await GetTask()
  return (
    <div>
      <ClientPage tasks={tasks}/>
    </div>
  )
}