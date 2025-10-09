import { createBrowserRouter } from "react-router";
import Apps from "../Components/App/Apps";
import RootLayouts from "../Layouts/RootLayouts";
import Error from '../Pages/Error';
import Home from "../Pages/Home";
import Install from "../Pages/Install";

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayouts,
    errorElement: <Error/>,
    children: [
      {
        index: true,
        path: '/',
        loader:()=>fetch('AppsData.json'),
        Component: Home,
      },
      {
        path: '/app',
        Component: Apps,
      },
      {
        path: '/Install',
        Component: Install,
      },
    ],
  },
]);