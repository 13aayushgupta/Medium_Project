import { Avatar } from "./BlogCard"
import { Link } from "react-router-dom"

export const AppBar = () => {
    return <div className="border-b flex justify-between px-10 py-4">
        <Link to={'/blogs'} className="flex flex-col justify-center cursor-pointer">
            <img className="w-30" src="../../logo.jpg"/>
        </Link>
        <div className="flex">
            <Link to={`/addblog`}>
                <button type="button" className="w-30 bg-blue-500 border-blue-700 border-2 rounded-lg hover:bg-blue-700 text-lg hover:cursor-pointer p-2 m-4">Add Blog</button>
            </Link>

            <Avatar />
        </div>
    </div>
}