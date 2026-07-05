export default function Usercard(props){



    return (

        <div>
        <h1>{props.user.name}</h1>
        <p>{props.user.email}</p>
       <button onClick={ () => props.deleteuser(props.user.id)}> Delete </button>
        </div>
    );


}