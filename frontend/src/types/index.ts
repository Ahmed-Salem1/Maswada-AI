export type Note ={
    id: string;
    userId: string;
    title: string;
    content: string;
    summary: string | null;
    createdAt: Date;
    updatedAt: Date;
}

export type CreateNoteDTO = {
    title: string;
    content: string;
}
export type UpdateNoteDTO = {
    title: string;
    content: string;
}

export type AutoSaveStatus = "saved" | "unsaved" | "saving" | "initial"

export type CreateTranslateDTO = {
    noteId?: string;
    text?: string;
}
export type CreateTranslateResponseDTO = {
    result: string;  
}
export type CreateSummarizeDTO = {
    noteId?: string;
    text?: string;
}
export type CreateRewriteDTO = {
    noteId?: string;
    text?: string;
    mode: RewriteMode
}

export type RewriteMode = "formal" | "casual" | "comedy" 