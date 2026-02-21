import React from "react";
import { Container, Logo, LogoutBtn } from "../index";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom"
// import { use } from "react";
function Header() {
    const authStatus = useSelector((state) => state.auth.status);
    const navigate = useNavigate()
    const navItem = [
        {
            name: "Home",
            slug: "/",
            active: true,
        },
        {
            name: "Login",
            slug: "/login",
            active: !authStatus,
        },
        {
            name: "Signup",
            slug: "/signup",
            active: !authStatus,
        },
        {
            name: "My Posts",
            slug: "/all-posts",
            active: authStatus,
        },
        {
            name: "Add Post",
            slug: "/add-post",
            active: authStatus,
        }
    ]
    return (
        <header className=' shadow-lg bg-indigo-600 sticky top-0 z-50'>
            <Container className='flex'>
                <nav className="flex items-center justify-between">
                    <div className="mr-4">
                        <Link to="/">
                            <Logo width='250px'></Logo>
                        </Link>
                    </div>
                    <ul className='flex ml-auto items-center gap-3'>
                        {navItem.map((item) =>
                            item.active ? (
                                <li key={item.name}>
                                    <button
                                        onClick={() => navigate(item.slug)}
                                        className='px-5 py-2 text-sm font-medium text-white rounded-full duration-300 hover:bg-white hover:text-indigo-600 hover:shadow-md active:scale-95 transition-all'
                                    >{item.name}</button>
                                </li>
                            ) : null
                        )}
                        {authStatus && (
                            <li>
                                <LogoutBtn />
                            </li>
                        )}

                    </ul>
                </nav>
            </Container>
        </header>
    )
}
export default Header