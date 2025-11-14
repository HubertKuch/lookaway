import { useState, useEffect } from 'react';
import kona from "kona-js";

const App = () => {
	const INITIAL_COUNT_SECONDS = 20;
	const [currentSec, setCurrentSec] = useState(INITIAL_COUNT_SECONDS);
	const [isDone, setIsDone] = useState(false);

	useEffect(() => {
		if (isDone) {
			kona.call("shutdown", "exit", {}).then();
		}
	}, [isDone]);

	useEffect(() => {
		if (currentSec <= 0 && isDone) {
			return;
		}

		const intervalId = setInterval(() => {
			setCurrentSec(prevSec => {
				if (prevSec > 1) {
					return prevSec - 1;
				} else {
					clearInterval(intervalId);
					setIsDone(true);
					return 0;
				}
			});
		}, 1000);

		return () => clearInterval(intervalId);
	}, []);

	const minutes = Math.floor(currentSec / 60);
	const seconds = currentSec % 60;
	const timeDisplay = `${minutes > 0 ? `${minutes}m` : ''}${seconds}s`;

	// --- UI Messages ---
	const messageTitle = isDone ? 'Time to Look Back' : 'Eye Rest Reminder';
	const messageText = isDone
		? "You've completed your break. Feel free to resume work."
		: "Focus on something 20 meters away for a quick break.";
	const countdownText = isDone ? '0s' : timeDisplay;

	// --- UI Colors and Styles ---
	const countdownStyle = isDone
		? "text-4xl sm:text-7xl font-extrabold text-green-400"
		: "text-4xl sm:text-7xl font-extrabold text-white";

	const buttonStyle = isDone
		? "bg-green-500 hover:bg-green-600"
		: "bg-gray-700 hover:bg-gray-600";

	// --- Handler to reset the timer ---
	const handleReset = () => {
		setCurrentSec(INITIAL_COUNT_SECONDS);
		setIsDone(false);
	};


	return (
		<div className="flex items-center justify-center min-h-screen min-w-screen p-4 bg-gray-900">
			<div
				className="
          w-full max-w-lg p-8 sm:p-12
          bg-gray-800 backdrop-filter backdrop-blur-lg bg-opacity-70
          rounded-2xl shadow-2xl transition-all duration-300
          border border-gray-700/50 flex flex-col items-center text-center
        "
				style={{ fontFamily: 'Inter, sans-serif' }}
			>
				<div className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-2">
					{messageTitle}
				</div>

				<p className="text-xl sm:text-2xl font-light text-gray-300 mb-8">
					{messageText}
				</p>

				{/* Countdown Timer Display */}
				<div className={`p-4 rounded-xl mb-12 ${countdownStyle}`}>
					{countdownText}
				</div>

				{/* Action Button */}
				<button
					onClick={handleReset}
					className={`
            w-full py-3 text-lg font-bold text-white rounded-xl 
            shadow-lg transform transition-all duration-150 ease-in-out
            ${buttonStyle}
            ${isDone ? 'scale-105 shadow-green-500/30' : 'shadow-gray-900/50'}
          `}
				>
					{isDone ? 'Start Another Break' : 'Keep Looking Away'}
				</button>

				{/* Status indicator / Hint */}
				{currentSec > 0 && (
					<p className="mt-4 text-xs text-gray-500">
						{isDone ? '' : `Timer running...`}
					</p>
				)}
			</div>
		</div>
	);
};

export default App;