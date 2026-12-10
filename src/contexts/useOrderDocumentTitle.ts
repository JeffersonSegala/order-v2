import { useEffect } from 'react';
import { useOrder } from './OrderContext';

export function useOrderDocumentTitle() {
  const { members } = useOrder();
  const onlineMembersCount = members.filter((m: { status: string }) => m.status === 'online').length;

  useEffect(() => {
    document.title = `(${onlineMembersCount}) Order`;
  }, [onlineMembersCount]);
}
