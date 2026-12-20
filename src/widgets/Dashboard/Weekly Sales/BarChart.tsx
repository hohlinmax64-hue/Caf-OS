
import {BarChart, Bar, XAxis, type BarShapeProps, Rectangle, CartesianGrid,} from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';

const data = [
    { name: 'Mon', sales: 80 },
    { name: 'Tue', sales: 180 },
    { name: 'Wed', sales: 90},
    { name: 'Tue', sales: 120 },
    { name: 'Fr', sales: 180 },
    { name: 'Sut', sales: 90},
    { name: 'Sun', sales: 120 }
];

const CustomBarShape = (props: BarShapeProps) => {
    const { x, y, width, height, fill, isActive } = props;

    return (
        <>
            <defs>
                <linearGradient id="activeGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFA24C" />
                    <stop offset="100%" stopColor="#FF6A00" />
                </linearGradient>
            </defs>
            <Rectangle
                x={x}
                y={y}
                width={width}
                height={height}
                fill={isActive ? 'url(#activeGradient)' : fill}
                radius={[10,10, 0, 0]}
                style={{
                    transition: 'fill 300ms ease-in-out'
                }}
            />
        </>
    );
};

const chartStyle = {width: '100%' ,aspectRatio: 3};
export default function BarChartWidget({isAnimationActive = true}: { isAnimationActive?: boolean }) {
    return (
        <BarChart style={chartStyle} responsive data={data}>
            <XAxis dataKey="name" axisLine={false} />
            <CartesianGrid vertical={false} horizontal stroke="#FFC594" strokeDasharray="4 4" />
            <Bar
                shape={CustomBarShape}
                activeBar
                dataKey="sales"
                fill='var(--peach-400)'
                isAnimationActive={isAnimationActive}
                radius={10}
                barSize={38}
            />
            <RechartsDevtools/>
        </BarChart>
    )
}
