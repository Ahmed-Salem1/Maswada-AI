import type { Note, CreateNoteDTO, UpdateNoteDTO } from "@/types"
import { useAuth } from "@clerk/react"
import { useCallback } from "react"

const APIBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:3001"

export default function useNotesApi() {
    const { getToken } = useAuth()

    const getAllNotes = useCallback(async () => {
        const token = await getToken()
        if (!token) {
            console.log("No token found")
            return []
        }

        const response = await fetch(APIBaseUrl + "/api/notes", {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        })
        const data: { notes: Note[] } = await response.json()
        return data.notes

    }, [getToken])

    const addNewNote = useCallback(async (note: CreateNoteDTO) => {
        const token = await getToken()
        if (!token) {
            console.log("No token found")
            return
        }
        const response = await fetch(APIBaseUrl + "/api/notes", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`,
                "content-type": "application/json"
            },
            body: JSON.stringify(note)

        })
        const data: { note: Note } = await response.json()
        return data.note
    }, [getToken])

    const getNoteById = useCallback(async (id:string) => {
        const token = await getToken()
        if (!token) return
        const response = await fetch(APIBaseUrl + "/api/notes/" + id,{
            headers:{
                "Authorization": `Bearer ${token}`
            }
        })
        const data: { note: Note } = await response.json()
        console.log(data.note)
        return data.note

    },[getToken])

    const updateNote = async (id:string, note: UpdateNoteDTO) =>{
        const token = await getToken()
        if (!token) {
            console.log("No token found")
            return
        }

        const response = await fetch (APIBaseUrl + "/api/notes/" + id,{
            method: "PATCH",
            headers:{
                "Authorization": `Bearer ${token}`,
                "content-type": "application/json"
            },
            body: JSON.stringify(note)
        })

        const data: { note: Note } = await response.json()
        return data.note
    }
    
    const deleteNote = async (id:string) => {
        const token = await getToken()
        if(!token) return

        const response = await fetch(APIBaseUrl + "/api/notes/" + id,{
            method:"DELETE",
            headers:{
                "Authorization": `Bearer ${token}`,
            }
        })

        return response.ok
    }

    return { getAllNotes, addNewNote , getNoteById, updateNote, deleteNote}
}