import Sidebar from "./Sidebar.tsx";
import {Outlet} from "react-router-dom";


export default function MainLayout() {

    return (
        <div className='flex gap-10 pt-5 pb-10 px-6'>
            <Sidebar />
            <div className="w-full">
                <Outlet />
            </div>
        </div>
    )
}