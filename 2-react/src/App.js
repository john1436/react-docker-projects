function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>{process.env.REACT_APP_NAME}</h1>
      <p>Environment: {process.env.REACT_APP_ENV}</p>
      <p>Version: {process.env.REACT_APP_VERSION}</p>
    </div>
  );
}

export default App;

