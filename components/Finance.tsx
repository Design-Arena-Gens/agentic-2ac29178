'use client'

import { Wallet, TrendingUp, TrendingDown, PieChart, DollarSign, ArrowUpRight } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import ProgressBar from './ui/ProgressBar'

export default function Finance() {
  const accounts = [
    { name: 'الحساب الجاري', balance: '45,230', currency: 'ريال', change: '+5.2%', trend: 'up' },
    { name: 'حساب التوفير', balance: '128,500', currency: 'ريال', change: '+12.8%', trend: 'up' },
    { name: 'الاستثمارات', balance: '89,750', currency: 'ريال', change: '-2.3%', trend: 'down' },
  ]

  const transactions = [
    { title: 'راتب شهري', amount: '+18,000', category: 'دخل', date: '1 يناير', type: 'income' },
    { title: 'فاتورة كهرباء', amount: '-450', category: 'فواتير', date: '28 ديسمبر', type: 'expense' },
    { title: 'تسوق بقالة', amount: '-850', category: 'طعام', date: '27 ديسمبر', type: 'expense' },
    { title: 'استثمار', amount: '-5,000', category: 'استثمار', date: '25 ديسمبر', type: 'investment' },
  ]

  const budgets = [
    { category: 'طعام', spent: 2800, budget: 4000, color: 'orange' },
    { category: 'مواصلات', spent: 1200, budget: 1500, color: 'blue' },
    { category: 'ترفيه', spent: 900, budget: 2000, color: 'purple' },
    { category: 'فواتير', spent: 1800, budget: 2000, color: 'red' },
  ]

  const savingsGoals = [
    { goal: 'شراء سيارة', saved: 45000, target: 80000 },
    { goal: 'رحلة صيفية', saved: 12000, target: 15000 },
    { goal: 'صندوق طوارئ', saved: 28000, target: 50000 },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">الإدارة المالية 💰</h1>
        <p className="text-gray-600 dark:text-gray-400">تتبع وإدارة أموالك بذكاء</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {accounts.map((account, index) => (
          <Card key={index} hover>
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 rounded-lg bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900/30 dark:to-secondary-900/30">
                <Wallet className="text-primary-600" size={24} />
              </div>
              <span className={`flex items-center gap-1 text-sm font-medium ${
                account.trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                {account.trend === 'up' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                {account.change}
              </span>
            </div>
            <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-2">{account.name}</h3>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold">{account.balance}</span>
              <span className="text-sm text-gray-500">{account.currency}</span>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <h2 className="text-xl font-bold mb-6">آخر المعاملات</h2>
          <div className="space-y-3">
            {transactions.map((transaction, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
              >
                <div className={`p-3 rounded-lg ${
                  transaction.type === 'income' ? 'bg-green-100 dark:bg-green-900/30' :
                  transaction.type === 'investment' ? 'bg-blue-100 dark:bg-blue-900/30' :
                  'bg-red-100 dark:bg-red-900/30'
                }`}>
                  <DollarSign size={20} className={
                    transaction.type === 'income' ? 'text-green-600' :
                    transaction.type === 'investment' ? 'text-blue-600' :
                    'text-red-600'
                  } />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium mb-1">{transaction.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <span>{transaction.category}</span>
                    <span>•</span>
                    <span>{transaction.date}</span>
                  </div>
                </div>
                <span className={`text-lg font-bold ${
                  transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {transaction.amount}
                </span>
              </div>
            ))}
          </div>
          <Button className="w-full mt-4" variant="outline">
            عرض جميع المعاملات
          </Button>
        </Card>

        <Card>
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <PieChart className="text-purple-500" />
            الميزانية الشهرية
          </h2>
          <div className="space-y-6">
            {budgets.map((budget, index) => {
              const percentage = (budget.spent / budget.budget) * 100
              return (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">{budget.category}</span>
                    <span className="text-sm text-gray-500">
                      {budget.spent.toLocaleString()} / {budget.budget.toLocaleString()} ريال
                    </span>
                  </div>
                  <ProgressBar
                    progress={percentage}
                    color={`${budget.color}-500`}
                  />
                </div>
              )
            })}
          </div>
          <div className="mt-6 p-4 rounded-lg bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20">
            <div className="flex justify-between items-center">
              <span className="font-medium">المتبقي من الميزانية</span>
              <span className="text-xl font-bold text-green-600">3,250 ريال</span>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <ArrowUpRight className="text-green-500" />
          أهداف الادخار
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {savingsGoals.map((saving, index) => {
            const percentage = (saving.saved / saving.target) * 100
            return (
              <div key={index} className="p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                <h3 className="font-bold mb-4">{saving.goal}</h3>
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span>{saving.saved.toLocaleString()} ريال</span>
                    <span>{saving.target.toLocaleString()} ريال</span>
                  </div>
                  <ProgressBar progress={percentage} color="green-500" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-green-600">{Math.round(percentage)}%</span>
                  <Button variant="primary" size="sm">
                    إضافة مبلغ
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}
