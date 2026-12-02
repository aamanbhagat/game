import { allGames, liveHubs, hubUrl } from '../lib/catalog';
import { abs } from '../lib/seo';
import { site } from '../site.config';

export const GET = async () => {
  const games = await allGames();
  const hubs = await liveHubs();
  const lines = [
    `# ${site.name}`,
    '',
    `> A small, hand-picked collection of free browser games. Every game was played by a person before it was added. No ads before play, no accounts, no cookies.`,
    '',
    '## Pages',
    `- [How we pick games](${abs('/about/curation/')}): the five promises, gates and scoring rubric`,
    `- [All games A–Z](${abs('/games/')})`,
    ...hubs.map((h) => `- [${h.label} games](${abs(hubUrl(h.genre))})`),
    '',
    '## Games',
    ...games.map((g) => `- [${g.data.title}](${abs(`/games/${g.id}/`)}): ${g.data.hook}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
