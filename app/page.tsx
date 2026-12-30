"use server";

import { GetTask } from "@/actions";
import { ClientPage } from "@/components/ClientPage";

export default async function Home() {
  const tasks = await GetTask()
  return (
    <div>
      <ClientPage tasks={tasks}/>
    </div>
  )
}