/* Umgezogene Detailseiten: die alte Adresse leitet auf die neue weiter (Notizblock, 2026-12-31). Sie steht nicht in der Sitemap und nirgends verlinkt.
 * Eine Adresse, die Google und alte Links kennen, darf keine 404 werden. */
export const UMGEZOGEN = { "eigen-kuechenzettel": "eigen-notizblock" };
export const weiterleitung = (neu, name, basis) => `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${name}</title>
<meta name="robots" content="noindex, follow">
<link rel="canonical" href="${basis}/apps/${neu}/">
<meta http-equiv="refresh" content="0; url=../${neu}/">
</head>
<body><p><a href="../${neu}/">Weiter zu ${name}</a></p></body>
</html>
`;
