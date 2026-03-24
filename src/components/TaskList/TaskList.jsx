import React from "react";

const TaskList = () => {
  return (
    <div
      id="task-list"
      className="h-[55%] overflow-x-auto flex items-center flex-nowrap justify-start gap-5 w-full mt-10 py-5"
    >
      <div className="flex-shrink-0 h-full w-[300px] bg-red-400 rounded-xl p-5">
        <div className="flex justify-between items-center">
          <h3 className="bg-red-600 text-sm px-3 py-1 rounded">High</h3>
          <h4 className="text-sm">20 Feb 2024</h4>
        </div>

        <h2 className="text-xl mt-5 font-semibold">Apply for job!</h2>

        <p className="text-sm mt-2">
          Apply for job with whatever you learn till now
        </p>
      </div>
    </div>
  );
};

export default TaskList;
