import { SignIn as ClerkSignIn } from "@clerk/react"

export default function SignIn() {
  return (
    <div className="flex items-center justify-center h-screen">
      <ClerkSignIn />
    </div>
  )
}