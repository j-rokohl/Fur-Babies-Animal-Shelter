import { Routes } from "@angular/router";
import { PetDetailPage } from "./pages/pet-detail-page/pet-detail-page";
import { PetEditorPage } from "./pages/pet-editor-page/pet-editor-page";
import { PetListPage } from "./pages/pet-list-page/pet-list-page";
import { adminGuard } from "../auth/guards/admin-guard";

export const petRoutes: Routes = [
    { path: 'pets/new', component: PetEditorPage, canActivate: [adminGuard] },
    { path: 'pet/:id/edit', component: PetEditorPage, canActivate: [adminGuard] },
    { path: 'pet/:id', component: PetDetailPage },
    { path: 'pets', component: PetListPage },
];