import React, { useEffect, useState } from 'react'
import appwriteService from "../appwrite/config";
import { Container } from '../components'
import Postcard from '../components/Header/Postcard';
import { useSelector } from 'react-redux';

function Homepage() {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const authStatus = useSelector((state) => state.auth.status)

    useEffect(() => {
        setLoading(true)
        setError("")
        if (authStatus) {
            appwriteService.getPosts().then((posts) => {
                if (posts) {
                    setPosts(posts.documents)
                }
            }).catch((err) => setError(err.message))
                .finally(() => setLoading(false))
        } else {
            setPosts([])
            setLoading(false)
        }
    }, [authStatus])

    if (error) {
        return (
            <div className="w-full py-20 text-center">
                <p className="text-red-500 text-lg mb-4">❌ {error}</p>
                <button onClick={() => window.location.reload()} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Try Again</button>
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

    if (posts.length === 0) {
        return (
            <div className="w-full py-8 mt-4 text-center">
                <Container>
                    <div className="flex flex-wrap">
                        <div className="p-2 w-full">
                            <h1 className="text-2xl font-bold hover:text-gray-500">
                                {authStatus ? "No posts yet. Create your first post!" : "Login to read posts"}
                            </h1>
                        </div>
                    </div>
                </Container>
            </div>
        )
    }
    return (
        <div className='w-full py-8'>
            <Container>
                <div className='flex flex-wrap overflow-y-auto' style={{ maxHeight: '700px' }}>
                    {posts.map((post) => (
                        <div key={post.$id} className='p-2 w-full sm:w-1/2 lg:w-1/3'>
                            <Postcard {...post} />
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    )
}

export default Homepage