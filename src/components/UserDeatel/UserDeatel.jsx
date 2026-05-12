import { useLoaderData, useParams } from "react-router";

const UserDeatel = () => {
    const user = useLoaderData()

    const {userId} = useParams()
    console.log(userId)

    const {website, name} = user
    console.log(user)
    return (
        <div style={{border: "2px solid green", padding:"5px"}}>
            <h2>User details here</h2>
            <h4>Name : {name}</h4>
            <h5>Website : {website}</h5>
        </div>
    );
};

export default UserDeatel;