import BarChartWidget from "./BarChart.tsx";


export default function WeeklySalesChart() {

    return (
        <div className='bg-white w-160 p-6 rounded-lg'>
            <div className='mb-10'>
                <p className='text-text-primary text-lg mb-1'>Weekly Sales</p>
                <p className='text-text-primary text-lg mb-1'>Today: Monday</p>
            </div>
            <BarChartWidget isAnimationActive={true} />
        </div>
    )
}