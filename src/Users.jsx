import { useDispatch, useSelector } from "react-redux"
import { removeUser } from "./redux/userSlice";

const Users = () => {

    const dispatch = useDispatch();
    //Vi hämtar users-array från state i vår Users-reducer
    const users = useSelector(store => store.users.users)

    return(
        <ul>
            {/* Vi dispatchar vår action "RemoveUser" till Redux*/}
            <button onClick={() => {dispatch(removeUser()) }}>Remove user</button>
            {users.map(user => <li>{user}</li>)}
        </ul>
    )
}

export default Users