import React from 'react';

export default function MoodDisplay({ moodData }) {
	if (!moodData) {
		return (
			<div className="text-center text-zinc-600">
				Pick a mood to see a recommendation.
			</div>
		);
	}

	return (
		<div className={`${moodData.color} p-6 rounded-2xl shadow-lg transition-colors duration-500 w-full max-w-xl`}>
			<p className="text-lg font-semibold mb-2">{moodData.message}</p>
			<p className="text-sm opacity-90">Recommended song: <span className="font-medium">{moodData.song}</span></p>
		</div>
	);
}
