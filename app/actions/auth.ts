"use server";

import client from "@/lib/mongodb";
import bcrypt from "bcryptjs";
import { login, logout } from "@/lib/session";
import { redirect } from "next/navigation";
import { User } from "@/lib/models/user";

export async function signupAction(currentState: any, formData: FormData) {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if (!name || !email || !password) {
        return { error: "All fields are required" };
    }

    try {
        const db = client.db("security");
        const users = db.collection<User>("users");

        // Check if user already exists
        const existingUser = await users.findOne({ email });
        if (existingUser) {
            return { error: "User already exists" };
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const newUser: User = {
            name,
            email,
            password: hashedPassword,
            createdAt: new Date(),
        };

        const result = await users.insertOne(newUser);

        if (result.insertedId) {
            // Automatically log in after signup
            await login({
                id: result.insertedId.toString(),
                email,
                name,
            });
        }
    } catch (error) {
        console.error("Signup error:", error);
        return { error: "Something went wrong" };
    }

    redirect("/");
}

export async function loginAction(currentState: any, formData: FormData) {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if (!email || !password) {
        return { error: "Email and password are required" };
    }

    try {
        const db = client.db("security");
        const users = db.collection<User>("users");

        // Find user
        const user = await users.findOne({ email });
        if (!user || !user.password) {
            return { error: "Invalid email or password" };
        }

        // Verify password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return { error: "Invalid email or password" };
        }

        // Create session
        await login({
            id: user._id!.toString(),
            email: user.email,
            name: user.name,
        });
    } catch (error) {
        console.error("Login error:", error);
        return { error: "Something went wrong" };
    }

    redirect("/");
}

export async function logoutAction() {
    await logout();
    redirect("/login");
}
