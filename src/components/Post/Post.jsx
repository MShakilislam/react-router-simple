import { Link, useNavigate } from "react-router";


const Post = ({ post }) => {
    const { id, title, body } = post;
    const navigate = useNavigate();
    const handleClike =() => {
        navigate(`/posts/${id}`)
    }
    return (
        <div style={{ border: "2px solid green", margin: "10px", padding: "10px", borderRadius: "10px" }}>
            <h3>{title}</h3>
            <p>{body}</p>
            <Link to={`/posts/${id}`}>
                <button style={{ padding: "10px 10px", backgroundColor: "green", color: "white", border: "none", borderRadius: "5px", cursor:"pointer" }}>Show details</button>
            </Link>
            <button onClick={handleClike} style={{ padding: "10px 10px", backgroundColor: "green", color: "white", border: "none", borderRadius: "5px", cursor:"pointer", margin: "10px" }}>Detaile Of {id}</button>
        </div>
    );
};

export default Post;







// 7 number videos   5 mt 