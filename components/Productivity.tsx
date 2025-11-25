'use client'

import { CheckSquare, Calendar, Clock, Target, TrendingUp, Zap } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import ProgressBar from './ui/ProgressBar'

export default function Productivity() {
  const tasks = [
    { title: 'مراجعة التقرير الشهري', priority: 'عالية', dueDate: 'اليوم', completed: false, category: 'عمل' },
    { title: 'اجتماع الفريق', priority: 'متوسطة', dueDate: 'غداً', completed: false, category: 'اجتماعات' },
    { title: 'تحديث الموقع', priority: 'عالية', dueDate: 'اليوم', completed: true, category: 'تطوير' },
    { title: 'الرد على البريد الإلكتروني', priority: 'منخفضة', dueDate: 'هذا الأسبوع', completed: false, category: 'عمل' },
  ]

  const pomodoros = [
    { time: '09:00', task: 'البرمجة', completed: true },
    { time: '09:30', task: 'استراحة', completed: true },
    { time: '10:00', task: 'مراجعة كود', completed: true },
    { time: '10:30', task: 'استراحة', completed: false },
  ]

  const weeklyGoals = [
    { goal: 'إنهاء 3 مشاريع', progress: 67 },
    { goal: 'حضور 5 اجتماعات', progress: 80 },
    { goal: 'قراءة 2 كتب', progress: 50 },
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'عالية': return 'bg-red-100 text-red-700 dark:bg-red-900/30'
      case 'متوسطة': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30'
      case 'منخفضة': return 'bg-green-100 text-green-700 dark:bg-green-900/30'
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30'
    }
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">الإنتاجية ⚡</h1>
        <p className="text-gray-600 dark:text-gray-400">نظم وقتك وحقق أهدافك</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card hover>
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900/30">
              <CheckSquare className="text-blue-600" size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">المهام المنجزة</p>
              <p className="text-2xl font-bold">12/18</p>
            </div>
          </div>
        </Card>

        <Card hover>
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-purple-100 dark:bg-purple-900/30">
              <Clock className="text-purple-600" size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">ساعات العمل</p>
              <p className="text-2xl font-bold">6.5</p>
            </div>
          </div>
        </Card>

        <Card hover>
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900/30">
              <Target className="text-green-600" size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">الأهداف</p>
              <p className="text-2xl font-bold">8/10</p>
            </div>
          </div>
        </Card>

        <Card hover>
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-orange-100 dark:bg-orange-900/30">
              <TrendingUp className="text-orange-600" size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">الإنتاجية</p>
              <p className="text-2xl font-bold">94%</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">قائمة المهام</h2>
            <Button variant="primary" size="sm">إضافة مهمة</Button>
          </div>
          <div className="space-y-3">
            {tasks.map((task, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-primary-500 transition-colors ${
                  task.completed ? 'opacity-60' : ''
                }`}
              >
                <div className="flex items-start gap-4">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    readOnly
                    className="mt-1 w-5 h-5 rounded border-gray-300"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className={`font-medium ${task.completed ? 'line-through text-gray-400' : ''}`}>
                        {task.title}
                      </h3>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${getPriorityColor(task.priority)}`}>
                        {task.priority}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Calendar size={14} />
                        {task.dueDate}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-700 text-xs">
                        {task.category}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Zap className="text-yellow-500" />
            تقنية بومودورو
          </h2>
          <div className="space-y-3 mb-6">
            {pomodoros.map((pomo, index) => (
              <div
                key={index}
                className={`p-3 rounded-lg ${
                  pomo.completed
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                    : 'bg-gray-100 dark:bg-gray-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{pomo.time}</span>
                  <span className="text-sm">{pomo.task}</span>
                </div>
              </div>
            ))}
          </div>
          <Button className="w-full" variant="primary">
            ابدأ جلسة بومودورو
          </Button>
        </Card>
      </div>

      <Card>
        <h2 className="text-xl font-bold mb-6">الأهداف الأسبوعية</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {weeklyGoals.map((item, index) => (
            <div key={index}>
              <div className="flex justify-between mb-2">
                <span className="font-medium">{item.goal}</span>
                <span className="text-sm text-gray-500">{item.progress}%</span>
              </div>
              <ProgressBar progress={item.progress} color="purple-500" />
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
