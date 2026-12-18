import {useForm, type SubmitHandler} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {schema} from "./shema.ts";
import type {User} from "../../app/store/user/auth.store.state.ts";
import {useLogin} from "../../app/store/user/auth.store.ts";
import {useNavigate} from "react-router-dom";

const useLoginState = () => {
     const {
        register,
        watch,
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
    const login = useLogin((state) => state.login)
    const watchPass = watch('password')
    const onSubmitHandler: SubmitHandler<User> = (data) => {
         login(data.name, data.email, data.password);
         navigate('/dashboard');
         console.log(data);
    }

    return { register, handleSubmit, errors, onSubmitHandler, watchPass}
}
export default useLoginState