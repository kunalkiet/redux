const initialState = {
    todos:[]
}

export const todoreducer=(state=initialState,action)=>{
    switch(action.type)
    {
        case "ADD_TODO":
            return{
                ...state,
                todos : [
                    ...state.todos,
                    {
                        id : Date.now(),
                        text : action.payload,
                        completed : false
                    }
                ]
            }

        case "DELETE_TODO":
            return{
                ...state,
                todos : state.todos.filter((item)=>item.id!==action.payload)
            }

        case "TOGGLE_TODO":
            return{
                ...state,
                todos : state.todos.map((item)=>
                    item.id === action.payload ? {...item, completed : !item.completed} : item
                )
            }

        default:
            return state
    }
}
