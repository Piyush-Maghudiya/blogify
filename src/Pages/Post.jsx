import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import appwriteService from "../appwrite/config";
import { Button, Container } from "../components";
import parse from "html-react-parser";
import { useSelector } from "react-redux";

export default function Post() {
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const { slug } = useParams();
    const navigate = useNavigate();

    const userData = useSelector((state) => state.auth.userData);

    const isAuthor = post && userData ? post.userid === userData.$id : false;

    useEffect(() => {
        if (slug) {
            appwriteService.getPost(slug).then((post) => {
                if (post) setPost(post);
                else navigate("/");
            }).catch((err) => setError(err.message))
                .finally(() => setLoading(false));
        } else navigate("/");
    }, [slug, navigate]);

    const deletePost = () => {
        appwriteService.deletePost(post.$id).then((status) => {
            if (status) {
                appwriteService.deleteFile(post.featuredimage);
                navigate("/");
            }
        });
    };

    if (error) {
        return (
            <div className="w-full py-20 text-center">
                <p className="text-red-500 text-lg mb-4">❌ {error}</p>
                <button onClick={() => window.location.reload()} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 mr-3">Try Again</button>
                <button onClick={() => navigate("/")} className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600">Go Home</button>
            </div>
        )
    }

    if (loading) {
        return (
            <div className="w-full py-20 flex justify-center items-center">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-600 border-t-transparent"></div>
            </div>
        )
    }

    return post ? (
        <div className="py-8 px-4">
            <Container>
                <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                    <div className="flex flex-col lg:flex-row">
                        {/* Left - Image (60% on desktop) */}
                        <div className="w-full lg:w-3/5 p-4">
                            {post.featuredimage && (
                                <img
                                    src={appwriteService.getFilePreview(post.featuredimage)}
                                    alt={post.title}
                                    className="rounded-xl w-full object-contain bg-gray-100"
                                    style={{ height: '470px' }}
                                />
                            )}
                        </div>

                        {/* Right - Content (40% on desktop) */}
                        <div className="w-full lg:w-2/5 p-6 sm:p-8 flex flex-col justify-between">
                            <div>
                                <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">{post.title}</h1>
                                <div className="browser-css text-gray-600 leading-relaxed">
                                    {parse(post.content)}
                                </div>
                            </div>
                            {isAuthor && (
                                <div className="mt-6 flex gap-3 pt-4 border-t border-gray-200">
                                    <Link to={`/edit-post/${post.$id}`}>
                                        <Button bgColor="bg-green-500" className="mr-3">
                                            Edit
                                        </Button>
                                    </Link>
                                    <Button bgColor="bg-red-500" onClick={deletePost}>
                                        Delete
                                    </Button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    ) : null;
}