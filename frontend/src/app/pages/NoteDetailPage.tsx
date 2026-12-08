import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { GlassCard } from "@/components/common/GlassCard"
import { DeleteDialog } from "@/components/common/DeleteDialog"
import { Button } from "@/components/ui/button"
import { useNavigate, useParams } from "react-router-dom"
import { useState , useEffect, useCallback} from "react"
import useNotesApi from "@/hooks/useNotesApi"
import type { Note , AutoSaveStatus} from "@/types"
import { toast } from "sonner"
import AutoSaveIndicator from "@/components/note/AutoSaveIndicator"


export default function NoteDetailPage() {
    const [autoSaveStatus, setAutoSaveStatus] = useState<AutoSaveStatus>("initial")
    const [note, setNote] = useState<Note | null>(null)
    const [userEdited, setUserEdited] = useState<boolean>(false)
    const [isLoading, setIsLoading] = useState<boolean>(true)
    const { getNoteById, updateNote, deleteNote} = useNotesApi()
    const navigate = useNavigate()
    const {id} = useParams()

    useEffect(()=>{
        const fetchNote = async () => {
            if (!id) return
            const note = await getNoteById(id)
            if(note){
               setNote(note)
            }
            setIsLoading(false)
        }
        fetchNote()
    },[getNoteById, id])

    const handleBack = () => {
    navigate(-1)
}

    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setNote(prev => prev ? {...prev, title: e.target.value} : null)
        setUserEdited(true)
        setAutoSaveStatus("unsaved")
    }
    const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setNote(prev => prev ? {...prev, content: e.target.value} : null)
        setUserEdited(true)
        setAutoSaveStatus("unsaved")
    }

    const handleSave = useCallback(async () => {
        if (!id || !note) return
        setAutoSaveStatus("saving")
        await updateNote(note.id, {title: note.title, content: note.content})
        toast.success("Note has been updated")
        setAutoSaveStatus("saved")
    }, [id, note, updateNote])

    useEffect(() => {
        if(!note || !userEdited) return
            const timer = setTimeout(() => {
                handleSave()
            }, 1000)
            return () => clearTimeout(timer)
    }, [note?.title, note?.content])

    const handleDeleteNote = async (id: string) => {
        if (!id || !note) return
       const success =  await deleteNote(note.id)
        if (success) {
            navigate("/")
        }
        toast.success("Note has been deleted")
    }

    if(isLoading && !note) return <div>Loading...</div>

    return (
        <GlassCard className="flex flex-col gap-4">
            <div className="flex justify-right items-center gap-4">
                <Button onClick={handleBack}> Back </Button>
                <AutoSaveIndicator autoSaveStatus={autoSaveStatus} />
            </div>
            <div className="flex flex-col gap-4">
                <Input 
                value = {note?.title || ""}
                className=" bg-transparent border-none focus-visible:ring-0"  
                onChange={handleTitleChange}
                />
                <Textarea 
                value = {note?.content || ""}
                className = "bg-transparent border-none focus-visible:ring-0" placeholder="content" 
                onChange = {handleContentChange}
                />
            </div>
            <div className="flex justify-end">
            <DeleteDialog 
                handleDelete={() => handleDeleteNote(note!.id)} 
                title="Delete Note" 
                description="This will permanently delete the note. This action cannot be undone." 
                buttonText="Delete"
                >
            </DeleteDialog>
            </div>
        </GlassCard>
    )
}