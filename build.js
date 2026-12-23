const fs = require('fs');
const path = require('path');
const { marpCli } = require('@marp-team/marp-cli');

/*
 * Le thème Marp "geodata-paris" est fourni par la dépendance @mborne/marp-themes
 * (voir marp.config.js).
 */

const SRC_DIR = path.resolve(__dirname, 'src/slides');
const PUBLIC_DIR = path.resolve(__dirname, 'public');

/*
 * Anciennes URL (avant le passage aux sous-dossiers) : "origines.html#12" -> "origines/#12"
 */
const DECKS = ['origines', 'principes', 'vm', 'conteneurs', 'kubernetes', 'cloud'];

function redirection(deck) {
    return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>Redirection vers ${deck}/</title>
<link rel="canonical" href="${deck}/">
<meta http-equiv="refresh" content="0; url=${deck}/">
<script>location.replace('${deck}/' + location.hash);</script>
</head>
<body><p><a href="${deck}/">${deck}/</a></p></body>
</html>
`;
}

async function build() {
    console.log('rm -rf public...');
    fs.rmSync(PUBLIC_DIR, { recursive: true, force: true });

    console.log('src/slides/*.md -> public/*.html (marp)...');
    const status = await marpCli(['--config-file', path.resolve(__dirname, 'marp.config.js')]);
    if (status !== 0) {
        throw new Error(`marp a échoué (code ${status})`);
    }

    console.log('copie des ressources statiques (img, schema)...');
    for (const dir of ['img', 'schema']) {
        fs.cpSync(path.join(SRC_DIR, dir), path.join(PUBLIC_DIR, dir), { recursive: true });
    }

    console.log('pages de redirection (<deck>.html -> <deck>/)...');
    for (const deck of DECKS) {
        fs.writeFileSync(path.join(PUBLIC_DIR, `${deck}.html`), redirection(deck));
    }
}

build().catch((err) => {
    console.error(err);
    process.exit(1);
});
