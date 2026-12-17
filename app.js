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
const Resume = () => { const resumeUrl = "https://drive.google.com/uc?export=download&id=1botocWra60YxQvDDklT75ayXgrf5CntY"; return <div className="page-content"><div className="content-wrapper"><h1 className="page-title resume-title">Resume</h1><div className="card resume-card"><p className="resume-text">You can download my latest resume here:</p><a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="download-button">Download Resume</a></div></div></div>; };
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
                    (round.type !== undefined && !['Home', 'Away'].includes(round.type)) ||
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
            <div className="info-section"><h2>Recent rounds</h2><p>Rounds are updated manually and are not connected to GHIN or 18Birdies.</p></div>
            {error ? <p className="golf-error" role="alert">{error}</p> : rounds === null ? <p className="golf-message" role="status">Loading rounds…</p> : rounds.length === 0 ? <p className="golf-message">No rounds have been added yet.</p> :
                <ul className="golf-rounds">{rounds.map((round, index) => <li key={index}><div><strong>{round.course}</strong><span>{round.date}</span></div><strong>{round.score} strokes{round.holes ? ` · ${round.holes} holes` : ''}{round.type ? ` · ${round.type}` : ''}</strong>{round.notes && <p>{round.notes}</p>}</li>)}</ul>}
        </div>
    </div></div>;
};
const Random = () => {
 const tournaments = [
 {id:1,name:'2026 Grand Challenge IV',date:'Jan 8, 2026',placement:'940/1385',notes:"This was rough, I used a choice specs flutter mane and didn't really know how to use any other win condition"},
 {id:2,name:'Tabletop Village VGC League Challenge',date:'Jan 24, 2026',placement:'5/6',notes:'I went 1-2, and realized that I would need to learn how to play against double genie'},
 {id:3,name:"VGC Winter League Cup @ Shane's",date:'Feb 14, 2026',placement:'3/8',notes:'In my first League Cup, I went 2-1 and only lost to the winner. I still lost to double genie, but am gaining confidence'},
 {id:4,name:"February VGC League Challenge @ Shane's",date:'Feb 14, 2026',placement:'4/5',notes:'I was in a 4-way tie, losing to Qi again. I discovered that I always need to play with confidence'},
 {id:5,name:'2026 Grand Challenge V',date:'Feb 22, 2026',placement:'Goal: top 500',notes:'I recently figured out how to use Ogerpon, and added speed to it and Rillaboom. I hope to have a better time this GC'},
 {id:6,name:'Tabletop Village VGC February League Challenge',date:'Feb 21, 2026',placement:'3/4',notes:'Today, I learned the hard way that I need to pay attention. I would have gotten 2nd if I had not used high horsepower on a Tera Fairy Raging Bolt'},
 {id:7,name:'Tabletop Village VGC Q1 - League Cup',date:'Feb 21, 2026',placement:'3/14',notes:'Today, I played someone who went 7-1 in a regional first round, with trick room Torkoal + Indeedee. Then, I played an assault vest Raging Bolt Balance and finally an Ursaluna plus Dondozo team'}
 ];
 return <div className="page-content"><div className="content-wrapper"><h1 className="page-title">Random</h1><div className="random-cell"><h2>Books I've Read Lately</h2><ul className="book-list"><li>"Rose Code" - Kate Quinn</li><li>"The Pelican Brief" - John Grisham</li><li>"English Assassin" - Daniel Silva</li><li>"On the Hippie Trail" - Rick Steves</li><li>"A Court of Thorns and Roses" - Sarah J Maas</li><li>"A Court of Mist and Fury" - Sarah J. Maas</li><li>"A Court of Wings and Ruin" - Sarah J. Maas</li><li>"Along Came a Spider" - James Patterson</li><li>"The Enemy" - Lee Child</li></ul></div><div className="random-cell"><h2>2026 Pokémon VGC Seattle Regional Team</h2><p>I am looking forward to competing in this event!</p><p>As a warmup, I have competed in these events:</p><div className="tournament-list">{tournaments.map(t=><div key={t.id} className="tournament-item"><div className="tournament-header"><div className="tournament-title">{t.name} <span className="tournament-date">— {t.date}</span></div></div><div className="tournament-forms"><div className="tournament-label">Placement: {t.placement}</div><div className="tournament-notes">{t.notes}</div></div></div>)}</div><div className="pokemon-images"><img src="727-0.png" alt="Pokemon 1" className="img-pokemon"/><img src="812-0.png" alt="Pokemon 2" className="img-pokemon"/><img src="892-1.png" alt="Pokemon 3" className="img-pokemon"/><img src="987-0.png" alt="Pokemon 4" className="img-pokemon"/><img src="250px-1021Raging_Bolt.png" alt="Pokemon 5" className="img-pokemon"/><img src="600px-1017Ogerpon-Hearthflame_Mask.png" alt="Pokemon 6" className="img-pokemon"/></div><p style={{marginTop:'1rem'}}><a className="download-button" href="vgc/">Open Pokemon Tournaments →</a></p></div><div className="random-cell"><h2>Dishes I've Made Lately</h2><p>Here are some dishes I’ve been cooking recently:</p><div className="dish-images">...under construction</div></div></div></div>;
};
const App = () => {
 const [activeTab,setActiveTab] = useState('about');
 return <div className="app"><nav className="navbar"><div className="nav-container"><div className="logo">Evan Waite</div><div className="nav-tabs"><button className={`nav-tab ${activeTab==='about'?'active':''}`} onClick={()=>setActiveTab('about')}>About Me</button><button className={`nav-tab ${activeTab==='resume'?'active':''}`} onClick={()=>setActiveTab('resume')}>Resume</button><button className={`nav-tab ${activeTab==='random'?'active':''}`} onClick={()=>setActiveTab('random')}>Random</button><button className={`nav-tab ${activeTab==='golf'?'active':''}`} onClick={()=>setActiveTab('golf')}>Golf</button><a className="nav-tab" href="vgc/">Pokemon Tournaments</a></div></div></nav><main className="main-content">{activeTab==='about'&&<AboutMe/>}{activeTab==='resume'&&<Resume/>}{activeTab==='random'&&<Random/>}{activeTab==='golf'&&<Golf/>}</main></div>;
};
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
