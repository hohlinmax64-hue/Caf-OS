import {Routes, Route} from 'react-router-dom'
import Login from "../../pages/Login/Login.tsx";
import Dashboard from "../../pages/Dashboard/Dashboard.tsx";
import FloorPlan from "../../pages/Floor Plan/FloorPlan.tsx";
import Inventory from "../../pages/Inventory/Inventory.tsx";
import Menu from "../../pages/Menu/Menu.tsx";
import Ros from "../../pages/POS/Ros.tsx";
import MainLayout from "../../widgets/layout/MainLayout.tsx";


export default function AppRouter() {

    return (
        <Routes>
            <Route path="/" element={<Login/>} />
            <Route path='/mainlayout' element={<MainLayout />}>
                <Route path="dashboard" element={<Dashboard/>} />
                <Route path="floorPlan" element={<FloorPlan/>} />
                <Route path="inventory" element={<Inventory/>} />
                <Route path="menu" element={<Menu/>} />
                <Route path="ros" element={<Ros/>} />
            </Route>
        </Routes>
    )
}