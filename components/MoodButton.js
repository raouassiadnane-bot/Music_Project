import React from 'react';

export default function MoodButton({ mood, onClick, active }) {
	const label = mood[0].toUpperCase() + mood.slice(1);
	return (
		<button
			onClick={() => onClick(mood)}
			className={`px-4 py-2 rounded-full text-sm font-semibold shadow-sm transition transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 ${active ? 'ring-2 ring-offset-2 ring-black/20' : 'bg-white/80 hover:bg-white'} `}
		>
			{label}
		</button>
	);
}
