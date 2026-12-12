import { SignUp as ClerkSignUp } from "@clerk/react"

export default function SignUp() {
  return (
    <div className="flex items-center justify-center h-screen">
      <ClerkSignUp />
    </div>
  )
}