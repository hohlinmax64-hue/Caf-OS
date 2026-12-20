import Header from "../../features/Dashboard/ui/header/Header.tsx";
import Statistics from "../../features/Dashboard/ui/statistics/Statistics.tsx";
import WeeklySalesChart from "../../widgets/Dashboard/Weekly Sales/WeeklySalesChart.tsx";
import TopSeller from "../../widgets/Dashboard/TopSellers/TopSaller.tsx";
import InfoStock from "../../widgets/Dashboard/InfoStock/InfoStock.tsx";

export default function Dashboard() {

    return (
        <div className=''>
            <Header />
            <Statistics />
            <div className='flex gap-6 mb-6'>
                <WeeklySalesChart />
                <TopSeller />
            </div>
            <InfoStock />
        </div>
    )
}