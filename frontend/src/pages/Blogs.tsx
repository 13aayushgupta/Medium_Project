import { AppBar } from "../components/AppBar"
import { BlogCard } from "../components/BlogCard"
import { Spinner } from "../components/Spinner";
import { useBlogs } from "../hooks";

export const Blogs = () => {
    const { loading, blogs } = useBlogs();

    if (loading) {
        return <div>
            <AppBar />
            <div className="p-10">
                <Spinner />
            </div>
        </div>
    }

    return <div>
        <AppBar />
        <div className="flex justify-center">
            <div>
                {blogs.map(blog => <BlogCard
                    id={blog.id}
                    authorName={blog.author.username}
                    title={blog.title}
                    content={blog.content}
                />)}
            </div>
        </div>
    </div>
}