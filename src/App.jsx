import "./App.css";

const App = () => {
  return (
    <div className="main-container">
      <nav className="container">
        <div className="logo">
          <img src="https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg" alt="logo" style={{width: '80px'}} />
        </div>
        <ul className="nav-links">
          <li>Menu</li>
          <li>Location</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
        <button className="login-btn">Login</button>
      </nav>
      <main className="hero container">
        <div className="hero-content">
          <h1>YOUR FEET DESERVE THE BEST</h1>
          <p>
            YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR
            SHOES. YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH
            OUR SHOES.
          </p>
          <div className="hero-btn">
            <button className="primary-btn">Shop Now</button>
            <button className="secondary-btn">Category</button>
          </div>
        </div>
        <div className="hero-image">
          <img src="https://pngimg.com/uploads/running_shoes/running_shoes_PNG5823.png" alt="shoe" style={{width: '100%'}} />
        </div>
      </main>
    </div>
  );
};
export default App;