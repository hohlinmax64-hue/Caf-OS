import {useLogin} from "../../../../app/store/user/auth.store.ts";

export default function Header() {
    const data = new Date()
    const name = useLogin((state) => state.user.name)
    return (
        <header className='w-full mb-5 flex justify-between items-center'>
            <div>
                <h3 className='text-text-primary text-3xl mb-1'>Dashboard</h3>
                <p className='text-text-nav text-sm'>How the café is doing today</p>
            </div>
            <div className='flex flex-row items-center gap-3'>
                <span className='px-6 py-3 text-xs font-bold bg-white rounded-full'>
                    {data.toDateString()}
                </span>
                <div className='relative w-10 h-10 rounded-full uppercase' style={{
                    background: 'var(--gradient-accent)'
                }}>
                    <span className='absolute top-2.5 left-3.5 text-sm text-white'>{name.at(0)}</span>
                </div>
            </div>
        </header>
    )
}