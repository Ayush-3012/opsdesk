import { Role } from "../generated/prisma/enums.js";

export type user = {
    name: string;
    email: string;
    passwordHash?: string;
    role: Role;
    isActive: boolean;
}

