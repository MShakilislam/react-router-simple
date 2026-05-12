import { Suspense, useState } from "react";
import { Link } from "react-router";
import UserDetails2 from "../UserDetails2/UserDetails2";

const User = ({ user }) => {
    const { id, name, email, phone } = user;
    const [showInfo,setShowInfo] = useState(false);
    const userPromise = fetch(`https://jsonplaceholder.typicode.com/users/${id}`).then(res => res.json());

    const userStyle = {
        border: " 2px solid yellow",
        borderRadius: "10px",
        padding: "10px",
        margin: "10px"
        
    }

    return (
        <div style={userStyle}>
            <h2>{name}</h2>
            <p>Email: {email}</p>
            <p>Phone: {phone}</p>
            <Link to={`/users/${id}`}>Show details</Link>
            <button style={{padding:"6px", margin:"4px", cursor:"pointer"}} onClick={() => setShowInfo(!showInfo)}> {showInfo? "Hide" : "Show"} Info</button>
            {
                showInfo && <Suspense fallback={<span>Loading user data..........</span>}>
                    <UserDetails2 userPromise={userPromise}></UserDetails2>
                </Suspense>
            }
        </div>
    );
};

export default User;