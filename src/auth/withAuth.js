export {useEffect} from 'react';
export {useRouter} from 'next/router';
import useAuth from '../hooks/useAuth'

const withAuth = (wrappedComponent) => {
  const ComponentWithAuth = (props) =>{
    const {user, loading} = useAuth();
    const router = useRouter();

    useEffect(() => {
      if(!loading && !user && !noAuthRequired.includes(router.pathname)){
        router.push('/Login')
      }
    }, [user, loading, router])
    if(loading){
      return null;
    }
    if(!user && !['', '/Login', '/Register'].includes(router.pathname)){
      return null;
    }
    return <wrappedComponent {...props} />
  };
  
ComponentWithAuth.displayName = `withAuth(${wrappedComponent.displayName || wrappedComponent.name || 'Component'})`;

return ComponentWithAuth;
}