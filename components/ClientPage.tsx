"use client";
import { Input } from "@/components/Input";
import { EmptyState } from "@/components/EmptyState";
import { useState, MouseEvent } from "react";
import { TaskType } from "@/types";
import { TaskList } from "@/components/TaskList";
import { ListTodo } from "lucide-react";
import { DeleteTask, UpdateTask } from "@/actions";

const stateCategory = ["All", "Active", "Completed"];

type Props = {
  tasks: TaskType[];
};

export const ClientPage = ({ tasks }: Props) => {
  const hasTasks = tasks.length > 0 ? true : false;

  const [btton, setBtton] = useState("All");

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    setBtton(event.currentTarget.id);
  };

  const toggleTask = async (id: string) => {
    const completed = !tasks.find((task) => task.id === id)?.completed
    await UpdateTask(id, completed);
  };

  const deleteTask = (id: string) => {
    DeleteTask(id);
  };

  const filtered = tasks.filter((task) =>
    btton === "All" || (btton === "Active" ? !task.completed : task.completed),
  );

  const hidePage = filtered.length > 0 ? "hidden" : "flex";

  return (
    <div className="min-h-dvh px-3 py-6 gap-4 sm:p-8 sm:gap-8 flex flex-col justify-center items-center ">
      <div className="text-center text-2xl sm:text-3xl text-[#213D35] font-semibold">
        Little List / Todo app
      </div>
      <div className="text-center text-sm sm:text-base text-[#65766C] font-normal ">
        Desktop · Mobile · Task rows · Input and checkbox states
      </div>
      <div className="w-full max-w-2xl bg-white rounded-3xl p-4 sm:p-8">
        <div className="flex mb-5 sm:mb-8 items-center gap-3 ">
          <div className="size-11 bg-[#E5F2ED] rounded-2xl flex justify-center items-center">
            <ListTodo color="#23735A" />
          </div>
          <div className="text-xl sm:text-2xl text-[#213D35] font-semibold  ">My tasks.</div>
        </div>
        <Input />
        <div className="pt-2 pb-3 text-right sm:pt-3 sm:pb-6">
          <div className="text-xs text-[#7A8881] font-normal ">
            Enter to add a task
          </div>
        </div>
        <div className="min-h-12 flex flex-wrap gap-2 justify-between items-center rounded-md ">
          <div className="flex flex-wrap gap-x-4 sm:gap-x-7">
            {stateCategory.map((bttn) => (
              <button
                onClick={handleClick}
                key={bttn}
                id={bttn}
                className={`text-sm text-[#236B53] min-h-12 font-semibold cursor-pointer border-b-2 ${btton === bttn ? 'border-[#236B53]' : 'border-transparent' }`}
              >
                {bttn}
              </button>
            ))}
          </div>
          <div className="bg-[#F0F4F1] h-5.5 p-1 flex justify-center items-center ">
            {filtered.length}
          </div>
        </div>
        <div className="w-full h-px bg-[#E9EEEB] mb-2 "></div>
        <EmptyState hasTasks={hasTasks} hidePage={hidePage} />
        <TaskList
          tasks={filtered}
          onDelete={deleteTask}
          onUpdate={toggleTask}
        />
      </div>
    </div>
  );
};
