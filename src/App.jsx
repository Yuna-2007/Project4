import "./App.css";

function App() {
  const BASEURL = import.meta.env.BASE_URL;

  return (
    <div className="container">
      <div className="id-card">
        <div className="id-header">
          <h3>STUDENT ID CARD</h3>
        </div>

        <div className="id-body">
          <img src={BASEURL + "img.png"} alt="student" />

          <div className="details">
            <p><span>Name:</span> Yuna</p>
            <p><span>ID No:</span> 2500032620</p>
            <p><span>Role:</span> Student</p>
            <p><span>Branch:</span> CSE</p>
          </div>
        </div>

        <div className="id-footer">
          <p>Valid Till: 2026</p>
        </div>
      </div>
    </div>
  );
}

export default App;
