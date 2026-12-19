const { useEffect, useState } = React;

//====================
// About Me Page Component
//====================
const AboutMe = () => {
    return (
        <div className="page-content">
            <div className="content-wrapper">
                <h1 className="page-title">About Me</h1>
                <div className="card">
                    <p className="intro-text">Hi! My name is Evan and I am a software developer, fitness enthusiast, and book enjoyer.</p>
                    <div className="info-section"><h2>Background</h2><p>I studied Computer Engineering at Northwestern University, and earned a Master's Degree in Computer Science from Northwestern before joining Amazon.</p></div>
                    <div className="info-section"><h2>Skills &amp; Interests</h2><ul className="skills-list"><li>Big Data Jobs</li><li>AWS</li><li>Strands Agents and Workflows Orchestrated by AI Agents</li><li>Sustainable Software Development Practices</li></ul></div>
                </div>
            </div>
        </div>
    );
};
const Resume = () => <div className="page-content"><div className="content-wrapper"><h1 className="page-title resume-title">Resume</h1><div className="card resume-card"><p className="resume-text">You can download my latest resume here:</p><a href="EvanWaiteResume.pdf" download="EvanWaiteResume.pdf" className="download-button">Download Resume</a></div></div></div>;
const Contact = () => <div className="page-content"><div className="content-wrapper"><h1 className="page-title">Contact Me</h1><div className="card"><p className="intro-text">Get in touch or find me online.</p><div className="contact-links"><a href="https://github.com/Evan63w"><span>GitHub</span><strong>github.com/Evan63w</strong></a><a href="https://www.linkedin.com/in/evanwaite/"><span>LinkedIn</span><strong>linkedin.com/in/evanwaite</strong></a><a href="mailto:evanmwaite@gmail.com"><span>Email</span><strong>evanmwaite@gmail.com</strong></a></div></div></div></div>;
const projects = [
    { name: 'Free Image Converter', category: 'Browser tool', description: 'Convert and resize images locally in your browser without uploading them to a server.', repo: 'free-image-converter', url: 'https://www.freeimageconverterfree.xyz/' },
    { name: 'GetItDone', category: 'AWS backend · In progress', description: 'A task and goal tracking backend built with AWS CDK, Cognito, DynamoDB, Lambda, and API Gateway.', repo: 'GetItDone' },
    { name: 'VGC Tracker', category: 'Pokemon · Tracker', description: 'Track Pokemon VGC tournament results, Championship Points, and upcoming events.', repo: 'vgc-tracker', tab: 'pokemon' },
    { name: 'Pokemon Event Locator', category: 'Pokemon · Browser tool', description: 'Find nearby League Challenges and Cups by game, location, distance, and date.', repo: 'vgc-event-locator', tab: 'event-locator' },
    { name: 'Flexible Shield Lab', category: 'Research dashboard', description: 'Explore modeled photon transmission through candidate materials. For research screening only, not a safety assessment.', repo: 'radiationTester', url: 'https://evan63w.github.io/radiationTester/' }
];
const Projects = ({ onSelectTab }) => <div className="page-content"><div className="content-wrapper"><h1 className="page-title">Projects</h1><p className="projects-intro">A selection of things I’ve built, from practical tools to experiments.</p><div className="projects-grid">{projects.map(project => <article className="project-card" key={project.repo}><p className="project-category">{project.category}</p><h2>{project.name}</h2><p className="project-description">{project.description}</p><div className="project-links">{project.url && <a href={project.url}>Visit project ↗</a>}{project.tab && <button type="button" onClick={() => onSelectTab(project.tab)}>Open on this site ↗</button>}<a href={`https://github.com/Evan63w/${project.repo}`}>GitHub ↗</a></div></article>)}</div></div></div>;
const Golf = () => {
    const [rounds, setRounds] = useState(null);
    const [error, setError] = useState('');
    useEffect(() => {
        const controller = new AbortController();
        async function loadRounds() {
            try {
                const response = await fetch('golf-rounds.json', { cache: 'no-store', signal: controller.signal });
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                const data = await response.json();
                const validDate = value => {
                    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
                    const date = new Date(`${value}T00:00:00Z`);
                    return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
                };
                if (!Array.isArray(data) || data.some(round =>
                    !round || typeof round.course !== 'string' || !round.course.trim() ||
                    !validDate(round.date) ||
                    !Number.isSafeInteger(round.score) || round.score < 1 ||
                    (round.holes !== undefined && ![9, 18].includes(round.holes)) ||
                    (round.differential !== undefined && !Number.isFinite(round.differential)) ||
                    (round.inactiveSeason !== undefined && typeof round.inactiveSeason !== 'boolean') ||
                    (round.notes !== undefined && typeof round.notes !== 'string'))) {
                    throw new Error('Invalid golf round data');
                }
                setRounds([...data].sort((a, b) => b.date.localeCompare(a.date)));
            } catch (err) {
                if (err.name !== 'AbortError') setError(`Could not load golf rounds: ${err.message}`);
            }
        }
        loadRounds();
        return () => controller.abort();
    }, []);
    return <div className="page-content"><div className="content-wrapper">
        <h1 className="page-title">Golf</h1>
        <div className="card">
            <div className="handicap-summary">
                <h2>Estimated handicap index</h2>
                <strong>{rounds !== null && estimateHandicap(rounds) !== null ? estimateHandicap(rounds).toFixed(1) : '—'}</strong>
                <p>{error ? 'Unable to calculate because rounds could not be loaded.' : rounds === null ? 'Loading rounds…' : estimateHandicap(rounds) === null ? 'At least 20 eligible rounds with differentials are needed for this estimate.' : 'Average of the lowest 8 differentials from the most recent 20 eligible rounds. Excludes inactive-season scores; GHIN adjustments and caps may change your official index.'}</p>
            </div>
            <div className="info-section"><h2>Recent rounds</h2></div>
            {error ? <p className="golf-error" role="alert">{error}</p> : rounds === null ? <p className="golf-message" role="status">Loading rounds…</p> : rounds.length === 0 ? <p className="golf-message">No rounds have been added yet.</p> :
                <ul className="golf-rounds">{rounds.map((round, index) => <li key={index}><div><strong>{round.course}</strong><span>{round.date}</span></div><strong>{round.score} strokes{round.holes ? ` · ${round.holes} holes` : ''}{round.differential !== undefined ? ` · Differential ${round.differential.toFixed(1)}` : ''}</strong>{round.notes && <p>{round.notes}</p>}</li>)}</ul>}
        </div>
    </div></div>;
};
const Random = () => {
 return <div className="page-content"><div className="content-wrapper"><h1 className="page-title">Random</h1><div className="random-cell"><h2>Books I've Read Lately</h2><ul className="book-list"><li>"Rose Code" - Kate Quinn</li><li>"The Pelican Brief" - John Grisham</li><li>"English Assassin" - Daniel Silva</li><li>"On the Hippie Trail" - Rick Steves</li><li>"A Court of Thorns and Roses" - Sarah J Maas</li><li>"A Court of Mist and Fury" - Sarah J. Maas</li><li>"A Court of Wings and Ruin" - Sarah J. Maas</li><li>"Along Came a Spider" - James Patterson</li><li>"The Enemy" - Lee Child</li></ul></div><div className="random-cell"><h2>Dishes I've Made Lately</h2><p>Here are some dishes I’ve been cooking recently:</p><ul className="book-list"><li>California Chicken</li><li>Kimichi Jjigae</li><li>Healthy Raising Cane's</li></ul></div></div></div>;
};
const PokemonTournaments = () => <iframe className="pokemon-embed" src="vgc/?embed=1" title="Pokemon tournaments tracker"></iframe>;
const PokemonEventLocator = () => <iframe className="pokemon-embed" src="event-locator/" title="Pokemon Event Locator" allow="geolocation"></iframe>;
const App = () => {
 const [activeTab,setActiveTab] = useState('about');
 return <div className="app"><nav className="navbar"><div className="nav-container"><div className="logo">Evan Waite</div><div className="nav-tabs"><button className={`nav-tab ${activeTab==='about'?'active':''}`} onClick={()=>setActiveTab('about')}>About Me</button><button className={`nav-tab ${activeTab==='resume'?'active':''}`} onClick={()=>setActiveTab('resume')}>Resume</button><button className={`nav-tab ${activeTab==='projects'?'active':''}`} onClick={()=>setActiveTab('projects')}>Projects</button><button className={`nav-tab ${activeTab==='random'?'active':''}`} onClick={()=>setActiveTab('random')}>Random</button><button className={`nav-tab ${activeTab==='golf'?'active':''}`} onClick={()=>setActiveTab('golf')}>Golf</button><button className={`nav-tab ${activeTab==='pokemon'?'active':''}`} onClick={()=>setActiveTab('pokemon')}>Pokemon</button><button className={`nav-tab ${activeTab==='event-locator'?'active':''}`} onClick={()=>setActiveTab('event-locator')}>Pokemon Event Locator</button><button className={`nav-tab ${activeTab==='contact'?'active':''}`} onClick={()=>setActiveTab('contact')}>Contact Me</button></div></div></nav><main className={`main-content${activeTab==='pokemon' || activeTab==='event-locator' ? ' main-content-embedded' : ''}`}>{activeTab==='about'&&<AboutMe/>}{activeTab==='resume'&&<Resume/>}{activeTab==='projects'&&<Projects onSelectTab={setActiveTab}/>}{activeTab==='random'&&<Random/>}{activeTab==='golf'&&<Golf/>}{activeTab==='pokemon'&&<PokemonTournaments/>}{activeTab==='event-locator'&&<PokemonEventLocator/>}{activeTab==='contact'&&<Contact/>}</main></div>;
};
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
