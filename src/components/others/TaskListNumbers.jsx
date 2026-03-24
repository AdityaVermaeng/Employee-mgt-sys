import React from 'react'

const TaskListNumbers = () => {
	return (
		<div className='flex m-10 justify-between gap-5 screen'>
			<div className='p-10   rounded-xl bg-red-400 w-[45%] py-6 px-9'>
				<h2 className='text-3xl font-semibolf'>0</h2>
				<h3 className='text-xl font-medium'>New Task</h3>
			</div>
			<div className='p-10   rounded-xl bg-blue-400 w-[45%] py-6 px-9'>
				<h2 className='text-3xl font-semibolf'>0</h2>
				<h3 className='text-xl font-medium'>New Task</h3>
			</div>
			<div className='p-10   rounded-xl bg-emerald-400 w-[45%] py-6 px-9'>
				<h2 className='text-3xl font-semibolf'>0</h2>
				<h3 className='text-xl font-medium'>New Task</h3>
			</div>
			<div className='p-10   rounded-xl bg-yellow-400 w-[45%] py-6 px-9'>
				<h2 className='text-3xl font-semibolf'>0</h2>
				<h3 className='text-xl font-medium'>New Task</h3>
			</div>
		</div>
	)
}

export default TaskListNumbers