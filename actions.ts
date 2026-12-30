"use server"

import { revalidatePath } from "next/cache"
import { TaskType } from "./types"

const url = process.env.API

export const GetTask = async (): Promise<TaskType[]> => {
    const response = await fetch(`${url}tasks`)
    if (!response.ok) throw new Error(`Failed to fetch tasks (${response.status})`)
    const result = await response.json()
    if (!Array.isArray(result?.tasks)) throw new Error("Expected a tasks array")
    return result.tasks
}

export const CreateTask = async (name: string) => {
    const response = await fetch(`${url}tasks`,{
        method: "POST",
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify({name})
    })
    if (!response.ok) throw new Error('failed')
    
    revalidatePath("/")
    return true
}

export const UpdateTask = async (id: string, completed: boolean) => {
    const response = await fetch(`${url}tasks/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify({completed})
    })
    if (!response.ok) throw new Error("couldn't update task")
    revalidatePath("/")
}

export const DeleteTask = async (id: string) => {
    const response = await fetch(`${url}tasks/${id}`, {method: "DELETE"})
    if (!response.ok) throw new Error("couldn't delete task")
    revalidatePath("/")
}
