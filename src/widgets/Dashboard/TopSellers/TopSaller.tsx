


export default function TopSeller() {

    return (
        <div className="flex-1 bg-white py-5 px-7 rounded-xl">
            <h2 className='text-text-primary text-lg mb-7'>Top Sellers</h2>
            <div className='mb-5'>
                <div className='w-full flex justify-between mb-1.5'>
                    <p className='text-sm text-text-primary font-bold'>Latte</p>
                    <p className='text-sm text-brown-500'>42 sold</p>
                </div>
                <div className='w-full h-2 rounded-md bg-peach-300'>
                    <div className='h-full rounded-md' style={{
                        width: '100%',
                        background: 'var(--gradient-accent)'
                    }}/>
                </div>
            </div>
            <div className='mb-5'>
                <div className='w-full flex justify-between mb-1.5'>
                    <p className='text-sm text-text-primary font-bold'>Latte</p>
                    <p className='text-sm text-brown-500'>42 sold</p>
                </div>
                <div className='w-full h-2 rounded-md bg-peach-300'>
                    <div className='h-full rounded-md' style={{
                        width: '80%',
                        background: 'var(--gradient-accent)'
                    }}/>
                </div>
            </div>
            <div className='mb-5'>
                <div className='w-full flex justify-between mb-1.5'>
                    <p className='text-sm text-text-primary font-bold'>Latte</p>
                    <p className='text-sm text-brown-500'>42 sold</p>
                </div>
                <div className='w-full h-2 rounded-md bg-peach-300'>
                    <div className='h-full rounded-md' style={{
                        width: '50%',
                        background: 'var(--gradient-accent)'
                    }}/>
                </div>
            </div>
            <div className='mb-5'>
                <div className='w-full flex justify-between mb-1.5'>
                    <p className='text-sm text-text-primary font-bold'>Latte</p>
                    <p className='text-sm text-brown-500'>42 sold</p>
                </div>
                <div className='w-full h-2 rounded-md bg-peach-300'>
                    <div className='h-full rounded-md' style={{
                        width: '45%',
                        background: 'var(--gradient-accent)'
                    }}/>
                </div>
            </div>
            <div className='mb-5'>
                <div className='w-full flex justify-between mb-1.5'>
                    <p className='text-sm text-text-primary font-bold'>Latte</p>
                    <p className='text-sm text-brown-500'>42 sold</p>
                </div>
                <div className='w-full h-2 rounded-md bg-peach-300'>
                    <div className='h-full rounded-md' style={{
                        width: '20%',
                        background: 'var(--gradient-accent)'
                    }}/>
                </div>
            </div>
        </div>
    )
}