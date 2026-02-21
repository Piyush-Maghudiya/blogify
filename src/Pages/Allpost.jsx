import React, { useEffect, useState } from "react";
import { Container } from "../components";
import Postcard from "../components/Header/Postcard";
import AppwriteServices from "../appwrite/config";
import { useSelector } from "react-redux";
import { Query } from "appwrite";

function Allpost() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const userData = useSelector((state) => state.auth.userData);

    useEffect(() => {
        setLoading(true);
        setError("");
        if (userData) {
            AppwriteServices.getPosts([
                Query.equal("userid", userData.$id),
                Query.equal("status", "active")
            ]).then((post) => {
                if (post) {
                    setPosts(post.documents);
                }
            }).catch((err) => setError(err.message))
                .finally(() => setLoading(false));
        } else {
            setLoading(false);
        }
    }, [userData]);

    return (
        <div className="w-full py-8">
            <Container>
                <h1 className="text-2xl font-bold mb-6 px-2">My Posts</h1>
                {error ? (
                    <div className="w-full py-20 text-center">
                        <p className="text-red-500 text-lg mb-4">❌ {error}</p>
                        <button onClick={() => window.location.reload()} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Try Again</button>
                    </div>
                ) : loading ? (
                    <div className="w-full py-20 flex justify-center items-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-600 border-t-transparent"></div>
                    </div>
                ) : posts.length === 0 ? (
                    <p className="text-center text-lg text-gray-600">You haven't created any posts yet.</p>
                ) : (
                    <div className="flex flex-wrap">
                        {posts.map((post) => (
                            <div key={post.$id} className="p-2 w-full sm:w-1/2 lg:w-1/4">
                                <Postcard {...post} />
                            </div>
                        ))}
                    </div>
                )}
            </Container>
        </div>
    );
}

export default Allpost;