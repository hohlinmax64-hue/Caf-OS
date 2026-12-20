
export default function Statistics() {

    return (
        <div className='w-full flex gap-6 mb-6'>
            <div className='w-full bg-white rounded-xl p-6 '>
                <p className='text-text-secondary text-xs mb-2'>Revenue today</p>
                <h2 className='text-text-primary text-3xl mb-1'>$1,248.50</h2>
                <p className='text-xs text-green-500'>+12% vs yesterday</p>
            </div>
            <div className='w-full bg-white rounded-xl p-6 '>
                <p className='text-text-secondary text-xs mb-2'>Orders</p>
                <h2 className='text-text-primary text-3xl mb-1'>64</h2>
                <p className='text-xs text-green-500'>8 in the last hour</p>
            </div>

            <div className='w-full bg-white rounded-xl p-6 '>
                <p className='text-text-secondary text-xs mb-2'>Average check</p>
                <h2 className='text-text-primary text-3xl mb-1'>$19.50</h2>
                <p className='text-xs text-green-500'>+$1.20 vs yesterday</p>
            </div>
            <div className='w-full bg-white rounded-xl p-6 '>
                <p className='text-text-secondary text-xs mb-2'>Low stock</p>
                <h2 className='text-text-primary text-3xl mb-1'>3 items</h2>
                <p className='text-xs text-green-500'>Needs restocking soon</p>
            </div>
        </div>
    )
}