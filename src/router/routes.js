const routes = [
  {
    path: '/',
    component: () => import('layouts/AuthLayout.vue'),
    children: [
      { path: '', component: () => import('pages/SplashPage.vue') },
      { path: 'register', component: () => import('pages/auth/RegisterPage.vue') },
      { path: 'login', component: () => import('pages/auth/LoginPage.vue') },
      { path: 'forgot-password', component: () => import('pages/auth/ForgotPasswordPage.vue') }
    ]
  },
  {
    path: '/app',
    component: () => import('layouts/MainLayout.vue'),
   // meta: { requiresAuth: true },
    children: [
      { path: '', component: () => import('pages/app/DashboardPage.vue') },
      { path: 'dashboard', component: () => import('pages/app/DashboardPage.vue') },
      { path: 'users', component: () => import('pages/users/IndexPage.vue') },
      { path: 'annonces', component: () => import('pages/annonce/IndexPage.vue') }, 
      { path: 'offres', component: () => import('pages/offre/IndexPage.vue') },
      //utilisateur 
      { path: 'profile', component: () => import('pages/users/ProfilPage.vue') },
      { path: 'update-password', component: () => import('pages/users/UpdatePassword.vue') },
      { path: 'wallet', component: () => import ('pages/wallet/IndexPage.vue') },
      /*  { path: 'shops', component: () => import('pages/shops/ShopsPage.vue') },
      { path: 'transactions', component: () => import('pages/transactions/TransactionsPage.vue') },
      { path: 'settings', component: () => import('pages/settings/SettingsPage.vue') }*/
    ]
  },
]

export default routes