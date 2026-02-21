
import React, { useEffect, useState } from "react";
import { Container, Postform } from "../components";
import AppwriteServices from "../appwrite/config";
import { useNavigate, useParams } from "react-router-dom";

function Editpost() {
    const [post, setPosts] = useState(null);
    const navigate = useNavigate();
    const { slug } = useParams();

    useEffect(() => {
        if (slug) {
            AppwriteServices.getPost(slug).then((post) => {
                if (post) {
                    setPosts(post);
                }
            });
        } else {
            navigate("/");
        }
    }, [slug, navigate]);

    return post ? (
        <div className="py-8">
            <Container>
                <Postform post={post} />
            </Container>
        </div>
    ) : null;
}

export default Editpost;