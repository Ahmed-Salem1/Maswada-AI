import { useAuth } from "@clerk/react"
import { APIBaseUrl } from "@/lib/utils"
import type { CreateTranslateDTO, CreateTranslateResponseDTO, CreateRewriteDTO, CreateSummarizeDTO } from "@/types"


export default function useAiFeaturesApi() {
    const { getToken } = useAuth()

    const translate = async(note:CreateTranslateDTO) => {
        const token = await getToken()
        if (!token) {
            console.log("No token found")
            return
        }

        const response = await fetch(APIBaseUrl + "/api/ai/translate", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`,
                "content-type": "application/json"
            },
            body: JSON.stringify(note)
        })

        const data : CreateTranslateResponseDTO  = await response.json()
        return data.result
    }
    const summarize = async(note:CreateSummarizeDTO) => {
        const token = await getToken()
        if (!token) {
            console.log("No token found")
            return
        }

        const response = await fetch(APIBaseUrl + "/api/ai/summarize", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`,
                "content-type": "application/json"
            },
            body: JSON.stringify(note)
        })

        const data : CreateTranslateResponseDTO  = await response.json()
        return data.result
    }

    const Rewrite = async(note:CreateRewriteDTO) => {
        const token = await getToken()
        if (!token) {
            console.log("No token found")
            return
        }

        const response = await fetch(APIBaseUrl + "/api/ai/rewrite", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`,
                "content-type": "application/json"
            },
            body: JSON.stringify(note)
        })

        const data : CreateTranslateResponseDTO  = await response.json()
        return data.result
    }
    return { translate, summarize, Rewrite }
}