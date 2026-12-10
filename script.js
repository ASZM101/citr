/*** HEADER ***/

if (document.querySelector('header')) {
    document.querySelector('header').innerHTML = `
        <nav>
            <a href="index.html"><button title="Explore the 7 artifacts">Exhibit Hall</button></a>
            <a href="literary-archive.html"><button title="Initial project plan">Literary Archive</button></a>
            <a href="reflection-wing.html"><button title="Answers to reflection questions">Reflection Wing</button></a>
        </nav>
    `;
};