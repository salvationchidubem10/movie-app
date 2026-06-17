import { useNavigate } from "react-router-dom";

export default function SplashScreen(){
    const navigate = useNavigate();
    setInterval(() => {
        navigate('/movies');
    }, 5000); // Navigate after 5 seconds
    return(
        <div className="splash-screen">
            <div>
                <p>Please wait...</p>
            </div>
        </div>
    );

}