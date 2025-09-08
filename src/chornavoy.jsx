import { useState,useEffect } from "react"

export function Calc (){

    const[ loading,setLoading ] = useState( true )
    const[ todos,setTodos ] = useState( [] )
    useEffect( () => {
                fetch( "https://jsonplaceholder.typicode.com/todos" )
                .then( response => response.json())
                .then( json => setTodos( json ))
            },[])
    return (<> 
        {loading && <h1>Loading...</h1>}
        <button onClick = {() => {
            setLoading( false )  
            }}>Finish</button>
            {todos && <p>{setTodos}</p>}
            <ul>
                {todos.map( todo => <li key={ todo.id }>{ todo.title}</li>)}
            </ul>
    </>)
}

