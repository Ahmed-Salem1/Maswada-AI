import { useAuth } from "@clerk/react"
import { Loader } from "lucide-react"
import { Navigate } from "react-router-dom"

type Props = {
    children: React.ReactNode
}

export default function ProtectedRoute({ children }: Props) {
    const { isSignedIn, isLoaded } = useAuth()

    if (!isLoaded) {
        return <div className="flex items-center justify-center h-screen"> <Loader /> </div>
    }

    if (!isSignedIn) {
        return <Navigate to="/Sign_In" />
    }

    return <>{children}</>
}