'use client'

import { BookOpen, Video, FileText, Award, Clock, TrendingUp } from 'lucide-react'
import Card from './ui/Card'
import ProgressBar from './ui/ProgressBar'
import Button from './ui/Button'

export default function Education() {
  const courses = [
    {
      title: 'تطوير تطبيقات الويب',
      instructor: 'أحمد محمد',
      progress: 65,
      lessons: 24,
      completedLessons: 16,
      image: '🌐',
      category: 'برمجة'
    },
    {
      title: 'التسويق الرقمي',
      instructor: 'سارة علي',
      progress: 40,
      lessons: 18,
      completedLessons: 7,
      image: '📱',
      category: 'تسويق'
    },
    {
      title: 'التصميم الجرافيكي',
      instructor: 'خالد حسن',
      progress: 85,
      lessons: 20,
      completedLessons: 17,
      image: '🎨',
      category: 'تصميم'
    },
  ]

  const learningPaths = [
    { name: 'مطور واجهات أمامية', courses: 8, duration: '6 أشهر', level: 'متوسط' },
    { name: 'مصمم UI/UX', courses: 6, duration: '4 أشهر', level: 'مبتدئ' },
    { name: 'محلل بيانات', courses: 10, duration: '8 أشهر', level: 'متقدم' },
  ]

  const achievements = [
    { icon: Award, title: 'إتمام 5 دورات', color: 'text-yellow-500' },
    { icon: TrendingUp, title: 'متعلم نشط', color: 'text-green-500' },
    { icon: Clock, title: '100 ساعة تعلم', color: 'text-blue-500' },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">التعليم والتطوير 📚</h1>
        <p className="text-gray-600 dark:text-gray-400">استمر في التعلم وتطوير مهاراتك</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {achievements.map((achievement, index) => {
          const Icon = achievement.icon
          return (
            <Card key={index} hover>
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-lg ${achievement.color} bg-opacity-10`}>
                  <Icon size={24} className={achievement.color} />
                </div>
                <div>
                  <h3 className="font-bold">{achievement.title}</h3>
                  <p className="text-sm text-gray-500">إنجاز جديد</p>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      <Card className="mb-8">
        <h2 className="text-xl font-bold mb-6">دوراتك الحالية</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-40 bg-gradient-to-br from-primary-400 to-secondary-400 flex items-center justify-center text-6xl">
                {course.image}
              </div>
              <div className="p-4">
                <span className="inline-block px-2 py-1 rounded text-xs font-medium bg-primary-100 text-primary-700 dark:bg-primary-900/30 mb-2">
                  {course.category}
                </span>
                <h3 className="font-bold mb-2">{course.title}</h3>
                <p className="text-sm text-gray-500 mb-4">المدرب: {course.instructor}</p>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-3">
                  <Video size={16} />
                  <span>{course.completedLessons} / {course.lessons} درس</span>
                </div>
                <ProgressBar progress={course.progress} color="blue-500" />
                <Button className="w-full mt-4" variant="primary" size="sm">
                  متابعة التعلم
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-xl font-bold mb-6">المسارات التعليمية المقترحة</h2>
          <div className="space-y-4">
            {learningPaths.map((path, index) => (
              <div key={index} className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-primary-500 transition-colors">
                <h3 className="font-bold mb-2">{path.name}</h3>
                <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                  <span className="flex items-center gap-1">
                    <BookOpen size={14} />
                    {path.courses} دورات
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    {path.duration}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                    path.level === 'مبتدئ' ? 'bg-green-100 text-green-700 dark:bg-green-900/30' :
                    path.level === 'متوسط' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30' :
                    'bg-red-100 text-red-700 dark:bg-red-900/30'
                  }`}>
                    {path.level}
                  </span>
                </div>
                <Button variant="outline" size="sm">
                  استكشف المسار
                </Button>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-bold mb-6">إحصائيات التعلم</h2>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm">ساعات التعلم هذا الأسبوع</span>
                <span className="text-sm font-bold">12.5 ساعة</span>
              </div>
              <ProgressBar progress={78} color="purple-500" />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm">الدروس المكتملة</span>
                <span className="text-sm font-bold">48 / 72</span>
              </div>
              <ProgressBar progress={67} color="green-500" />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm">الاختبارات المجتازة</span>
                <span className="text-sm font-bold">15 / 18</span>
              </div>
              <ProgressBar progress={83} color="blue-500" />
            </div>
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <h3 className="font-bold mb-3">النشاط الأسبوعي</h3>
              <div className="flex justify-between items-end h-32 gap-2">
                {[65, 80, 45, 90, 70, 85, 95].map((height, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center gap-2">
                    <div
                      className="w-full bg-gradient-to-t from-primary-500 to-secondary-500 rounded-t transition-all hover:opacity-80"
                      style={{ height: `${height}%` }}
                    />
                    <span className="text-xs text-gray-500">
                      {['س', 'ج', 'خ', 'ر', 'ث', 'ن', 'ح'][index]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
