


export default function InfoStock(){

    return (
        <div className='w-full bg-white rounded-xl p-5'>
            <div className='flex justify-between items-center mb-6'>
                <h2 className='text-xl text-text-primary '>Low stock warnings</h2>
                <p className='text-xs text-white font-bold px-4 py-2 rounded-xl' style={{
                    background: 'var(--gradient-accent)',
                }}>Restock</p>
            </div>
            <div className='flex justify-between items-center gap-3'>
                <div className='w-full bg-peach-100 rounded-xl p-5'>
                    <div className='flex justify-between mb-3'>
                        <p className='text-sm text-text-primary'>Oat milk</p>
                        <span className='text-red-500 text-xs bg-red-100 px-3 py-1 rounded-xl'>Low stock</span>
                    </div>
                    <div>
                        <p className='text-xs text-text-secondary mb-3'>1,800 / 2,000 ml</p>
                        <div className='w-full h-2 rounded-xl bg-peach-400'>
                            <div className='h-full rounded-xl' style={{
                                width: '80%',
                                background: 'var(--gradient-accent)',
                            }} />
                        </div>
                    </div>
                </div>
                <div className='w-full bg-peach-100 rounded-xl p-5'>
                    <div className='flex justify-between mb-3'>
                        <p className='text-sm text-text-primary'>Oat milk</p>
                        <span className='text-red-500 text-xs bg-red-100 px-3 py-1 rounded-xl'>Low stock</span>
                    </div>
                    <div>
                        <p className='text-xs text-text-secondary mb-3'>1,800 / 2,000 ml</p>
                        <div className='w-full h-2 rounded-xl bg-peach-400'>
                            <div className='h-full rounded-xl' style={{
                                width: '80%',
                                background: 'var(--gradient-accent)',
                            }} />
                        </div>
                    </div>
                </div>
                <div className='w-full bg-peach-100 rounded-xl p-5'>
                    <div className='flex justify-between mb-3'>
                        <p className='text-sm text-text-primary'>Oat milk</p>
                        <span className='text-red-500 text-xs bg-red-100 px-3 py-1 rounded-xl'>Low stock</span>
                    </div>
                    <div>
                        <p className='text-xs text-text-secondary mb-3'>1,800 / 2,000 ml</p>
                        <div className='w-full h-2 rounded-xl bg-peach-400'>
                            <div className='h-full rounded-xl' style={{
                                width: '80%',
                                background: 'var(--gradient-accent)',
                            }} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}