/* Todos los textos de la web, en español y en inglés: tx('español', 'english'). El idioma sale del <html lang> de cada página
   (la portada es / y la inglesa /en/). De cada sección se usa: n (título) y todo (el contenido al abrirse). */
const EN = document.documentElement.lang === 'en', tx = (es, en) => EN ? en : es;
const A = '/assets/', DOC = '/documentos/';
const CV_ES = DOC + 'CV_Yago_Iglesias_Diaz.pdf', CV_EN = DOC + 'CV_Yago_Iglesias_Diaz_en.pdf';
/* los dos currículums, primero el del idioma de la página: [enlace, 'Español', 'Descargar en español'] */
const CVS = EN ? [[CV_EN, 'English', 'Download in English'], [CV_ES, 'Spanish', 'Download in Spanish']] : [[CV_ES, 'Español', 'Descargar en español'], [CV_EN, 'Inglés', 'Descargar en inglés']];
const MAIL = 'yago.igle@gmail.com';
const ext = (t, u) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const go = (t, a) => `<button class="go" data-go="${a}">${t}</button>`;
const gh = r => [tx('Código', 'Code'), 'https://github.com/yagoid/' + r];
/* enlace a la misma página en el otro idioma; comun.js le añade la sección abierta */
const IDIOMA = tx('<a class="idioma" href="/en/" hreflang="en" lang="en">English</a>', '<a class="idioma" href="/" hreflang="es" lang="es">Español</a>');

/* Instaladores de NoteFlow descargados, sumando todas las versiones (sin los ficheros de actualización). Al cargar se pide a GitHub
   el número de hoy; si no contesta se queda este, contado el 23-12-2026. Se guarda seis horas para no repetir la petición. */
const DESCARGAS = 499;
async function cuentaDescargas() {
  const pinta = n => { if (n >= DESCARGAS) document.querySelectorAll('[data-descargas]').forEach(e => e.textContent = n.toLocaleString(tx('es', 'en'))); };
  try { const g = JSON.parse(localStorage.getItem('descargas')); if (g && Date.now() - g.t < 216e5) return pinta(g.n); } catch { }
  try {
    let n = 0; for (let k = 1, l; k < 9 && (!l || l.length === 100); k++) { const r = await fetch('https://api.github.com/repos/yagoid/noteflow/releases?per_page=100&page=' + k); if (!r.ok) return; l = await r.json(); for (const v of l) for (const a of v.assets) if (/\.(exe|dmg|AppImage|deb|rpm|msi)$/.test(a.name)) n += a.download_count; }
    pinta(n); try { localStorage.setItem('descargas', JSON.stringify({ n, t: Date.now() })); } catch { }
  } catch { }
}

