import { Routes, Route } from "react-router-dom"

import { AppLayout } from "@/app/layout/AppLayout"
import { HomePage } from "@/app/pages/HomePage"
import { NotFoundPage } from "@/app/pages/NotFoundPage"
import NoteDetailPage from "@/app/pages/NoteDetailPage"
import SignUp from "@/app/pages/SignUp.tsx"
import SignIn from "@/app/pages/SignIn.tsx"
import ProtectedRoute from "@/components/common/ProtectedRoute"

export default function App() {
  return (

    <Routes>
      <Route path="/Sign_up" element={<SignUp />} />
      <Route path="/Sign_In" element={<SignIn />} />
      <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
        <Route path="/" element={<HomePage />} />
        <Route path="/notes/:id" element={<NoteDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>

  )
}
