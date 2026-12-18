export interface User {
    name: string,
    email: string,
    password: string,
}

export interface UserState {
    user: User;
    isAuthenticated: boolean;
    login: (name: string, email: string, password: string) => void;
}