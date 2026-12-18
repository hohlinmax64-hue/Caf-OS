import {create} from "zustand";
import type {UserState} from "./auth.store.state.ts";


export const useLogin = create<UserState>((set) => ({
    user: {name: "", email: "", password: ""},
    isAuthenticated: false,
    login: (name, email, password) =>
        set({user: {name: name, email: email, password: password}, isAuthenticated: true})
}))