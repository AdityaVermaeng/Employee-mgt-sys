import React from 'react'

const Header = () => {
	return (
		<div className='flex items-end justify-between'>
			<h1 className='text-2xl font-mediumbold'>Hello <br/><span className='text-3xl font-semibold'>Aditya👋</span> </h1>
			<button className='bg-red-600 text-white px-5 py-2 rounded-small text-lg font-medium'>Log Out</button>
		</div>
	)
}

export default Header