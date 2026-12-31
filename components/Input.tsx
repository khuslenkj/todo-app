'use client'
import { CreateTask } from "@/actions";
import { ChangeEvent, useState, SubmitEvent } from "react";

export const Input = () => {
  const [taskTitle, setTaskTitle] = useState("");
  const handleCheck = (event: ChangeEvent<HTMLInputElement>) => {
    setTaskTitle(event.target.value);
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    CreateTask(taskTitle)
    setTaskTitle("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full flex-col min-[480px]:flex-row bg-[#F4F8F5] p-2 flex items-center gap-2 rounded-2xl border border-[#DCE9E2]"
    >
      <input
        type="text"
        placeholder="What needs to get done?"
        value={taskTitle}
        onChange={handleCheck}
        className="focus:bg-white w-full min-w-0 min-[480px]:flex-1 h-12 px-2 sm:h-14 sm:px-4 text-[#75867E] text-base font-normal outline-none"
      />
      <button
        disabled={!taskTitle.trim()}
        type="submit"
        className="disabled:cursor-not-allowed disabled:bg-[#D8E5DD] disabled:text-[#63796C] w-full min-[480px]:w-32 shrink-0 h-12 flex justify-center items-center bg-[#236B53] text-sm text-white font-semibold rounded-xl"
      >
        + Add task
      </button>
    </form>
  );
};
