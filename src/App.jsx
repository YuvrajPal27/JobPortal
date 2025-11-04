import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "./layout/app-layout";
import LandingPage from "./pages/LandingPage";
import Onborading from "./pages/Onborading";
import Job from "./pages/JobPage";
import JobListing from "./pages/JobListing";
import JobPage from "./pages/JobPage";
import PostJob from "./pages/PostJob";
import { Save } from "lucide-react";
import SaveJob from "./pages/SavedJob";
import MyJobs from "./pages/MyJobs";
import SavedJob from "./pages/SavedJob";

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
        path: "/jobs",
        element: <JobListing />
      },
      {
        path: "/job/:id",
        element: <JobPage />
      },
      {
        path: "/post-job",
        element: <PostJob />
      },
      {
        path: "/saved-job",
        element: <SavedJob />
      },
      {
        path: "/my-jobs",
        element: <MyJobs />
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
