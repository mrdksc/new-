import { useAuth } from './AuthContext';
import { useRouter } from 'next/router';

export default function ProtectedAction({ onAuthed, label='Do action', className='' }) {
  const { user } = useAuth();
  const router = useRouter();
  const click = () => {
    if (!user) {
      // redirect to login with next action target
      router.push('/login?next='+encodeURIComponent(router.asPath));
      setTimeout(()=>alert('Please login (demo@colab.ai / Demo@123) to continue.'), 100);
    } else {
      onAuthed?.();
    }
  };
  return <button className={className} onClick={click}>{label}</button>;
}
