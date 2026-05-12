import { use } from "react";
import User from "../user/User";

const Users2 = ({usersPromise}) => {
    const users = use(usersPromise)
    console.log("users 2 suspense data load", users);
    return (
        <div>
            <h2>This is users2 page</h2>
            {
                users.map(user => <User key={user.id} user={user}></User>)
            }
        </div>
    );
};

export default Users2;