import { useLoaderData, useNavigate } from "react-router";

const PostDetail = () => {
    const post = useLoaderData()
    const {title, body} = post;
    const navigate = useNavigate()

    return (
        <div style={{border: "2px solid blue"}}>
            <h2>{title}</h2>
            <p>{body}</p>
            <button onClick={() => navigate(-1)}>Go Back</button>
        </div>
    );
};

export default PostDetail;