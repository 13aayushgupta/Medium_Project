import { useState } from "react";
import { Link, useNavigate } from "react-router-dom"
import type { SignupInputType, SigninInputType } from "@13aayushgupta/medium-common-package";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { InputBox } from "./InputBox";

export const Auth = ({ type }: { type: "signup" | "signin" }) => {
    const [userInputs, setUserInputs] = (type === "signup") ? useState<SignupInputType>({
        email: "",
        username: "",
        password: ""
    }) : useState<SigninInputType>({
        email: "",
        password: ""
    });
    const navigate = useNavigate();
    const sendRequest = async () => {
        try {
            const response = await axios.post(`${BACKEND_URL}/api/v1/user/${type}`, userInputs);
            const jwtToken = response.data.jwt;
            localStorage.setItem("token", jwtToken);
            navigate("/blogs");
        } catch (e) {
            console.log(e);
            alert("Error!");
        }
    }
    return (
        <div className="h-screen flex flex-col justify-center">
            <div className="flex justify-center">
                <div>
                    <div className="text-3xl font-extrabold">
                        {(type === "signup") ? "Create an account" : "Welcome Back!"}
                    </div>
                    <div className="flex justify-center text-sm text-slate-500">
                        {(type === "signup") ? "Already have an account?" : "Don't have an account?"}
                        {(type === "signup") ? <Link to={"/signin"} className="underline pl-2">Sign in</Link> : <Link to={"/signup"} className="underline pl-2">Sign Up</Link>}
                    </div>
                </div>
            </div>
            <div className="flex justify-center flex-col">
                {(type === "signup") ? <InputBox title="Name" placeholder="Enter name..." onChange={(e) => {setUserInputs((c: SignupInputType) => {
                    c.username = e.target.value;
                    return c;
                })}} /> : null}
                <InputBox title="Email" placeholder="Enter email..." onChange={(e) => {setUserInputs((c: SignupInputType) => {
                    c.email = e.target.value;
                    return c;
                })}}/>
                <InputBox title="Password" type="password" placeholder="Enter password..." onChange={(e) => {setUserInputs((c: SignupInputType) => {
                    c.password = e.target.value;
                    return c;
                })}}/>
                <div className="flex justify-center mt-10">
                    <button onClick={sendRequest} className="w-100 bg-blue-500 border-blue-700 border-2 rounded-lg hover:bg-blue-700 p-2.5 text-lg hover:cursor-pointer">{(type === "signup") ? "Sign Up": "Sign In"}</button>
                </div>
            </div>
        </div>
    )
}