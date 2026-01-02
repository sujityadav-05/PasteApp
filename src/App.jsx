import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './components/Home';
import Paste from './components/Paste';
import ViewPaste from './components/ViewPaste';
import Layout from './components/Layout';
import React from 'react';

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <Layout>
        <Home />
      </Layout>
    ),
  },
  {
    path: '/pastes',
    element: (
      <Layout>
        <Paste />
      </Layout>
    ),
  },
  {
    path: '/pastes/:id',
    element: (
      <Layout>
        <ViewPaste />
      </Layout>
    ),
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
