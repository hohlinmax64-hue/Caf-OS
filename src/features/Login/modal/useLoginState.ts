import {useForm, type SubmitHandler} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {schema} from "./shema.ts";
import type {User} from "../../../app/store/user/auth.store.state.ts";
import {useLogin} from "../../../app/store/user/auth.store.ts";
import {useNavigate} from "react-router-dom";
// import {useEffect} from "react";

const useLoginState = () => {
     const {
        register,
        watch,
        // reset,
        handleSubmit,
        formState: { errors },
    } = useForm<User>({
        resolver: zodResolver(schema),
        defaultValues: {
            name: '',
            email: '',
            password: '',
        }
    })
    const navigate = useNavigate();

    // const values = watch()

    const login = useLogin((state) => state.login)

    const watchPass = watch('password')

    const onSubmitHandler: SubmitHandler<User> = (data) => {
         login(data.name, data.email, data.password);
         navigate('/mainlayout');
         console.log(data);
    }

    // useEffect(() => {
    //     const timer = setTimeout(() => {
    //         localStorage.setItem('auth', JSON.stringify(values));
    //     }, 500)
    //
    //     return () => clearTimeout(timer)
    // }, [values]);
    //
    // useEffect(() => {
    //     const saved = localStorage.getItem('auth');
    //     if(saved) {
    //         try {
    //             const parsed = JSON.parse(saved);
    //             const result = schema.safeParse(parsed);
    //
    //             if (result.success) {
    //                 reset(result.data);
    //             }
    //         } catch {
    //             localStorage.removeItem('auth');
    //         }
    //     }
    // }, [reset])

    return { register, handleSubmit, errors, onSubmitHandler, watchPass}
}
export default useLoginState