const SOLO = tx('Producto, diseño y código, en solitario', 'Product, design and code, on my own'), VER = tx('Ver la web', 'Visit the site');
const PROYECTOS = [
  { id: 'noteflow', n: 'NoteFlow', f: tx('Notas para desarrolladores, sin soltar el teclado', 'Notes for developers, hands on the keyboard'), img: 'noteflow-video.webp', vid: 'noteflow.mp4', w: 760, h: 486, ano: '2025 – 2026',
    t: tx('Una aplicación de notas para Windows, Linux y macOS. Cada nota se divide en secciones y dentro caben tableros kanban, diagramas, tareas con fecha y notas adhesivas flotantes.',
      'A note-taking app for Windows, Linux and macOS. Each note is split into sections that can hold kanban boards, diagrams, tasks with due dates and floating sticky notes.'),
    t2: tx('Tiene una capa de IA opcional: busca por significado sin conexión, dibuja un grafo 3D de lo que sabes y responde citando tus propias notas. Las tareas se pueden delegar en agentes como Claude Code o Codex, que van contando ahí mismo cómo van.',
      'It has an optional AI layer: it searches by meaning offline, draws a 3D graph of what you know and answers by quoting your own notes. Tasks can be handed to agents such as Claude Code or Codex, which report their progress right there.'),
    tec: 'Electron, React, TypeScript, Node, sqlite-vec', rol: SOLO, mas: [tx('Descargas', 'Downloads'), `<span data-descargas>${DESCARGAS}</span>${tx(', sumando todas las versiones', ', across all versions')}`],
    l: [[VER, 'https://yagoidz.dev/noteflow/'], [tx('Descargar', 'Download'), 'https://github.com/yagoid/noteflow/releases/latest'], gh('noteflow')] },
  { id: 'keychain', n: 'Keychain', f: tx('Un gestor de contraseñas sobre una blockchain propia', 'A password manager on a blockchain of its own'), img: 'keychain.webp', w: 1440, h: 882, ano: '2024',
    t: tx('Mi trabajo de fin de grado. Guarda las contraseñas en una blockchain privada que escribí desde cero, así que no hay un único sitio que pueda fallar.',
      'My bachelor’s thesis. It stores passwords on a private blockchain I wrote from scratch, so there is no single point of failure.'),
    t2: tx('Hice la cadena, el servidor y la web, y lo dejé todo documentado: la memoria completa está disponible para leer.',
      'I built the chain, the server and the website, and documented all of it: the full thesis is available to read, in Spanish.'),
    tec: 'React, Flask, Python, Firebase, AES-256, PBKDF2', rol: tx('Arquitectura y desarrollo completo', 'Architecture and full development'), mas: [tx('Memoria', 'Thesis'), tx('106 páginas', '106 pages')],
    dentro: [
      ['arquitectura', 1312, 763, tx('La arquitectura', 'The architecture'), tx('La web habla con un servidor en Python y Flask. Las cuentas van en una base de datos aparte y las contraseñas, siempre cifradas, en los nodos de la blockchain.',
        'The website talks to a Python and Flask server. Accounts live in a separate database, and passwords, always encrypted, in the blockchain nodes.')],
      ['flujo', 1158, 1166, tx('Del navegador al servidor', 'From browser to server'), tx('El navegador cifra la contraseña y convierte en hash el usuario y la plataforma antes de enviar nada. El servidor solo busca bloques o añade uno nuevo, y lo que devuelve se descifra otra vez en el navegador.',
        'The browser encrypts the password and hashes the user and the platform before sending anything. The server only looks up blocks or adds a new one, and what it returns is decrypted back in the browser.')],
      ['cifrado', 1066, 690, tx('Guardar una contraseña', 'Saving a password'), tx('Tu clave maestra pasa por PBKDF2 con un «salt» aleatorio y lo que sale cifra la contraseña con AES. Solo el resultado llega al bloque. La clave maestra no se guarda en ningún sitio.',
        'Your master key goes through PBKDF2 with a random salt, and the output encrypts the password with AES. Only the result reaches the block. The master key is never stored anywhere.')],
      ['descifrado', 1146, 593, tx('Recuperarla', 'Getting it back'), tx('El camino inverso: se busca el bloque, se vuelve a derivar la clave y se descifra. Sin la clave maestra, lo que hay en la cadena no se puede leer.',
        'The same path in reverse: find the block, derive the key again and decrypt. Without the master key, what is on the chain cannot be read.')],
      ['cadena', 1231, 335, tx('La cadena', 'The chain'), tx('Cada bloque guarda el hash del anterior, así que tocar uno rompe todos los que vienen detrás. Para añadir uno hay que resolver antes una prueba de trabajo.',
        'Each block keeps the hash of the previous one, so changing one breaks every block after it. Adding a new one means solving a proof of work first.')],
      ['nodos', 1039, 792, tx('Los nodos', 'The nodes'), tx('Todos tienen una copia completa. Si alguno se queda atrás, adopta la cadena más larga de la red, y si uno cae los demás siguen.',
        'They all hold a full copy. If one falls behind it adopts the longest chain on the network, and if one goes down the others carry on.')]],
    l: [[tx('Abrir la aplicación', 'Open the app'), 'https://yagoidz.dev/keychain/'], [tx('Leer la memoria', 'Read the thesis'), DOC + 'Memoria%20TFG%20Keychain.pdf'], gh('Keychain')] },
  { id: 'watchdog', n: 'Watchdog', f: tx('Vigila Windows y avisa de lo que no encaja', 'Watches Windows and flags what looks off'), img: 'watchdog-video.webp', vid: 'watchdog.mp4', w: 900, h: 526, ano: '2026',
    t: tx('Una herramienta de seguridad que observa lo que pasa en el sistema en tiempo real y señala los comportamientos sospechosos.',
      'A security tool that watches what happens on the system in real time and points out suspicious behaviour.'),
    t2: tx('No usa firmas ni listas externas: tiene 13 detectores que aprenden qué es normal en tu equipo mientras funciona. Se maneja desde la terminal y también puede quedarse en segundo plano como servicio.',
      'It uses no signatures or external lists: it has 13 detectors that learn what is normal on your machine as it runs. You use it from the terminal, and it can also stay in the background as a service.'),
    tec: 'Rust, Windows ETW, Authenticode', rol: SOLO,
    l: [[VER, 'https://yagoidz.dev/watchdog/'], gh('watchdog')] },
];
const MAS = [
  { id: 'easytable', n: 'EasyTable', img: 'easytable.webp', w: 900, h: 600, tec: 'C++, ESP32, IoT',
    t: tx('Reservas de restaurante con sensores en el local. Eliges mesa sabiendo la calidad del aire, el ruido y la temperatura que hay en ese momento.',
      'Restaurant bookings with sensors on site. You choose a table knowing the air quality, noise and temperature there right now.'), l: [gh('EasyTable')] },
  { id: 'meraki', n: 'Meraki', img: 'meraki.webp', w: 692, h: 374, tec: 'Java, Android, Firebase, Maps',
    t: tx('Una aplicación de Android para dar vida al comercio de barrio: encuentra las tiendas que tienes cerca y enseña su catálogo.',
      'An Android app to bring life to neighbourhood shops: it finds the ones near you and shows their catalogue.'), l: [gh('Meraki')] },
  { id: 'octans', n: 'Octans NFTs', img: 'octans.webp', w: 1440, h: 736, tec: 'Ethereum, React, Solidity',
    t: tx('Una aplicación para crear y comerciar con NFTs sobre Ethereum, con los contratos en Solidity y la conexión con Metamask.',
      'An app to create and trade NFTs on Ethereum, with the contracts in Solidity and a Metamask connection.'), l: [gh('octansNFTs')] },
  { id: 'nutrilog', n: 'NutriLog', img: 'nutrilog.webp', w: 1440, h: 790, tec: 'Angular, Flask, TypeScript',
    t: tx('Le das una receta de YouTube y te dice qué lleva. Lee la transcripción y los comentarios del vídeo y calcula el contenido nutricional.',
      'Give it a YouTube recipe and it tells you what is in it. It reads the video’s transcript and comments and works out the nutritional content.'), l: [gh('NutriLog')] },
  { id: 'ml', n: 'Machine Learning', tec: 'Python, Jupyter, Kaggle',
    t: tx('Modelos que predicen la insuficiencia cardíaca a partir de conjuntos grandes de datos clínicos, con Python y scikit-learn.',
      'Models that predict heart failure from large clinical datasets, with Python and scikit-learn.'), l: [gh('MachineLearning')] },
  { id: 'compilador', n: tx('Compilador de Python', 'Python compiler'), tec: tx('C, ensamblador, Yacc', 'C, assembly, Yacc'),
    t: tx('Un compilador que funciona para una parte de Python, con su análisis léxico, sintáctico y semántico.',
      'A working compiler for a subset of Python, with its lexical, syntactic and semantic analysis.'), l: [gh('compilador-python')] },
  { id: 'contratos', n: 'Smart Contracts', tec: 'Solidity, Ethereum',
    t: tx('Una colección de contratos auditables, desplegados en redes de prueba, para practicar patrones de diseño seguros.',
      'A collection of auditable contracts, deployed on test networks, to practise secure design patterns.'), l: [gh('smart-contracts')] },
  { id: 'safejail', n: 'SafeJail', tec: tx('Java, Eclipse, bases de datos', 'Java, Eclipse, databases'),
    t: tx('Un sistema de seguridad para centros penitenciarios, con identificación biométrica y control de accesos.',
      'A security system for prisons, with biometric identification and access control.'), l: [gh('SafeJail')] },
];
/* nombres cortos para las ranuras de la portada */
const CORTOS = { octans: 'Octans', ml: tx('Modelos ML', 'ML models'), compilador: tx('Compilador', 'Compiler'), contratos: tx('Contratos', 'Contracts') };

