import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <div>
            <Link to="/index">Home Page</Link>
            <Link to="/about">About Us</Link>
        </div>
    );
}