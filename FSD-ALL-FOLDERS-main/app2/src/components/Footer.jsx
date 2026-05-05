
// Props (properties) are used to pass data from one component to another, mainly from parent → child.
// Think of props like arguments to a function.
// Props are used to pass data and functions from one component to another in React, making components reusable and dynamic.
export default function Footer(props){
    return(
    <footer>
        <p>{props.year[2] } {props.company.location}</p>
    </footer>
)
}
