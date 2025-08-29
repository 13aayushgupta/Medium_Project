import { AppBar } from "../components/AppBar"
import axios from "axios";
import { BACKEND_URL } from "../config";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { InputBox } from "../components/InputBox";

export const AddBlog = () => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const navigate = useNavigate();

    return <div>
        <AppBar />
        <div className="flex justify-center w-full pt-8"> 
            <div className="max-w-screen-lg w-full flex flex-col justify-center">
                <InputBox title="Title" placeholder="Enter title.." onChange={(e) => setTitle(e.target.value)}/>

                <div className="flex justify-center">
                    <div className="w-100">
                        <label className="block text-sm font-medium text-black p-1 pt-3">Description</label>
                        <textarea onChange={(e) => {setDescription(e.target.value)}} className="bg-gray-100 border-2 border-gray-400 text-gray-600 text-sm rounded-lg outline-0 focus:border-blue-600 block w-full p-2.5 mb-6 focus:bg-gray-200" placeholder="Enter description.." required />
                    </div>
                </div>

                <div className="flex justify-center">
                    <button onClick={async () => {
                        const response = await axios.post(`${BACKEND_URL}/api/v1/blog`, {
                            title,
                            content: description
                        }, {
                            headers: {
                                Authorization: localStorage.getItem("token")
                            }
                        });
                        navigate(`/blog/${response.data.id}`)
                    }} className="w-100 bg-blue-500 border-blue-700 border-2 rounded-lg hover:bg-blue-700 p-2.5 text-lg hover:cursor-pointer">
                        Publish post
                    </button>
                </div>
            </div>
        </div>
    </div>
}