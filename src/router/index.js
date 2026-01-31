// // import { createRouter, createWebHistory } from 'vue-router'

// // // 메인
// // import Body from '@/views/MainView/body/body.vue'

// // // 서브 레이아웃
// // import Default from '@/views/pages/default.vue'

// // // 서브 페이지
// // import Company from '@/views/pages/Company.vue'
// // import Product from '@/views/pages/Product.vue'
// // import Direct from '@/views/pages/Direct.vue'
// // import Customer from '@/views/pages/Customer.vue'
// // import Funeralinfo from '@/views/pages/Funeralinfo.vue'

// // const routes = [
// //   // 메인
// //   {
// //     path: '/',
// //     component: Body
// //   },

// //   // 서브
// //   {
// //     path: '/',
// //     component: Default,
// //     children: [
// //       { path: 'company', component: Company },
// //       { path: 'product', component: Product },
// //       { path: 'direct', component: Direct },
// //       { path: 'customer', component: Customer },
// //       { path: 'funeralinfo', component: Funeralinfo }
// //     ]
// //   },

// //   {
// //   path: '/company',
// //   component: Company,
// //   children: [
// //     { path: '', redirect: 'greeting' },
// //     { path: 'greeting', component: () => import('@/views/pages/CompanyView/greeting.vue') },
// //     { path: 'history', component: () => import('@/views/pages/CompanyView/history.vue') },
// //     { path: 'story', component: () => import('@/views/pages/CompanyView/story.vue') },
// //     { path: 'strength', component: () => import('@/views/pages/CompanyView/strength.vue') },
// //     { path: 'location', component: () => import('@/views/pages/CompanyView/location.vue') },
// //     { path: 'branches', component: () => import('@/views/pages/CompanyView/branches.vue') }
// //   ]
// // }


// // ]

// // export default createRouter({
// //   history: createWebHistory(),
// //   routes
// // })
// import { createRouter, createWebHistory } from 'vue-router'

// // 메인
// import Body from '@/views/MainView/body/body.vue'

// // 레이아웃 (Header 포함)
// import Default from '@/views/pages/default.vue'

// // 서브 메인
// import Company from '@/views/pages/Company.vue'
// import Product from '@/views/pages/Product.vue'
// import Direct from '@/views/pages/Direct.vue'
// import Customer from '@/views/pages/Customer.vue'
// import Funeralinfo from '@/views/pages/Funeralinfo.vue'

// // Company 소메뉴
// const Greeting = () => import('@/views/pages/CompanyView/greeting.vue')
// const History = () => import('@/views/pages/CompanyView/history.vue')
// const Story = () => import('@/views/pages/CompanyView/story.vue')
// const Strength = () => import('@/views/pages/CompanyView/strength.vue')
// const Location = () => import('@/views/pages/CompanyView/location.vue')
// const Branches = () => import('@/views/pages/CompanyView/branches.vue')

// const routes = [
//   // 🔹 메인 (헤더 없음)
//   {
//     path: '/',
//     component: Body
//   },

//   // 🔹 서브 (헤더 있음)
//   {
//     path: '/',
//     component: Default,
//     children: [
//       {
//         path: 'company',
//         component: Company,
//         children: [
//           { path: '', redirect: '/company/greeting' },
//           { path: 'greeting', component: Greeting },
//           { path: 'history', component: History },
//           { path: 'story', component: Story },
//           { path: 'strength', component: Strength },
//           { path: 'location', component: Location },
//           { path: 'branches', component: Branches }
//         ]
//       },
//       { path: 'product', component: Product, },
//       { path: 'direct', component: Direct },
//       { path: 'customer', component: Customer },
//       { path: 'funeralinfo', component: Funeralinfo }
//     ]
//   }
// ]

// export default createRouter({
//   history: createWebHistory(),
//   routes
// })
import { createRouter, createWebHistory } from 'vue-router'

// 메인
import Body from '@/views/MainView/body/body.vue'

// 레이아웃
import Default from '@/views/pages/default.vue'

// 서브 메인
import Company from '@/views/pages/Company.vue'
import Product from '@/views/pages/Product.vue'
import Direct from '@/views/pages/Direct.vue'
import Customer from '@/views/pages/Customer.vue'
import Funeralinfo from '@/views/pages/Funeralinfo.vue'

// Company 소메뉴
const Greeting = () => import('@/views/pages/CompanyView/greeting.vue')
const History = () => import('@/views/pages/CompanyView/history.vue')
const Story = () => import('@/views/pages/CompanyView/story.vue')
const Strength = () => import('@/views/pages/CompanyView/strength.vue')
const Location = () => import('@/views/pages/CompanyView/location.vue')
const Branches = () => import('@/views/pages/CompanyView/branches.vue')

// Product 소메뉴
const FuneralItem = () => import('@/views/pages/ProductView/funeralItem.vue')
const MemberShip = () => import('@/views/pages/ProductView/MemberShip.vue')
const Corporate = () => import('@/views/pages/ProductView/Corporate.vue')
const Funeral = () => import('@/views/pages/ProductView/Funeral.vue')

const routes = [
  // 메인
  {
    path: '/',
    component: Body
  },

  // 서브 (Header 포함)
  {
    path: '/',
    component: Default,
    children: [
      {
        path: 'company',
        component: Company,
        children: [
          { path: '', redirect: '/company/greeting' },
          { path: 'greeting', component: Greeting },
          { path: 'history', component: History },
          { path: 'story', component: Story },
          { path: 'strength', component: Strength },
          { path: 'location', component: Location },
          { path: 'branches', component: Branches }
        ]
      },

      {
        path: 'product',
        component: Product,
        children: [
          { path: '', redirect: '/product/funeralItem' },
          { path: 'funeralItem', component: FuneralItem },
          { path: 'memberShip', component: MemberShip },
          { path: 'corporate', component: Corporate },
          { path: 'funeral', component: Funeral }
        ]
      },

      { path: 'direct', component: Direct },
      { path: 'customer', component: Customer },
      { path: 'funeralinfo', component: Funeralinfo }
    ]
  }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
