import { Children, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Home from './Components/Home/Home';
import Root from './Components/Root/Root';
import BookDetails from './Components/BookDetails/BookDetails';
import ErrorPage from './Components/ErrorPage/ErrorPage';
import ListedBook from './Components/ListedBook/ListedBook';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    errorElement:<ErrorPage></ErrorPage>,
    children: [
      {
        path: "/",
        element: <Home></Home>
      },
      {
        path:'/book/:id',
        element:<BookDetails></BookDetails>,
        loader: () => fetch('/data.json') //Do not load all data. load only what you need
      },
      {
        path: 'listedBook/',
        element: <ListedBook></ListedBook>,
        loader: () => fetch('/data.json')
      }
    ]
  },
  
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
        <RouterProvider router={router} />
  </StrictMode>,
)
