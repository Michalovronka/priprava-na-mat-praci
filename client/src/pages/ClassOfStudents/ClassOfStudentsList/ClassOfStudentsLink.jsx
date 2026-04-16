import { Link } from "react-router-dom"

export default function ClassOfStudentsLink(props) {

    return (
        <>
            <p>Code: {props.name}</p>
            <Link to={`/classofstudents/${props.id}`}>
                <p>View classofstudents</p>
            </Link>
        </>
    )
}