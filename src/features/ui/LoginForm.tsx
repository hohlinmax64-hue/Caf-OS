import Button from "../../shared/ui/Button/Button.tsx";
import useLoginState from "../modal/useLoginState.ts";
import Input from "../../shared/ui/Input/Input.tsx";
import Logo from '../../app/assets/logo_2.png'

import Img_1 from '../../app/assets/img_1.png'
import Img_2 from '../../app/assets/img_2.png'
import Img_3 from '../../app/assets/img_3.png'

import Element from '../../app/assets/el.png'
import {useState} from "react";
import { Eye, EyeOff } from "lucide-react";

export default function LoginForm() {
    const [showPassword, setShowPassword] = useState<boolean>(false)
    const { register, handleSubmit, errors, onSubmitHandler, watchPass } = useLoginState()

    return (
        <div className="my-10 mx-auto bg-white w-250 h-175 rounded-lg p-4 flex gap-11">
            <div className="relative w-100 h-167 text-white bg-[image:var(--background-image-gradient-accent)] rounded-[image:var(--radius-md)] pl-8 py-8 pr-11">
                <div className='flex items-center gap-3 mb-10'>
                    <img src={Logo} alt='logo' className='w-10 h-10'/>
                    <p className='text-[20px]'>CaféOS</p>
                </div>
                <div className='mb-7'>
                    <h1 className='text-4xl mb-3'>Your café,<br/> in one place.</h1>
                    <p className='text-sm'>Orders, tables, stock and sales for a small café.</p>
                </div>
                <div className='flex items-center gap-3 mb-10'>
                    {[Img_1, Img_2, Img_3].map((item, index) => (
                        <img src={item} key={index} alt='logo' className='w-25 h-25' />
                    ))}
                </div>
                <div>
                    {[
                        'Orders, tables and payments',
                        'Live stock with low-stock alerts',
                        'Live stock with low-stock alerts'
                    ].map((item, index) => (
                        <p className="flex flex-row-reverse items-center justify-end gap-3 text-sm font-bold mb-6  after:content-[''] after:block after:w-5.5 after:h-5.5 after:bg-white after:rounded-lg" key={index}>{item}</p>
                    ))}
                </div>
            </div>
            <img className='w-100 absolute bottom-13' src={Element}/>
            {/* =====================*/}
            <form className='mt-11 w-125' onSubmit={handleSubmit(onSubmitHandler)}>
                <div className='mb-5'>
                    <h2 className='text-3xl mb-2'>Create account</h2>
                    <p className='text-sm text-text-secondary'>Set up your café profile in a minute</p>
                </div>
                <div className='flex flex-col mb-5'>
                    <label className='text-xs text-text-secondary font-bold mb-1 '>
                        {errors.name ?  errors.name.message : 'Your name'}
                    </label>
                    <Input
                        style={{
                            borderColor: errors.name ? 'var(--red-500)' : 'var(--border-input)',
                        }}
                        className={'w-full h-11.5 border-2 border-border-input rounded-sm focus:border-border-focus outline-none placeholder:text-brown-300 p-4 text-md'}
                        type={'text'}
                        placeholder={'Your name'}
                        {...register('name')} />
                </div>
                <div className='flex flex-col mb-5'>
                    <label className='text-xs text-text-secondary font-bold mb-1 '>
                        {errors.email ?  errors.email.message : 'Your email'}
                    </label>
                    <Input
                        className={'w-full h-11.5 border-2 border-border-input rounded-sm focus:border-border-focus outline-none placeholder:text-brown-300 p-4 text-md'}
                        style={{
                            borderColor: errors.email ? 'var(--red-500)' : 'var(--border-input)',
                        }}
                        type={'email'}
                        placeholder={'Your email'}
                        {...register('email')} />
                </div>
                <div className='flex flex-col mb-5'>
                    <label className='text-xs text-text-secondary font-bold mb-1 '>
                        {errors.password ?  errors.password.message : 'Your password'}
                    </label>
                    <div className='relative mb-5'>
                        <Input
                            className={'mb-5 w-full h-11.5 border-2 border-border-input rounded-sm focus:border-border-focus outline-none placeholder:text-brown-300 p-4 text-md'}
                            style={{
                                borderColor: errors.password ? 'var(--red-500)' : 'var(--border-input)',
                            }}
                            type={showPassword ? 'text' : 'password'}
                            placeholder={'Your password'}
                            {...register('password')}
                        />
                    </div>
                    <button
                        type="button"
                        className="absolute right-65 top-1/2 mt-3.5 -translate-y-1/2 text-brown-300"
                        onClick={() => setShowPassword(prev => !prev)}
                    >
                        {showPassword ? <Eye /> : <EyeOff />}
                    </button>
                    <div className='flex items-center gap-3 mb-4 text-sm text-text-secondary'>
                        <span>Strength</span>
                        <div className='w-40 h-1.5 bg-peach-300'>
                            <div className={'h-full rounded-full bg-orange-600 transition-all duration-300'}
                                 style={{
                                     width: `${Math.min((watchPass.length / 8) * 100, 100)}%`
                                 }}
                            />
                        </div>
                        <span>
                            {watchPass.length >= 8 ? 'Good' : 'Weak'}: 8+ characters
                        </span>
                    </div>
                </div>
                <div className='flex gap-3 mb-5'>
                    <Input type='checkbox' className='w-5.5 h-5.5 accent-orange-600'/>
                    <p className='text-text-secondary'>I agree to the demo terms and privacy note</p>
                </div>
                <Button
                    className="w-full h-14 cursor-pointer text-sm font-bold border rounded-md bg-[image:var(--btn-primary-bg)] text-white"
                    type={'submit'} disabled={false}>
                    Create account
                </Button>
            </form>
        </div>
    )
}