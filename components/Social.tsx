'use client'

import { Users, MessageCircle, Heart, Share2, UserPlus, Bell } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'

export default function Social() {
  const posts = [
    {
      user: 'أحمد محمد',
      avatar: '👨‍💻',
      time: 'منذ ساعة',
      content: 'أنهيت اليوم تحدي الـ 10,000 خطوة! 🎉 شعور رائع بالإنجاز',
      likes: 24,
      comments: 8,
      category: 'صحة'
    },
    {
      user: 'سارة علي',
      avatar: '👩‍🎓',
      time: 'منذ ساعتين',
      content: 'أكملت دورة تطوير الويب! 📚 التعلم المستمر هو المفتاح للنجاح',
      likes: 45,
      comments: 12,
      category: 'تعليم'
    },
    {
      user: 'خالد حسن',
      avatar: '👨‍🎨',
      time: 'منذ 3 ساعات',
      content: 'مشروع جديد في الطريق! متحمس جداً لمشاركته معكم قريباً 🚀',
      likes: 67,
      comments: 15,
      category: 'إنتاجية'
    },
  ]

  const friends = [
    { name: 'محمد أحمد', status: 'نشط', avatar: '👨‍💼', mutualFriends: 12 },
    { name: 'فاطمة علي', status: 'نشط', avatar: '👩‍💼', mutualFriends: 8 },
    { name: 'عمر خالد', status: 'غير متصل', avatar: '👨‍🔬', mutualFriends: 15 },
    { name: 'ليلى حسن', status: 'نشط', avatar: '👩‍⚕️', mutualFriends: 10 },
  ]

  const groups = [
    { name: 'مجموعة اللياقة البدنية', members: 234, newPosts: 5, icon: '💪' },
    { name: 'المطورون العرب', members: 567, newPosts: 12, icon: '💻' },
    { name: 'رواد الأعمال', members: 189, newPosts: 3, icon: '🚀' },
  ]

  const notifications = [
    { text: 'أعجب أحمد بمنشورك', time: 'منذ 5 دقائق', type: 'like' },
    { text: 'علقت سارة على منشورك', time: 'منذ 15 دقيقة', type: 'comment' },
    { text: 'طلب صداقة جديد من خالد', time: 'منذ ساعة', type: 'friend' },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">التواصل الاجتماعي 🤝</h1>
        <p className="text-gray-600 dark:text-gray-400">تواصل مع الأصدقاء والمجتمع</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">آخر المنشورات</h2>
            <Button variant="primary" size="sm">
              منشور جديد
            </Button>
          </div>

          <div className="space-y-6">
            {posts.map((post, index) => (
              <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="text-3xl">{post.avatar}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-bold">{post.user}</h3>
                      <span className="text-sm text-gray-500">{post.time}</span>
                    </div>
                    <span className="inline-block px-2 py-0.5 rounded text-xs font-medium bg-primary-100 text-primary-700 dark:bg-primary-900/30">
                      {post.category}
                    </span>
                  </div>
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-4">{post.content}</p>
                <div className="flex items-center gap-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <button className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-red-500 transition-colors">
                    <Heart size={18} />
                    <span className="text-sm">{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-500 transition-colors">
                    <MessageCircle size={18} />
                    <span className="text-sm">{post.comments}</span>
                  </button>
                  <button className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-green-500 transition-colors">
                    <Share2 size={18} />
                    <span className="text-sm">مشاركة</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-6">
          <Card>
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Bell className="text-orange-500" />
              الإشعارات
            </h2>
            <div className="space-y-3">
              {notifications.map((notification, index) => (
                <div
                  key={index}
                  className="p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <p className="text-sm font-medium mb-1">{notification.text}</p>
                  <span className="text-xs text-gray-500">{notification.time}</span>
                </div>
              ))}
            </div>
            <Button className="w-full mt-4" variant="outline" size="sm">
              عرض الكل
            </Button>
          </Card>

          <Card>
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Users className="text-blue-500" />
              الأصدقاء
            </h2>
            <div className="space-y-3">
              {friends.map((friend, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="text-2xl">{friend.avatar}</div>
                  <div className="flex-1">
                    <h3 className="font-medium text-sm">{friend.name}</h3>
                    <p className="text-xs text-gray-500">
                      {friend.mutualFriends} صديق مشترك
                    </p>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${
                    friend.status === 'نشط' ? 'bg-green-500' : 'bg-gray-400'
                  }`} />
                </div>
              ))}
            </div>
            <Button className="w-full mt-4" variant="secondary" size="sm">
              <UserPlus size={16} className="ml-2" />
              إضافة صديق
            </Button>
          </Card>
        </div>
      </div>

      <Card>
        <h2 className="text-xl font-bold mb-6">المجموعات</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {groups.map((group, index) => (
            <div
              key={index}
              className="p-6 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-primary-500 transition-all hover:shadow-lg"
            >
              <div className="text-4xl mb-4">{group.icon}</div>
              <h3 className="font-bold mb-2">{group.name}</h3>
              <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
                <span className="flex items-center gap-1">
                  <Users size={14} />
                  {group.members}
                </span>
                <span className="flex items-center gap-1">
                  <MessageCircle size={14} />
                  {group.newPosts} جديد
                </span>
              </div>
              <Button className="w-full" variant="primary" size="sm">
                انضم للمجموعة
              </Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
