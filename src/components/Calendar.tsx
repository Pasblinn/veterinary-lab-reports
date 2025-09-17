import { useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon } from './icons'

interface CalendarDay {
  date: Date
  isCurrentMonth: boolean
  isToday: boolean
  isSelected: boolean
  laudoCount: number
  laudos: any[]
}

interface CalendarProps {
  selectedDate?: Date
  onDateSelect?: (date: Date) => void
  laudosByDate?: Record<string, any[]>
}

const DAYS_OF_WEEK = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
const MONTHS = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
]

export function Calendar({ selectedDate, onDateSelect, laudosByDate = {} }: CalendarProps) {
  const [currentDate, setCurrentDate] = useState(() => selectedDate || new Date())

  const today = new Date()
  const currentYear = currentDate.getFullYear()
  const currentMonth = currentDate.getMonth()

  // Obter primeiro e último dia do mês
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1)
  const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0)

  // Obter primeiro dia da semana para o calendário (pode ser do mês anterior)
  const firstDayOfCalendar = new Date(firstDayOfMonth)
  firstDayOfCalendar.setDate(firstDayOfCalendar.getDate() - firstDayOfMonth.getDay())

  // Obter último dia da semana para o calendário (pode ser do próximo mês)
  const lastDayOfCalendar = new Date(lastDayOfMonth)
  const daysToAdd = 6 - lastDayOfMonth.getDay()
  lastDayOfCalendar.setDate(lastDayOfCalendar.getDate() + daysToAdd)

  // Gerar array de dias para o calendário
  const calendarDays: CalendarDay[] = []
  const currentDateIter = new Date(firstDayOfCalendar)

  while (currentDateIter <= lastDayOfCalendar) {
    const dateKey = currentDateIter.toISOString().split('T')[0]
    const laudosForDate = laudosByDate[dateKey] || []

    calendarDays.push({
      date: new Date(currentDateIter),
      isCurrentMonth: currentDateIter.getMonth() === currentMonth,
      isToday: currentDateIter.toDateString() === today.toDateString(),
      isSelected: selectedDate?.toDateString() === currentDateIter.toDateString(),
      laudoCount: laudosForDate.length,
      laudos: laudosForDate
    })

    currentDateIter.setDate(currentDateIter.getDate() + 1)
  }

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev)
      if (direction === 'prev') {
        newDate.setMonth(newDate.getMonth() - 1)
      } else {
        newDate.setMonth(newDate.getMonth() + 1)
      }
      return newDate
    })
  }

  const handleDateClick = (day: CalendarDay) => {
    if (onDateSelect) {
      onDateSelect(day.date)
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
          {MONTHS[currentMonth]} {currentYear}
        </h2>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => navigateMonth('prev')}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400"
            title="Mês anterior"
          >
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
          <button
            onClick={() => setCurrentDate(new Date())}
            className="px-3 py-2 text-sm font-medium text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg"
            title="Hoje"
          >
            Hoje
          </button>
          <button
            onClick={() => navigateMonth('next')}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400"
            title="Próximo mês"
          >
            <ChevronRightIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Days of week header */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {DAYS_OF_WEEK.map(day => (
          <div key={day} className="p-2 text-center text-sm font-medium text-gray-500 dark:text-gray-400">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {calendarDays.map((day, index) => (
          <button
            key={index}
            onClick={() => handleDateClick(day)}
            className={`
              relative p-2 text-sm rounded-lg transition-colors duration-200 min-h-[3rem] flex flex-col items-center justify-center
              ${day.isSelected
                ? `bg-primary-600 dark:bg-primary-500 text-white font-semibold ${day.isToday ? 'ring-2 ring-primary-300 dark:ring-primary-700' : ''}`
                : day.isToday
                ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 font-semibold border-2 border-primary-400 dark:border-primary-600'
                : day.isCurrentMonth
                ? 'text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700'
                : 'text-gray-400 dark:text-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800'
              }
              ${day.laudoCount > 0 && !day.isSelected
                ? 'ring-2 ring-blue-500 dark:ring-blue-400'
                : ''
              }
            `}
          >
            <span>{day.date.getDate()}</span>
            {day.laudoCount > 0 && (
              <div className={`
                absolute bottom-1 right-1 text-xs px-1.5 py-0.5 rounded-full font-medium shadow-sm
                ${day.isSelected
                  ? 'bg-white text-primary-600 dark:bg-gray-100 dark:text-primary-700'
                  : 'bg-blue-500 dark:bg-blue-400 text-white dark:text-blue-900'
                }
              `}>
                {day.laudoCount}
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center space-x-6 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-primary-100 dark:bg-primary-900/30 rounded border-2 border-primary-600 dark:border-primary-400"></div>
          <span className="text-xs text-gray-600 dark:text-gray-400">Hoje</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-blue-500 dark:bg-blue-400 rounded"></div>
          <span className="text-xs text-gray-600 dark:text-gray-400">Com laudos</span>
        </div>
      </div>
    </div>
  )
}