'use client'

import { Heart, BookOpen, Target, TrendingUp, Award, Activity } from 'lucide-react'
import Card from './ui/Card'
import ProgressBar from './ui/ProgressBar'

export default function Dashboard() {
  const stats = [
    { icon: Heart, label: 'نشاط اليوم', value: '8,543', unit: 'خطوة', color: 'text-red-500', progress: 85 },
    { icon: BookOpen, label: 'وقت التعلم', value: '2.5', unit: 'ساعة', color: 'text-blue-500', progress: 62 },
    { icon: Target, label: 'المهام المنجزة', value: '12/18', unit: 'مهمة', color: 'text-green-500', progress: 67 },
    { icon: TrendingUp, label: 'التقدم الأسبوعي', value: '94', unit: '%', color: 'text-purple-500', progress: 94 },
  ]

  const recentActivities = [
    { title: 'تمرين الصباح', time: 'منذ ساعة', icon: Activity, color: 'bg-red-100 text-red-600 dark:bg-red-900/30' },
    { title: 'دورة برمجة', time: 'منذ ساعتين', icon: BookOpen, color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30' },
    { title: 'إنجاز مهمة', time: 'منذ 3 ساعات', icon: Award, color: 'bg-green-100 text-green-600 dark:bg-green-900/30' },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">مرحباً بك في Hamuza 👋</h1>
        <p className="text-gray-600 dark:text-gray-400">نظرة شاملة على تقدمك اليومي</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} hover>
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg ${stat.color} bg-opacity-10`}>
                  <Icon size={24} className={stat.color} />
                </div>
              </div>
              <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-2">{stat.label}</h3>
              <div className="flex items-baseline gap-1 mb-3">
                <span className="text-3xl font-bold">{stat.value}</span>
                <span className="text-sm text-gray-500">{stat.unit}</span>
              </div>
              <ProgressBar progress={stat.progress} color={stat.color.replace('text-', '')} />
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <h2 className="text-xl font-bold mb-4">الأنشطة الأخيرة</h2>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => {
              const Icon = activity.icon
              return (
                <div key={index} className="flex items-center gap-4 p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                  <div className={`p-3 rounded-lg ${activity.color}`}>
                    <Icon size={20} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium">{activity.title}</h3>
                    <p className="text-sm text-gray-500">{activity.time}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-bold mb-4">الأهداف اليومية</h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm">خطوات</span>
                <span className="text-sm font-medium">8,543 / 10,000</span>
              </div>
              <ProgressBar progress={85} color="red-500" />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm">ماء</span>
                <span className="text-sm font-medium">6 / 8 أكواب</span>
              </div>
              <ProgressBar progress={75} color="blue-500" />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm">تعلم</span>
                <span className="text-sm font-medium">2.5 / 4 ساعات</span>
              </div>
              <ProgressBar progress={62} color="purple-500" />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm">مهام</span>
                <span className="text-sm font-medium">12 / 18</span>
              </div>
              <ProgressBar progress={67} color="green-500" />
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
