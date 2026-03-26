const Home = () => {
    return ( 
        <main>
            <h1 className="page-title">Welcome to Notes System</h1>

            <div className="card">
                <p>
                    This is a simple Notes Management Application built using the MERN Stack.
                </p>
                <p>
                    You can create, view, and manage your notes efficiently.
                </p>
            </div>

            <div className="card" style={{ marginTop: "20px" }}>
                <h2>Features</h2>
                <ul>
                    <li>Create and save notes</li>
                    <li>View all notes in one place</li>
                    <li>Simple and user-friendly interface</li>
                </ul>
            </div>
        </main>
    );
}

export default Home;