const SIN_MOVER = matchMedia('(prefers-reduced-motion: reduce)').matches, DENTRO = tx('Cómo funciona por dentro', 'How it works inside');
const media = p => p.vid ? `<video src="${A + p.vid}" poster="${A + p.img}" width="${p.w}" height="${p.h}" aria-label="${tx(`Vídeo de ${p.n} en uso`, `Video of ${p.n} in use`)}" muted loop playsinline preload="none"${SIN_MOVER ? ' controls' : ''}></video>`
  : p.img ? `<img src="${A + p.img}" width="${p.w}" height="${p.h}" alt="${tx('Captura de ' + p.n, p.n + ' screenshot')}" loading="lazy">` : '';
const diagrama = (p, [f, w, h, n, t]) => `<figure><figcaption><h4>${n}</h4><p>${t}</p></figcaption><button data-amplia aria-label="${tx('Ampliar el diagrama: ', 'Enlarge the diagram: ') + n}"><img src="${A}${p.id}-${f}.webp" width="${w}" height="${h}" alt="${tx('Diagrama', 'Diagram')}. ${n}: ${t}" loading="lazy"></button></figure>`;
const ficha = p => `<article class="ficha" data-sub="${p.id}">
  ${media(p)}
  <div class="txt"><p class="grande">${p.t}</p>${p.t2 ? `<p>${p.t2}</p>` : ''}${p.dentro ? `<p><button class="go" data-baja>${DENTRO}</button></p>` : ''}</div>
  <div class="lado"><dl>${p.ano ? `<dt>${tx('Cuándo', 'When')}</dt><dd>${p.ano}</dd>` : ''}<dt>${tx('Con qué', 'Built with')}</dt><dd>${p.tec}</dd>${p.rol ? `<dt>${tx('Mi parte', 'My part')}</dt><dd>${p.rol}</dd>` : ''}${p.mas ? `<dt>${p.mas[0]}</dt><dd>${p.mas[1]}</dd>` : ''}</dl>
  <p class="links">${p.l.map(l => ext(...l)).join('')}</p></div>${p.dentro ? `
  <section class="dentro"><h3>${DENTRO}</h3>${EN ? '<p>The diagrams come straight from my thesis, so their labels are in Spanish.</p>' : ''}${p.dentro.map(d => diagrama(p, d)).join('')}</section>` : ''}</article>`;
