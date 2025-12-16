
import { useAuth } from "../context/AuthContext";

// import { useNavigate, Link } from "react-router-dom";
import squate_exercise from "../exercise";
import Exercise from "../app.exercise";
import { Link } from "react-router-dom";
import squat from "../squat.png";
import pushup from "../push-up.png";
import plank from "../plank.png";
import bent from "../bent-over.png";
import lunge from "../lunge.png";
export default function Dashboard() {

  const { user, logout } = useAuth();
  return (
    <div className="dash">
      <header className="dash-header">
        <h2>Hi, {user?.displayName || user?.email}</h2>
        <button id="logout-button" onClick={logout}>Logout</button>
      </header>

      <div className="dash">

        <h4>SQUATE EXERCISE</h4>
        <br />
        <img src={squat} alt="exercise" />
        <br />
        <Link to="/squate_exercise"><button id="squate-exercise-button">Go FOR EXERCISE</button></Link>
        <br /><br /><br />

        <h3>PUSH-UPS</h3>
        <br />
        <img src={pushup} alt="exercise" />
        <br />
        <Link to="/push_ups"><button id="squate-exercise-button">Go FOR EXERCISE</button></Link>
        <br /><br /><br />
        <h3>PLANK</h3>
        <br />
        <img src={plank} alt="exercise" />
        <br />
        <Link to="/plank"><button id="squate-exercise-button">Go FOR EXERCISE</button></Link>
        <br /><br /><br />
        <h3>BENT-OVER ROW</h3>
        <br />
        <img src={bent} alt="exercise" />
        <br />
        <Link to="/bent_over_row"><button id="squate-exercise-button">Go FOR EXERCISE</button></Link>
        <br /><br /><br />
        <h3>LUNGE</h3>
        <br />
        <img src={lunge} alt="exercise" />
        <br />
        <Link to="/lunge"><button id="squate-exercise-button">Go FOR EXERCISE</button></Link>
             </div>


        <footer className="dash-footer">
          <p>© 2025 Fitivision. All rights reserved.</p>
        </footer>
 
    </div>

  );
}
