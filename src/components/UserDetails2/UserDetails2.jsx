import { use } from "react";

const UserDetails2 = ({userPromise}) => {
    const userPromise2 = use(userPromise)
    const {username, name} = userPromise2;
    return (
        <div>
            <p><small>User name:{username}</small></p>
            <p>{name}</p>
        </div>
    );
};

export default UserDetails2;