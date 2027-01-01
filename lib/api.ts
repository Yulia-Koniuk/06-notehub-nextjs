import axios from 'axios';
import type { NewNote, Note } from '@/types/note';

interface FetchNotesParams {
  page: number;
  perPage: number;
  search: string;
}

interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

// Скільки нотаток на сторінці: однаково для prefetch на сервері та useQuery
export const PER_PAGE = 12;

const notehubApi = axios.create({
  baseURL: 'https://notehub-public.goit.study/api',
  headers: {
    Authorization: `Bearer ${process.env.NEXT_PUBLIC_NOTEHUB_TOKEN}`,
  },
});

export const fetchNotes = async ({
  page,
  perPage,
  search,
}: FetchNotesParams): Promise<FetchNotesResponse> => {
  const response = await notehubApi.get<FetchNotesResponse>('/notes', {
    // Якщо search порожній, axios не додає undefined до запиту
    params: { page, perPage, search: search || undefined },
  });

  return response.data;
};

export const fetchNoteById = async (id: Note['id']): Promise<Note> => {
  const response = await notehubApi.get<Note>(`/notes/${id}`);

  return response.data;
};

export const createNote = async (newNote: NewNote): Promise<Note> => {
  const response = await notehubApi.post<Note>('/notes', newNote);

  return response.data;
};

export const deleteNote = async (id: Note['id']): Promise<Note> => {
  const response = await notehubApi.delete<Note>(`/notes/${id}`);

  return response.data;
};
