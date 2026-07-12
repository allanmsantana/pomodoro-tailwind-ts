interface ITimerBlock {
  desc: string,
  value: number,
  isBreak?: boolean
}

export default function TimerBlock({ desc, value, isBreak = false }: ITimerBlock) {
  return (
    <li className={`py-6 flex-1 max-w-36 sm:size-36 flex flex-col items-center justify-center rounded-xl shadow-xl/30 border ${isBreak ? 'last:bg-blue-500' : 'last:bg-red-500'} last:text-white`} >
      <span className="text-3xl sm:text-6xl">{value.toString().padStart(2, "0")}</span>
      <span className="text-xs md:text-sm mt-2">{desc}</span>
    </li >
  )
}
