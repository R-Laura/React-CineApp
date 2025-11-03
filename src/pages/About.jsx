export default function About() {
       return (
        <div className="about-page">
            <div className="page-header">
                <h1>About CineApp</h1>
            </div>

            <div className="about-content">
                <section className="about-section">
                    <h2>What is CineApp?</h2>
                    <p>
                        CineApp is a sample web application built with React and React Router
                        that displays information about popular movies and series. It uses the
                        DevsAPI Hub Movies API to fetch up-to-date data about the most popular
                        audiovisual content.
                    </p>
                </section>

                <section className="about-section">
                    <h2>Features</h2>
                    <ul>
                        <li>📱 Navigation with React Router</li>
                        <li>🎬 Catalog of popular movies</li>
                        <li>📺 Catalog of popular series</li>
                        <li>🔍 Detailed information for each title</li>
                        <li>⭐ Ratings and technical details</li>
                        <li>🎨 Responsive and modern design</li>
                    </ul>
                </section>

                <section className="about-section">
                    <h2>Technologies Used</h2>
                    <div className="tech-grid">
                        <div className="tech-item">
                            <h4>React</h4>
                            <p>Library for building user interfaces</p>
                        </div>
                        <div className="tech-item">
                            <h4>React Router</h4>
                            <p>Declarative routing for React applications</p>
                        </div>
                        <div className="tech-item">
                            <h4>Vite</h4>
                            <p>Fast build tool for development</p>
                        </div>
                        <div className="tech-item">
                            <h4>DevsAPI Hub Movies API</h4>
                            <p>Database of movies and series</p>
                        </div>
                    </div>
                </section>

                <section className="about-section">
                    <h2>Educational Purpose</h2>
                    <p>
                        This project was created for educational purposes to demonstrate
                        fundamental React Router concepts, including:
                    </p>
                    <ul>
                        <li>Route configuration</li>
                        <li>Navigation between pages</li>
                        <li>Dynamic route parameters</li>
                        <li>Link and NavLink components</li>
                        <li>useParams hook</li>
                        <li>Fetching data from external APIs</li>
                    </ul>
                </section>

                <section className="about-section">
                    <h2>Credits</h2>
                    <p>
                        Movie and series data is provided by{' '}
                        <a
                            href="https://devsapihub.com/docs/api-movies"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="external-link"
                        >
                            DevsAPI Hub Movies API
                        </a>
                    </p>
                    <p className="disclaimer">
                        This product uses the DevsAPI Hub Movies API but is not endorsed or certified by DevsAPI Hub.
                    </p>
                </section>
            </div>
        </div>
    )
}