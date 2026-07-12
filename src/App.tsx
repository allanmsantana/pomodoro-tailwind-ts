import { Button } from "@/components/ui/button"
import TimerBlock from "@/components/TimerBlock"
import { useEffect, useState } from "react"

function getResetTime(state: number): number {
  switch (state) {
    case 0: return 25 * 60 * 1000;  // 25 Minutes
    case 1: return 5 * 60 * 1000;   // 5 Minutes
    case 2: return 15 * 60 * 1000;  // 15 Minutes
    default: return 25 * 60 * 1000;
  }
}

function playAlarm() {
  const audio = new Audio("/alarm.mp3");

  audio.volume = 0.5;

  audio.play().catch(e => {
    console.error("Error when playing the alarm beep: ", e);
  });
}

export default function App() {
  const [pomodoroState, setPomodoroState] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [timeLeft, setTimeLeft] = useState(getResetTime(pomodoroState));
  const [finishedDateTime, setFinishedDateTime] = useState(Date.now() + timeLeft);
  const [isRunning, setIsRunning] = useState(false);
  const [pomodoroOccurence, setPomodoroOccurence] = useState(0);

  const handleStart = () => {
    setFinishedDateTime(Date.now() + timeLeft);
    setIsRunning(true);

    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }

  const handlePause = () => {
    setTimeLeft(finishedDateTime - Date.now());
    setIsRunning(false);
  }

  const handleRestart = () => {
    setIsRunning(false);
    setTimeLeft(getResetTime(pomodoroState));
    setFinishedDateTime(Date.now() + getResetTime(pomodoroState));
  }

  useEffect(() => {
    setIsRunning(false);
    setTimeLeft(getResetTime(pomodoroState));
    setFinishedDateTime(Date.now() + getResetTime(pomodoroState));
  }, [pomodoroState]);

  useEffect(() => {
    const counter = setInterval(() => {
      if (!isRunning) return;

      let timeElapsed = finishedDateTime - Date.now();

      setTimeLeft((timeElapsed > 0) ? timeElapsed : 0);

      if (timeElapsed <= 0) {
        if (pomodoroState !== 0) {
          setPomodoroState(0);
          setPomodoroOccurence(oldValue => oldValue + 1);
        }
        else {
          if (pomodoroOccurence % 4 === 3)
            setPomodoroState(2);
          else
            setPomodoroState(1);
        }

        setIsRunning(false);

        playAlarm();
        if (Notification.permission === "granted") {
          new Notification("🍅 Pomodoro finished!");
        }
      }
    }, 100);

    return () => clearInterval(counter);
  }, [isRunning]);

  useEffect(() => {
    setSeconds(Math.floor(timeLeft / 1000) % 60);
    setMinutes(Math.floor(timeLeft / 1000 / 60) % 60);
    setHours(Math.floor(timeLeft / 1000 / 60 / 60));
  }, [timeLeft])

  return (
    <>
      <div className="flex flex-col items-center justify-between w-screen h-dvh p-4 md:p-8 bg-gray-300">
        <header>
        </header>
        <div className="flex flex-col w-full max-w-2xl p-8 shadow-xl/30 bg-gray-100 rounded-4xl">
          <h1 className="text-center w-full mt-8 text-3xl font-bold">Pomodoro Timer</h1>
          <div className="flex flex-wrap w-full gap-1 m-auto mt-4">
            <Button className="w-36 flex-1 text-1xl p-4 h-12" onClick={() => setPomodoroState(0)}>Focus Timer</Button>
            <Button className="w-36 flex-1 text-1xl p-4 h-12" onClick={() => setPomodoroState(1)}>Small Break</Button>
            <Button className="w-36 flex-1 text-1xl p-4 h-12" onClick={() => setPomodoroState(2)}>Long Break</Button>
          </div>
          <ul className="w-full flex gap-4 justify-center items-center my-8">
            <TimerBlock desc="Hours" value={hours} />
            <TimerBlock desc="Minutes" value={minutes} />
            <TimerBlock desc="Seconds" value={seconds} isBreak={pomodoroState !== 0} />
          </ul>
          <div className="flex flex-wrap w-full gap-1 m-auto mt-4">
            <Button disabled={isRunning} className="w-36 flex-1 text-1xl p-4 h-12" onClick={handleStart}>Start</Button>
            <Button disabled={!isRunning} className="w-36 flex-1 text-1xl p-4 h-12" onClick={handlePause}>Pause</Button>
            <Button className="w-36 flex-1 text-1xl p-4 h-12" onClick={handleRestart}>Restart</Button>
          </div>
        </div>
        <footer>
          <p className="text-center">© {(new Date()).getFullYear()} Allan Santana. All rights reserved.</p>
        </footer>
      </div>
    </>
  )
}
