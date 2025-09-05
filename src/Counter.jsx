import { useDispatch, useSelector } from 'react-redux'
import { increment } from './redux/counterSlice';

const Counter = () => {

    const dispatch = useDispatch();

    //Hämtar state-värdet från vår Redux store
    let count = useSelector((store) => store.counter.count)
    
    return(
    <>
    {/* För */}
        <button onClick={() => dispatch(increment(5))}>
            count is {count}
        </button>
    </>)
}

export default Counter