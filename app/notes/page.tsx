import { connection } from 'next/server';
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import { fetchNotes, PER_PAGE } from '@/lib/api';
import NotesClient from './Notes.client';

export default async function Notes() {
  // Сторінка рендериться на кожен запит, а не один раз під час збірки
  await connection();

  const queryClient = new QueryClient();

  // Ключ такий самий, як у useQuery при першому рендері: ['notes', search, page]
  await queryClient.prefetchQuery({
    queryKey: ['notes', '', 1],
    queryFn: () => fetchNotes({ page: 1, perPage: PER_PAGE, search: '' }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient />
    </HydrationBoundary>
  );
}
