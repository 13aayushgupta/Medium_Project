import { type BlogType } from "../hooks/index"
import { AppBar } from "./AppBar"

export const FullBlog = ({ blog }: {blog: BlogType}) => {
    return <div>
        <AppBar />
        <div className="flex justify-center">
            <div className="grid grid-cols-12 px-10 w-full pt-10 max-w-screen-xl">
                <div className="col-span-8">
                    <div className="text-5xl font-extrabold">
                        {blog.title}
                    </div>
                    <div className="text-slate-500 pt-2">
                        Post on 1st January 2025
                    </div>
                    <div className="pt-4">
                        {blog.content}
                    </div>
                </div>
                <div className="col-span-4">
                    <div className="text-slate-600 text-lg">
                        Author
                    </div>
                    <div className="flex w-full">
                        <div>
                            <div className="text-xl font-bold">
                                {blog.author.username}
                            </div>
                        </div>
                    </div>  
                </div>
            </div>
        </div>
    </div>
}