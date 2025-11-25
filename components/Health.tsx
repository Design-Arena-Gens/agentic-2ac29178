'use client'

import { Heart, Activity, Moon, Utensils, Dumbbell, Trophy } from 'lucide-react'
import Card from './ui/Card'
import ProgressBar from './ui/ProgressBar'
import Button from './ui/Button'

export default function Health() {
  const vitalSigns = [
    { icon: Heart, label: 'معدل القلب', value: '72', unit: 'bpm', status: 'طبيعي', color: 'text-red-500' },
    { icon: Activity, label: 'ضغط الدم', value: '120/80', unit: 'mmHg', status: 'جيد', color: 'text-blue-500' },
    { icon: Moon, label: 'النوم', value: '7.5', unit: 'ساعات', status: 'ممتاز', color: 'text-purple-500' },
  ]

  const workoutPlan = [
    { name: 'تمارين الإحماء', duration: '10 دقائق', completed: true },
    { name: 'تمارين الكارديو', duration: '20 دقيقة', completed: true },
    { name: 'تمارين القوة', duration: '30 دقيقة', completed: false },
    { name: 'تمارين التبريد', duration: '10 دقائق', completed: false },
  ]

  const challenges = [
    { title: 'تحدي 10,000 خطوة', progress: 85, participants: 245 },
    { title: 'تحدي الماء اليومي', progress: 75, participants: 189 },
    { title: 'تحدي النوم المبكر', progress: 60, participants: 321 },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">الصحة واللياقة البدنية 💪</h1>
        <p className="text-gray-600 dark:text-gray-400">تتبع صحتك ولياقتك البدنية</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {vitalSigns.map((vital, index) => {
          const Icon = vital.icon
          return (
            <Card key={index} hover>
              <div className={`p-3 rounded-lg ${vital.color} bg-opacity-10 inline-block mb-4`}>
                <Icon size={24} className={vital.color} />
              </div>
              <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-2">{vital.label}</h3>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-3xl font-bold">{vital.value}</span>
                <span className="text-sm text-gray-500">{vital.unit}</span>
              </div>
              <span className="inline-block px-3 py-1 rounded-full bg-green-100 text-green-700 dark:bg-green-900/30 text-xs font-medium">
                {vital.status}
              </span>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Dumbbell className="text-orange-500" />
              خطة التمارين اليومية
            </h2>
          </div>
          <div className="space-y-4">
            {workoutPlan.map((workout, index) => (
              <div key={index} className="flex items-center gap-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-700/50">
                <input
                  type="checkbox"
                  checked={workout.completed}
                  readOnly
                  className="w-5 h-5 rounded border-gray-300"
                />
                <div className="flex-1">
                  <h3 className={`font-medium ${workout.completed ? 'line-through text-gray-400' : ''}`}>
                    {workout.name}
                  </h3>
                  <p className="text-sm text-gray-500">{workout.duration}</p>
                </div>
              </div>
            ))}
          </div>
          <Button className="w-full mt-4" variant="primary">
            ابدأ التمرين
          </Button>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Utensils className="text-green-500" />
              التغذية اليومية
            </h2>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm">السعرات الحرارية</span>
                <span className="text-sm font-medium">1,847 / 2,000</span>
              </div>
              <ProgressBar progress={92} color="orange-500" />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm">البروتين</span>
                <span className="text-sm font-medium">68g / 80g</span>
              </div>
              <ProgressBar progress={85} color="red-500" />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm">الكربوهيدرات</span>
                <span className="text-sm font-medium">210g / 250g</span>
              </div>
              <ProgressBar progress={84} color="yellow-500" />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm">الدهون</span>
                <span className="text-sm font-medium">45g / 65g</span>
              </div>
              <ProgressBar progress={69} color="blue-500" />
            </div>
          </div>
          <Button className="w-full mt-4" variant="secondary">
            إضافة وجبة
          </Button>
        </Card>
      </div>

      <Card>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Trophy className="text-yellow-500" />
            التحديات المجتمعية
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {challenges.map((challenge, index) => (
            <div key={index} className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-primary-500 transition-colors">
              <h3 className="font-medium mb-2">{challenge.title}</h3>
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                <Users className="w-4 h-4" />
                <span>{challenge.participants} مشارك</span>
              </div>
              <ProgressBar progress={challenge.progress} color="purple-500" />
              <Button className="w-full mt-3" variant="outline" size="sm">
                انضم للتحدي
              </Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

function Users({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  )
}
