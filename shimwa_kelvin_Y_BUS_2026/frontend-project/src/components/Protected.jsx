import { Navigate } from 'react-router-dom';import { useAuth } from '../context/AuthContext';
export function Protected({role,children}){const {user,loading}=useAuth();if(loading)return <div className="p-8">Loading...</div>;if(!user)return <Navigate to="/login" replace/>;if(role&&user.userrole!==role)return <Navigate to={user.userrole==='manager'?'/manager':'/'} replace/>;return children}