const selector = (sec, items) => `<div class="pick"><ul>${items.map(p => `<li><button data-go="${sec}/${p.id}" data-pick="${p.id}">${p.n}</button></li>`).join('')}</ul><div class="fichas">${items.map(ficha).join('')}</div></div>`;
const lista = l => `<ul class="pun">${l.map(x => `<li>${x}</li>`).join('')}</ul>`, tabla = l => `<dl>${l.map(x => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl>`;
const MOVILES = tx('Aplicaciones móviles en i2A', 'Mobile apps at i2A');

const SECCIONES = [
  { id: 'sobre', n: tx('Sobre mí', 'About me'),
    todo: `<div class="sobre"><div>${tx(`
      <p class="grande">Hola, soy Yago. Estudié un grado superior de desarrollo de aplicaciones, después Ingeniería Informática, y desde 2023 trabajo de ello.</p>
      <p>He pasado por interfaces, servidores, aplicaciones para iOS y Android, visión artificial y blockchain. Cada proyecto me ha servido para aprender algo que no sabía.</p>
      <p>Me gustan los que resuelven un problema difícil y se notan fuera de la pantalla.</p>
      <p>Ahora estoy en Indra, con sistemas de transporte, y sigo sacando versiones de ${go('NoteFlow', 'proyectos/noteflow')} y ${go('Watchdog', 'proyectos/watchdog')}.</p>`, `
      <p class="grande">Hi, I’m Yago. I trained in application development, then took a degree in Computer Engineering, and I have been working in the field since 2023.</p>
      <p>I have worked on interfaces, servers, iOS and Android apps, computer vision and blockchain. Every project has taught me something I didn’t know.</p>
      <p>I like the ones that solve a hard problem and make a difference beyond the screen.</p>
      <p>I’m now at Indra, working on transport systems, and I keep releasing new versions of ${go('NoteFlow', 'proyectos/noteflow')} and ${go('Watchdog', 'proyectos/watchdog')}.</p>`)}
      </div></div>` },
  { id: 'trabajo', n: tx('Trabajo', 'Work'),
    todo: `<div class="cols c2"><article><h3>Indra</h3><p class="meta">${tx('Ingeniero de software, de mayo de 2025 a hoy', 'Software engineer, May 2025 to today')}</p>
      <p class="grande">${tx('Un sistema de visión artificial, hecho desde cero, que vigila las carreteras junto con un radar.', 'A computer vision system, built from scratch, that monitors roads together with a radar.')}</p>
      ${lista(tx(['Entreno el modelo, desarrollo el backend y lo dejo funcionando en Linux.', 'Diseño sistemas de transporte críticos, que tienen que aguantar aunque algo falle.', 'Trabajo en un equipo ágil con gente de varias disciplinas.'],
        ['I train the model, develop the backend and get it running on Linux.', 'I design critical transport systems that have to hold up even when something fails.', 'I work in an agile team with people from several disciplines.']))}
      <p class="tec">${tx('Python, visión artificial, IA, Docker, Linux', 'Python, computer vision, AI, Docker, Linux')}</p></article>
      <article><h3>i2A Proyectos</h3><p class="meta">${tx('Frontend, de julio de 2023 a mayo de 2025', 'Frontend, July 2023 to May 2025')}</p>
      <p class="grande">${tx('Pasé a tecnología actual las aplicaciones móviles de la empresa, en iOS y en Android.', 'I moved the company’s mobile apps to current technology, on both iOS and Android.')}</p>
      ${lista(tx(['Migré las pantallas más importantes para que fueran fáciles de mantener.', 'Rediseñé la experiencia completa, con una navegación más clara.', 'Afiné el rendimiento para que fuera fluido también en móviles modestos.'],
        ['I migrated the most important screens so they were easy to maintain.', 'I redesigned the whole experience, with clearer navigation.', 'I tuned performance so it ran smoothly on modest phones too.']))}
      <p class="tec">Swift, SwiftUI, Kotlin, Jetpack Compose</p></article></div>` },
  { id: 'proyectos', n: tx('Proyectos', 'Projects'), todo: selector('proyectos', PROYECTOS) },
  { id: 'mas', n: tx('Más proyectos', 'More projects'), todo: selector('mas', MAS) },
  { id: 'estudios', n: tx('Estudios', 'Education'),
    todo: `<div class="cols c3">${tx(`<article><h3>Ingeniería Informática</h3><p class="meta">Universidad Europea, 2020 – 2024</p>
      <p>Una carrera muy práctica, con un proyecto grande cada año, de la idea a la entrega.</p>
      <p>Algoritmia, estructuras de datos, ciberseguridad, inteligencia artificial y sistemas distribuidos.</p>
      <p>La terminé con ${go('Keychain', 'proyectos/keychain')}, mi trabajo de fin de grado.</p></article>
      <article><h3>Desarrollo de Aplicaciones Multiplataforma</h3><p class="meta">Universidad Europea, 2018 – 2020</p>
      <p>El grado superior donde empezó todo: móvil, web completa y administración de Linux.</p>
      <p>Mi trabajo final fue una aplicación para consultar las tiendas que tienes cerca, ${go('Meraki', 'mas/meraki')}.</p></article>
      <article><h3>Por mi cuenta</h3><p class="meta">Más de 65 horas en Udemy y Mastermind</p>`, `<article><h3>Computer Engineering</h3><p class="meta">Universidad Europea, 2020 – 2024</p>
      <p>A very hands-on degree, with one large project every year, from idea to delivery.</p>
      <p>Algorithms, data structures, cybersecurity, artificial intelligence and distributed systems.</p>
      <p>I finished it with ${go('Keychain', 'proyectos/keychain')}, my bachelor’s thesis.</p></article>
      <article><h3>Multiplatform Application Development</h3><p class="meta">Universidad Europea, 2018 – 2020</p>
      <p>The higher vocational diploma where it all began: mobile, full-stack web and Linux administration.</p>
      <p>My final project was an app to browse the shops near you, ${go('Meraki', 'mas/meraki')}.</p></article>
      <article><h3>On my own</h3><p class="meta">More than 65 hours on Udemy and Mastermind</p>`)}
      ${lista(tx(['Código limpio', 'Blockchain y contratos con Solidity', 'Seguridad informática y hacking ético', 'Linux avanzado y Python avanzado', 'Mercados financieros y trading algorítmico'],
        ['Clean code', 'Blockchain and contracts with Solidity', 'Computer security and ethical hacking', 'Advanced Linux and advanced Python', 'Financial markets and algorithmic trading']))}</article></div>` },
  { id: 'tecnologias', n: tx('Tecnologías', 'Technologies'),
    todo: `<div class="cols c2 usos">${tabla(tx([['Python', 'Indra, Keychain, NutriLog y Machine Learning'], ['TypeScript y JavaScript', 'NoteFlow, NutriLog, Keychain y Octans'], ['Swift y Kotlin', MOVILES], ['Rust', 'Watchdog'], ['C y C++', 'EasyTable y el compilador'], ['Java', 'Meraki y SafeJail'], ['Solidity', 'Octans y Smart Contracts']],
      [['Python', 'Indra, Keychain, NutriLog and Machine Learning'], ['TypeScript and JavaScript', 'NoteFlow, NutriLog, Keychain and Octans'], ['Swift and Kotlin', MOVILES], ['Rust', 'Watchdog'], ['C and C++', 'EasyTable and the compiler'], ['Java', 'Meraki and SafeJail'], ['Solidity', 'Octans and Smart Contracts']]))}
      ${tabla(tx([['React', 'NoteFlow, Keychain y Octans'], ['Flask', 'Keychain y NutriLog'], ['Electron', 'NoteFlow'], ['SwiftUI y Compose', MOVILES], ['Visión artificial', 'Indra'], ['Docker y Linux', 'Indra'], ['También he usado', 'SQL, NoSQL, Spring Boot, Laravel, Hadoop y Spark']],
      [['React', 'NoteFlow, Keychain and Octans'], ['Flask', 'Keychain and NutriLog'], ['Electron', 'NoteFlow'], ['SwiftUI and Compose', MOVILES], ['Computer vision', 'Indra'], ['Docker and Linux', 'Indra'], ['I have also used', 'SQL, NoSQL, Spring Boot, Laravel, Hadoop and Spark']]))}</div>` },
  { id: 'cv', n: tx('Currículum', 'Résumé'),
    todo: `<div class="cv"><p class="enorme">${tx('Si prefieres leerlo con calma, aquí lo tienes en PDF.', 'If you’d rather take your time with it, here it is as a PDF.')}</p>
      <p class="links botones">${CVS.map(c => `<a href="${c[0]}" download>${c[2]}</a>`).join('')}</p>
      <p>${tx('Dentro están la experiencia, los estudios, los cursos y las tecnologías, ordenados para imprimir o enviar.', 'It covers my experience, education, courses and technologies, laid out to print or send.')}</p></div>` },
  { id: 'contacto', n: tx('Contacto', 'Contact'),
    todo: `<div class="cv"><p class="enorme"><a href="mailto:${MAIL}">${MAIL}</a></p>
      <p class="grande">${tx('Para una oportunidad, una duda técnica o simplemente saludar. Haré todo lo posible por contestarte.', 'For an opportunity, a technical question or just to say hello. I’ll do my best to get back to you.')}</p>
      <p class="links botones"><button data-copia="${MAIL}">${tx('Copiar el correo', 'Copy the email')}</button>${ext('GitHub', 'https://github.com/yagoid')}${ext('LinkedIn', 'https://www.linkedin.com/in/yago-iglesias-d%C3%ADaz-4441b6198')}</p></div>` },
];
