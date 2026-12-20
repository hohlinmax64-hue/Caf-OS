
import Logo from '../../../app/assets/logo_3.png'
import {Link} from "react-router-dom";
import {useState} from "react";

//Icon
import icon_1 from '../../../app/assets/4_objects.png'
import icon_2 from '../../../app/assets/icon_2.png'
import icon_3 from '../../../app/assets/icon_3.png'
import icon_4 from '../../../app/assets/icon_4.png'
import icon_5 from '../../../app/assets/Shape.png'
import {useLogin} from "../../../app/store/user/auth.store.ts";

interface Links {
    id: number;
    img: string;
    text: string;
    to: string;
    active?: boolean;
}

export default function Menu() {
    const [stateLink] = useState<Links[]>([
        {
            id: 1,
            img: icon_1,
            text: 'Dashboard',
            to: 'dashboard',
        },
        {
            id: 2,
            img: icon_2,
            text: 'POS',
            to: 'ros',
        },
        {
            id: 3,
            img: icon_3,
            text: 'Floor Plan',
            to: 'floorPlan',
        },
        {
            id: 4,
            img: icon_4,
            text: 'Inventory',
            to: 'inventory',
        },
        {
            id: 5,
            img: icon_5,
            text: 'Menu',
            to: 'menu',
        },
    ])
    const [active, setActive] = useState(1)
    const name = useLogin((state) => state.user.name)

    function toggleActive(id: number) {
        setActive(id)
    }

    return (
        <div className="p-4 w-58 h-full overflow-hidden bg-white rounded-lg" >
            <div className='h-full flex flex-col justify-between'>
                <div>
                    <div className='flex items-center gap-3 mt-7'>
                        <img src={Logo} alt="Logo" />
                        <p className='text-xl text-text-primary'>CaféOS</p>
                    </div>
                    <div className="mt-11">
                        <div className='flex flex-col gap-3'>
                            {stateLink.map((link) => (
                                <div onClick={() => toggleActive(link.id)} key={link.id} className="relative z-10 flex items-center gap-3.5 cursor-pointer py-2.5 px-4 rounded-md overflow-hidden">
                                    <div className={`absolute inset-0 rounded-md transition-opacity duration-300 ease-in-out
                                    ${active === link.id ? 'opacity-100' : 'opacity-0'}`}
                                    style={{
                                        background: 'var(--gradient-accent)'
                                    }}/>
                                    <img src={link.img} alt="icon" className='relative z-10 w-4 h-4'
                                         style={{
                                             filter: active === link.id
                                                 ? 'brightness(0) invert(1)'
                                                 : 'brightness(0) saturate(100%) invert(48%) sepia(24%) saturate(1040%) hue-rotate(344deg) brightness(91%) contrast(87%)',
                                         }}
                                    />
                                    <Link to={link.to}>
                                        <span className={`text-sm relative z-10 
                                            ${active === link.id ? 'text-white' : 'text-text-nav'} ${active === link.id ? 'font-bold' : 'font-normal'}`}>{link.text}</span>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div className='flex items-center gap-2 pl-1 pb-6'>
                    <div className='relative w-9 h-9 rounded-full uppercase' style={{
                        background: 'var(--gradient-accent)'
                    }}>
                        <span className='absolute left-1/3 top-2 text-sm text-white'>{name.at(0)}</span>
                    </div>
                    <div>
                        <p className='font-bold'>{name}</p>
                        <span className='text-text-secondary text-xs'>Barista</span>
                    </div>
                </div>
            </div>
        </div>
    )
}