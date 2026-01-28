
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/organisem/Sidebar';

export default function RootLayout() {
  return (
    <div className="">
      <Sidebar /> 
      <main className="">
        <Outlet /> 
      </main>
      
    </div>
  );
}