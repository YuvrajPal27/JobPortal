import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "./layout/app-layout";
import LandingPage from "./pages/LandingPage";
import Onborading from "./pages/Onborading";
import Job from "./pages/JobPage";
import JobListing from "./pages/JobListing";
import JobPage from "./pages/JobPage";

const router = createBrowserRouter([
  {
    element:<AppLayout />,
    children:[
      {
        path: "/landingpage",
        element: <LandingPage />
      },
      {
        path: "/onboarding",
        element: <Onborading />
      },
      {
        path: "/job",
        element: <JobPage />
      },
      {
        path: "/joblisting",
        element: <JobListing />
      },
      {
        path: "/joblisting",
        element: <JobListing />
      },
      {
        path: "/joblisting",
        element: <JobListing />
      },
      {
        path: "/joblisting",
        element: <JobListing />
      },
    ]

  }
])

function App() {
  return (
    <RouterProvider router={router} />
  );
}

export default App;
