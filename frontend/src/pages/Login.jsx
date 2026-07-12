import "./../App.css";

function Login() {
  return (
    <div className="container">
      <div className="card">

        <h1>Nimbus</h1>

        <h2>Welcome Back</h2>

        <input type="email" placeholder="Email Address" />

        <input type="password" placeholder="Password" />

        <button>Sign In</button>
        <p>
  Don't have an account?
</p>

<button>Create Account</button>

      </div>
    </div>
  );
}

export default Login;