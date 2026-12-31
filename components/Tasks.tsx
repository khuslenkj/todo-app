"use client";

import { Trash, Check } from "lucide-react";
import { TaskType } from "@/types";



type taskListProps = {
  task: TaskType;
  onDelete: (id: string) => void;
  onUpdate: (id: string) => void;
};

export const Tasks = ({ task, onDelete, onUpdate }: taskListProps) => {
  const handleDelete = () => {
    onDelete(task.id);
  };
  const handleToggle = () => {
    onUpdate(task.id);
  };

  return (
    <div
      className={`w-full min-h-15 flex py-2 gap-1 items-center justify-between rounded-xl ${task.completed ? `bg-[#F8FAF8]` : `bg-transparent`}`}
    >
      <div className="flex min-w-0 items-center gap-1 sm:gap-3">
        <button
          aria-label={task.completed ? "Mark active" : "Mark completed"}
          onClick={handleToggle}
          className="grid size-11 shrink-0 place-items-center cursor-pointer"
        >
          <span
            className={`size-5.5 border rounded-xl flex items-center justify-center ${task.completed ? `bg-[#3A8366] border-[#3A8366]` : `bg-transparent border-[#BDCDC2]`}`}
        >
            {task.completed && <Check size={16} color="white" />}
          </span>
        </button>
        <div
          className={`min-w-0 wrap-anywhere text-sm font-normal ${task.completed ? `text-[#93A096] line-through` : `text-[#30483C]`}`}
        >
          {task.name}
        </div>
      </div>
      <button aria-label="Delete task" onClick={handleDelete} className="cursor-pointer shrink-0 size-11 flex justify-center items-center rounded-sm hover:bg-red-400">
        <Trash size={16} color="#93A198" />
      </button>
    </div>
  );
};
