export default function Header(props){                      //In file we export give we use the props
    return(
        <>
        <h1>Welcome! This is {props.name} from {props.place} studing 2nd year {props.course}</h1>
        <br></br>
        <p>
            This is the list of ages of certain kids:
            <br></br>
            {props.kid1} = {props.age}
            <br></br>
            {props.kid2} = {props.age1}
        </p>
        </>
    )
}