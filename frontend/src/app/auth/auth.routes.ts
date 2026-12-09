import { Routes } from "@angular/router";
import { Login } from "./pages/login/login";
import { Profile } from "./pages/profile/profile";

export const authRoutes: Routes = [
    { path: "login", component: Login },
    { path: "profile", component: Profile },
];