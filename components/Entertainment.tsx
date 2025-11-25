'use client'

import { Music, Film, BookOpen, Headphones, Play, Star } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'

export default function Entertainment() {
  const playlists = [
    { name: 'موسيقى هادئة', tracks: 24, duration: '1.5 ساعة', icon: '🎵' },
    { name: 'تركيز وإنتاجية', tracks: 32, duration: '2 ساعات', icon: '🎧' },
    { name: 'تمارين رياضية', tracks: 18, duration: '1 ساعة', icon: '💪' },
  ]

  const movies = [
    { title: 'فيلم ملهم', genre: 'دراما', rating: 4.8, duration: '2:15', image: '🎬' },
    { title: 'مغامرات', genre: 'أكشن', rating: 4.5, duration: '1:58', image: '🎥' },
    { title: 'كوميديا', genre: 'كوميدي', rating: 4.3, duration: '1:42', image: '🎭' },
  ]

  const books = [
    { title: 'قوة العادات', author: 'تشارلز دويج', progress: 65, pages: 320, image: '📖' },
    { title: 'التفكير السريع والبطيء', author: 'دانيال كانمان', progress: 40, pages: 480, image: '📚' },
    { title: 'العادات الذرية', author: 'جيمس كلير', progress: 85, pages: 280, image: '📘' },
  ]

  const podcasts = [
    { title: 'بودكاست التطوير الذاتي', episode: 'الحلقة 42', duration: '45 دقيقة' },
    { title: 'تكنولوجيا المستقبل', episode: 'الحلقة 18', duration: '32 دقيقة' },
    { title: 'قصص نجاح', episode: 'الحلقة 67', duration: '28 دقيقة' },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">الترفيه 🎭</h1>
        <p className="text-gray-600 dark:text-gray-400">استمتع بوقتك مع محتوى متنوع</p>
      </div>

      <Card className="mb-8">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Music className="text-purple-500" />
          قوائم التشغيل الموسيقية
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {playlists.map((playlist, index) => (
            <div
              key={index}
              className="p-6 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-primary-500 transition-all hover:shadow-lg"
            >
              <div className="text-4xl mb-4">{playlist.icon}</div>
              <h3 className="font-bold mb-2">{playlist.name}</h3>
              <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
                <span>{playlist.tracks} أغنية</span>
                <span>•</span>
                <span>{playlist.duration}</span>
              </div>
              <Button className="w-full" variant="primary" size="sm">
                <Play size={16} className="ml-2" />
                تشغيل
              </Button>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Film className="text-red-500" />
            أفلام ومسلسلات
          </h2>
          <div className="space-y-4">
            {movies.map((movie, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-primary-500 transition-colors"
              >
                <div className="text-4xl">{movie.image}</div>
                <div className="flex-1">
                  <h3 className="font-bold mb-1">{movie.title}</h3>
                  <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                    <span>{movie.genre}</span>
                    <span>•</span>
                    <span>{movie.duration}</span>
                    <span className="flex items-center gap-1">
                      <Star size={14} className="text-yellow-500 fill-yellow-500" />
                      {movie.rating}
                    </span>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  مشاهدة
                </Button>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Headphones className="text-blue-500" />
            بودكاست
          </h2>
          <div className="space-y-4">
            {podcasts.map((podcast, index) => (
              <div
                key={index}
                className="p-4 rounded-lg bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20"
              >
                <h3 className="font-bold mb-2">{podcast.title}</h3>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    <p>{podcast.episode}</p>
                    <p>{podcast.duration}</p>
                  </div>
                  <Button variant="primary" size="sm">
                    <Play size={16} />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <BookOpen className="text-green-500" />
          الكتب الحالية
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {books.map((book, index) => (
            <div
              key={index}
              className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="h-48 bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center text-6xl">
                {book.image}
              </div>
              <div className="p-4">
                <h3 className="font-bold mb-1">{book.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{book.author}</p>
                <div className="mb-3">
                  <div className="flex justify-between text-sm mb-1">
                    <span>التقدم</span>
                    <span>{book.progress}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-green-500 to-blue-500 rounded-full"
                      style={{ width: `${book.progress}%` }}
                    />
                  </div>
                </div>
                <p className="text-xs text-gray-500 mb-3">{book.pages} صفحة</p>
                <Button className="w-full" variant="secondary" size="sm">
                  متابعة القراءة
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
