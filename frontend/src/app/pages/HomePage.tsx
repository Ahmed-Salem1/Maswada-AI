import { useEffect, useState } from "react"
import { useAuth } from "@clerk/react"
import { useNavigate } from "react-router-dom"
import { GlassCard } from "@/components/common/GlassCard"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Search } from "lucide-react"
import type { Note } from "@/types"
import useNotesApi from "@/hooks/useNotesApi"


export function HomePage() {
  const { getAllNotes, addNewNote } = useNotesApi()
  const { isSignedIn, isLoaded } = useAuth()
  const [notes, setNotes] = useState<Note[]>([])
  const navigate = useNavigate()
 

  // Redirect to sign-in if not authenticated
  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      navigate("/Sign_In")
    }
  }, [isLoaded, isSignedIn, navigate])

  useEffect(() => {
    if (!isLoaded || !isSignedIn) return

    const fetchNotes = async () => {
      const notes = await getAllNotes()
      setNotes(notes)
    }
    fetchNotes()
  }, [isLoaded, isSignedIn, getAllNotes])

  const handelCreateNode = async () => {
    const note = await addNewNote({ title: "new Note", content: "-" })
    if (note) {
      navigate(`/notes/${note.id}`)
    }
  }

  // Don't render until Clerk has loaded auth state
  if (!isLoaded || !isSignedIn) return null

  return (
    <div >
      <GlassCard>
        <div className="flex justify-between items-center">
          <h1>My Notes</h1>
          <Button onClick={() => handelCreateNode()}><Plus />Create Note</Button>
        </div>
        <div>
          <Search className="absolute left-4 mt-2" />
          <Input className="relative pl-13" placeholder="Search Notes" />
        </div>
      </GlassCard>
      {notes.map((note) => (
        <GlassCard 
        key={note.id} 
        className="p-4 cursor-pointer"
        onClick={() => navigate(`/notes/${note.id}`)}
        >
          <h2 className="text-lg font-bold">{note.title}</h2>
          
        </GlassCard>
      ))}

    </div>
  )
}
