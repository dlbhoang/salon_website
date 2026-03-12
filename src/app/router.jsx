import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from './ui/AppLayout.jsx'
import { HomePage } from '../pages/HomePage.jsx'
import { CategoryPage } from '../pages/CategoryPage.jsx'
import { ArticlePage } from '../pages/ArticlePage.jsx'
import { SearchPage } from '../pages/SearchPage.jsx'
import { ProductsPage } from '../pages/ProductsPage.jsx'
import { SalonHomePage } from '../pages/SalonHomePage.jsx'
import { SalonServicesPage } from '../pages/SalonServicesPage.jsx'
import { SalonBlogPage } from '../pages/SalonBlogPage.jsx'
import { SalonPostPage } from '../pages/SalonPostPage.jsx'
import { SalonAdminPostsPage } from '../pages/SalonAdminPostsPage.jsx'
import { SalonAdminPostEditPage } from '../pages/SalonAdminPostEditPage.jsx'
import { NotFoundPage } from '../pages/NotFoundPage.jsx'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'chuyen-muc/:slug', element: <CategoryPage /> },
      { path: 'bai-viet/:id', element: <ArticlePage /> },
      { path: 'tim-kiem', element: <SearchPage /> },
      { path: 'san-pham', element: <ProductsPage /> },
      { path: 'salon', element: <SalonHomePage /> },
      { path: 'salon/dich-vu', element: <SalonServicesPage /> },
      { path: 'salon/bai-viet', element: <SalonBlogPage /> },
      { path: 'salon/bai-viet/:id', element: <SalonPostPage /> },
      { path: 'salon/admin/bai-viet', element: <SalonAdminPostsPage /> },
      { path: 'salon/admin/bai-viet/:id', element: <SalonAdminPostEditPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

