// Layout.js (or SideBarLayout.js)
import { Outlet } from 'react-router-dom';
import SideBar from './sideBar';
import Header from './header';
import { useDispatch } from 'react-redux';
import { getloggedInUser } from '../slices/auth';
import { useEffect } from 'react';

const Layout = () =>{
    const dispatch = useDispatch()
    useEffect(()=>{
        dispatch(getloggedInUser())
    },[])
    return (
        <div className="flex">
            {/* Sidebar goes here */}
            <SideBar />
            {/* Main content area */}
            <div className="flex w-full flex-col">
                <Header />
                <Outlet />
            </div>
        </div>
    );
}

export default Layout;
