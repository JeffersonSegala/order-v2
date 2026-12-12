import React from 'react';
import Window from '../Window/Window';
import './style.css';

type KillFeedEntry = {
  victim: string;
  date: string;
  event: string;
  level: number;
  killers: string[];
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const TIME_ZONE_OFFSETS: Record<string, number> = { CET: 1, CEST: 2 };
const HOUR_IN_MILLISECONDS = 60 * 60 * 1000;

// Cole cada mensagem copiada do Tibia em uma linha.
const rawKillFeed = `
Monarca Gran Mestre Dec 12 2026, 06:21:38 CET	Annihilated at Level 1051 by Skon Elvizobeh, Vic Goldekz, Jooris Paladin, Mykakinho, Druid de dano, Rava Eternizah, Patch onk, Aventureiro Medroso, Duzyn Two, Ojapah, Tio Rene Bombasso, Sa Dio One, Killer Watz, Mattzinho, Scyzort, Mestre da Barganha, Lord Smak, Waguinho Riiko, Xi no and monk familiar of Monk Ferobra.
Kuarox Dec 12 2026, 05:57:43 CET	Crushed at Level 277 by Vic Goldekz, Jooris Paladin, Druid de dano, Patch onk, My Sun Shine, Aventureiro Medroso, Eduardo On Ferobra, Monk Ferobra, Wel Sic, Gansolino Mage, Amithot and Warborn Ricardo.
Pklizard Dec 12 2026, 05:42:57 CET	Crushed at Level 280 by Vic Goldekz, Jooris Paladin, Tenacious Druid, Patch onk, Aventureiro Medroso, Eduardo On Ferobra, Monk Ferobra, Wel Sic, Gansolino Mage and Warborn Ricardo.
Kuarox Dec 12 2026, 05:37:22 CET	Crushed at Level 277 by Vic Goldekz, Tenacious Druid, Patch onk, My Sun Shine, Aventureiro Medroso, Eduardo On Ferobra, Monk Ferobra, Wel Sic, Gansolino Mage, Amithot, Bugga Knight and Warborn Ricardo.
Pklizard Dec 12 2026, 05:26:57 CET	Crushed at Level 280 by Vic Goldekz, Tenacious Druid, Patch onk, Aventureiro Medroso, Monk Ferobra, Wel Sic, Pklizard, Gansolino Mage, Warborn Ricardo and fire elemental of Eduardo On Ferobra.
Pklizard Dec 12 2026, 05:03:17 CET	Crushed at Level 280 by Vic Goldekz, Aprocura, Jooris Paladin, Tenacious Druid, Chinelo de Mae, Patch onk, Eduardo On Ferobra, Zero Flecha, Hercules Souls, Wel Sic, Mattzinho, Warborn Ricardo and Ig Yo.
Mestre da Barganha Dec 11 2026, 03:19:57 CET	Eliminated at Level 844 by Knight Liithus, Mystdeath, Old Xeosnar, Rufus Carlsen, Chinelo de Mae, Lovel, Bepe Imortal, Fuuh Zerah, Ojapah, Quickbelly, Nico Paladinno, Dimmyziinn, Jair Supremo, Mestre da Barganha, Monarca Gran Mestre, Lidera Xolp and Waguinho Riiko.
Vesgo the mage Dec 11 2026, 03:06:53 CET	Crushed at Level 559 by Mystdeath, Old Xeosnar, Chinelo de Mae, Bepe Imortal, Fuuh Zerah, Ojapah, Dimmyziinn, Vesgo the mage, Metanic and flimsy lost soul.
Bom Jours Dec 10 2026, 19:02:10 CET	Slain at Level 273 by Mystdeath, Rufus Carlsen, Bepe Imortal, Rapphazzord, Bom Jours and Smiless.
Escova Eletrica Dec 10 2026, 05:34:27 CET	Slain at Level 333 by Mystdeath, Escova Eletrica, Bepe Imortal, Duzyn Two and Ojapah.
Cheid Odio Dec 10 2026, 03:48:31 CET	Slain at Level 460 by Knight Liithus, Mystdeath, Maron Martell, Rapphazzord and Volahar is Back.
Tempestrus Dec 10 2026, 03:48:18 CET Killed at Level 264 by Bepe Imortal, Menina Of Impera, Rapphazzord and Kamu Lindo.
Axicoon Dec 10 2026, 02:27:28 CET	Crushed at Level 640 by Knight Liithus, Mystdeath, Tarikzerah, Chinelo de Mae, Bepe Imortal, Healadino, Fuuh Zerah, Maron Martell, Ojapah, Quickbelly, Nico Paladinno and Volahar is Back.
Toyy Moleto Dec 10 2026, 02:24:11 CET	Eliminated at Level 842 by Sir Defer, Knight Liithus, Mystdeath, Tarikzerah, Chinelo de Mae, Bepe Imortal, Healadino, Fuuh Zerah, Maron Martell, Ojapah, Quickbelly, El Monaguillo, Nico Paladinno, Sa Dio One, Scyzort, Volahar is Back, Lord Smak and Lidera Xolp.
Justicceiro Dec 09 2026, 16:45:07 CET	Slain at Level 420 by Mystdeath, Bepe Imortal, Duzyn Two, Ojapah, Justicceiro and Monarca Gran Mestre.
Xolpic Dec 08 2026, 03:35:50 CET	Eliminated at Level 596 by Slowmotiom, Milovan, Don xito, Richard sapbe, Rito Lukkama, Distan Precisos, Capu Errepe, Sara Konnor, Xubilubiz, Duzyn Two, Masai Verherrlicht, Mon lafer, Sa Dio One, Caver nikola, Scyzort and San Tunazo.
Conner Wild Dec 07 2026, 15:11:11 CET	Killed at Level 539 by Bepe Imortal.
Conner Wild Dec 04 2026, 02:44:28 CET	Slain at Level 537 by Mystdeath, Royaladino, Bepe Imortal, Duzyn Two, Ojapah and Quickbelly.
Martur Sian Dec 04 2026, 02:44:08 CET	Slain at Level 440 by Mystdeath, Royaladino, Lovel, Bepe Imortal, Duzyn Two, Ojapah, Quickbelly and Volahar is Back.
Kinaahzzord Dec 04 2026, 00:21:17 CET	Eliminated at Level 554 by Tcheco II, Mystdeath, Freddyzin, Archimedes Arturiano, Tarikzerah, Rito Lukkama, Chinelo de Mae, Barbeiro maldito, Lovel, Bepe Imortal, Healadino, Duzyn Two, Ojapah, Pshyco Bruxo and Gui Supremo.
Xilenopro Dec 02 2026, 21:31:51 CET	Slain at Level 513 by Mystdeath, Archimedes Arturiano, Chinelo de Mae, Pachenkosz, Ojapah, Nico Paladinno and Volahar is Back.
Xilenopro Dec 02 2026, 20:53:34 CET	Crushed at Level 513 by Mystdeath, Archimedes Arturiano, Pachenkosz, Bepe Imortal, Xubilubiz, Ojapah, Nico Paladinno, Mago Gotico, Mattzinho and Smiless.
Conner Wild Dec 02 2026, 17:05:13 CET	Killed at Level 536 by Mystdeath, Bepe Imortal and Duzyn Two.
Toyy Moleto Nov 30 2026, 01:24:43 CET	Crushed at Level 839 by Mystdeath, Rocha Leidorush, Archimedes Arturiano, Royaladino, Lovel, Bepe Imortal, Fuuh Zerah, Maron Martell, Quickbelly, Gui Supremo, Jair Supremo, Mago Gotico and Volahar is Back.
Escova Eletrica Nov 30 2026, 01:23:12 CET	Crushed at Level 329 by Rocha Leidorush, Escova Eletrica, Archimedes Arturiano, Royaladino, Lovel, Bepe Imortal, Fuuh Zerah, Maron Martell, Ojapah, Quickbelly, Gui Supremo, Jair Supremo and Volahar is Back.
Palyzer Nov 29 2026, 23:55:02 CET	Crushed at Level 744 by Mystdeath, Tarikzerah, Lovel, Bepe Imortal, Healadino, Maron Martell, Nico Paladinno, Gui Supremo, Jair Supremo, Volahar is Back, Toyy Moleto and Glokkaveli.
Xilenopro Nov 29 2026, 23:53:40 CET	Crushed at Level 512 by Tarikzerah, Lovel, Bepe Imortal, Healadino, Maron Martell, Pshyco Bruxo, Nico Paladinno, Gui Supremo, Jair Supremo and Glokkaveli.
Justicceiro Nov 29 2026, 23:52:35 CET	Crushed at Level 419 by Mystdeath, Tarikzerah, Mais Medicos, Lovel, Bepe Imortal, Maron Martell, Pshyco Bruxo, Babylon by Bus, Gui Supremo, Jair Supremo and Volahar is Back.
Toyy Moleto Nov 29 2026, 23:51:22 CET	Crushed at Level 840 by Mystdeath, Tarikzerah, Lovel, Bepe Imortal, Healadino, Maron Martell, Pshyco Bruxo, Nico Paladinno, Gui Supremo, Jair Supremo, Volahar is Back, Toyy Moleto and Glokkaveli.
Vitor Amassa Cranio Nov 29 2026, 19:28:31 CET	Slain at Level 389 by Mystdeath, Aprocura, Bepe Imortal, Ojapah, Moganga, Nico Paladinno, Rapphazzord, Volahar is Back and Paladin Bombinha Ferobra.
Rapphazzord Nov 29 2026, 19:16:14 CET	Killed at Level 275 by Bepe Imortal, Moganga, Volahar is Back and Vitor Amassa Cranio.
Cheid Odio Nov 29 2026, 03:33:54 CET	Crushed at Level 463 by Knight Liithus, Freddyzin, Royaladino, Chinelo de Mae, Lovel, Duzyn Two, Quickbelly, Monk of Bevok, Desstrosso, Justicceiro, Jair Supremo, Mago Gotico, Volahar is Back and Monarca Gran Mestre.
Xolpic Nov 29 2026, 03:33:33 CET	Crushed at Level 597 by Freddyzin, Royaladino, Chinelo de Mae, Lovel, Duzyn Two, Ojapah, Quickbelly, Monk of Bevok, Desstrosso, Jair Supremo, Mago Gotico, Volahar is Back and Monarca Gran Mestre.
Cheid Odio Nov 28 2026, 23:39:43 CET	Crushed at Level 463 by Tcheco II, Mystdeath, Old Xeosnar, Archimedes Arturiano, Tarikzerah, Chinelo de Mae, Lovel, Bepe Imortal, Duzyn Two, Fuuh Zerah, Quickbelly and Volahar is Back.
Maykoliito El Druida Nov 28 2026, 23:35:30 CET	Slain at Level 316 by Mystdeath, Archimedes Arturiano, Tarikzerah, Maykoliito El Druida, Chinelo de Mae, Bepe Imortal, Duzyn Two, Luizz Sem Medo and Volahar is Back.
Luizz Sem Medo Nov 28 2026, 23:14:28 CET	Crushed at Level 463 by Tcheco II, Mystdeath, Freddyzin, Old Xeosnar, Tarikzerah, Chinelo de Mae, Bepe Imortal, Duzyn Two, Babylon by Bus, Gui Supremo, Volahar is Back and Toyy Moleto.
Xolpic Nov 27 2026, 02:19:20 CET	Killed at Level 597 by Bepe Imortal and rootthing nutshell.
Xolpic Nov 27 2026, 02:15:13 CET	Killed at Level 598 by Bepe Imortal and rootthing nutshell.
Xolpic Nov 27 2026, 02:11:43 CET	Eliminated at Level 598 by Mystdeath, Archimedes Arturiano, Tarikzerah, Aprocura, Lovel, Bepe Imortal, Healadino, Duzyn Two, Fuuh Zerah, Maron Martell, Quickbelly, Nico Paladinno, Xolpic, Volahar is Back and Victor Hunted.
Xolpic Nov 19 2026, 03:52:59 CET	Crushed at Level 596 by Mystdeath, Rocha Leidorush, Tarikzerah, Bepe Imortal, Healadino, Fuuh Zerah, Maron Martell, Ojapah, Quickbelly, Nico Paladinno, Volahar is Back and Toyy Moleto.
Xolpic Nov 19 2026, 03:45:59 CET	Crushed at Level 597 by Mystdeath, Rocha Leidorush, Tarikzerah, Bepe Imortal, Healadino, Duzyn Two, Fuuh Zerah, Maron Martell, Ojapah, Quickbelly, Nico Paladinno, Volahar is Back and Toyy Moleto.
Kamutinha Nov 17 2026, 02:11:36 CET	Crushed at Level 661 by Mystdeath, Royaladino, Bepe Imortal, Duzyn Two, Shadow'Mystic, Maron Martell, Ojapah, Quickbelly, Nico Paladinno, Jair Supremo and Volahar is Back.
Xolpic Nov 17 2026, 02:00:27 CET	Crushed at Level 597 by Mystdeath, Royaladino, Chinelo de Mae, Duzyn Two, Shadow'Mystic, Maron Martell, Ojapah, Quickbelly, Nico Paladinno, Xolpic, Axicoon (traded), Volahar is Back, Smiless and Victor Hunted.
Rei da Barganha Nov 17 2026, 01:51:56 CET	Crushed at Level 744 by Mystdeath, Royaladino, Chinelo de Mae, Bepe Imortal, Duzyn Two, Shadow'Mystic, Maron Martell, Ojapah, Quickbelly, Nico Paladinno, Jair Supremo and Volahar is Back.
Smiless Nov 17 2026, 01:49:30 CET	Crushed at Level 429 by Mystdeath, Royaladino, Chinelo de Mae, Bepe Imortal, Shadow'Mystic, Maron Martell, Quickbelly, Nico Paladinno, Jair Supremo and Smiless.
Kinaahzzord Nov 17 2026, 01:46:38 CET	Crushed at Level 554 by Mystdeath, Royaladino, Chinelo de Mae, Bepe Imortal, Duzyn Two, Shadow'Mystic, Quickbelly, Ge Of War, Nico Paladinno, Kinaahzzord and Volahar is Back.
Palyzer Nov 15 2026, 01:43:36 CET	Slain at Level 742 by Mystdeath, Royaladino, Lovel, Bepe Imortal, Quickbelly, Babylon by Bus, Jair Supremo and mean lost soul.
Toyy Moleto Nov 11 2026, 03:42:11 CET	Slain at Level 835 by Mystdeath, Rocha Leidorush, Bepe Imortal, Duzyn Two, Shadow'Mystic, Maron Martell, Quickbelly and Volahar is Back.
`.trim();

const feedLinePattern =
  /^(.+?)\s+((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+\d{1,2}\s+\d{4},\s+\d{2}:\d{2}:\d{2})\s*(CET|CEST)\s*(.+?)\s+at Level\s+(\d+)\s+by\s+(.+)$/i;
const characterLinkPattern = /\[([^\]]+)\]\([^)]+\)/g;

function formatUtcMinusThree(dateText: string, timeZone: string) {
  const dateParts = dateText.match(/^([A-Za-z]{3})\s+(\d{1,2})\s+(\d{4}),\s*(\d{2}):(\d{2}):(\d{2})$/);
  const monthIndex = dateParts ? MONTHS.findIndex(month => month.toLowerCase() === dateParts[1].toLowerCase()) : -1;
  const timeZoneOffset = TIME_ZONE_OFFSETS[timeZone.toUpperCase()];

  if (!dateParts || monthIndex < 0 || timeZoneOffset === undefined) {
    return null;
  }

  const [, , dayText, yearText, hourText, minuteText, secondText] = dateParts;
  const [day, year, hour, minute, second] = [dayText, yearText, hourText, minuteText, secondText].map(Number);
  const calendarDate = new Date(Date.UTC(year, monthIndex, day));

  if (
    calendarDate.getUTCFullYear() !== year ||
    calendarDate.getUTCMonth() !== monthIndex ||
    calendarDate.getUTCDate() !== day ||
    hour > 23 ||
    minute > 59 ||
    second > 59
  ) {
    return null;
  }

  const sourceUtc = Date.UTC(year, monthIndex, day, hour, minute, second) - timeZoneOffset * HOUR_IN_MILLISECONDS;
  const dateInUtcMinusThree = new Date(sourceUtc - 3 * HOUR_IN_MILLISECONDS);

  const pad = (value: number) => String(value).padStart(2, '0');
  return `${pad(dateInUtcMinusThree.getUTCDate())}/${pad(dateInUtcMinusThree.getUTCMonth() + 1)}/${dateInUtcMinusThree.getUTCFullYear()} - ${pad(dateInUtcMinusThree.getUTCHours())}:${pad(dateInUtcMinusThree.getUTCMinutes())}:${pad(dateInUtcMinusThree.getUTCSeconds())}`;
}

function parseKillFeed(rawText: string) {
  const entries: KillFeedEntry[] = [];
  const invalidLines: string[] = [];

  rawText.split(/\r?\n/).forEach(rawLine => {
    const line = rawLine.trim().replace(/^["“]|["”]$/g, '').trim();
    if (!line) return;

    const match = feedLinePattern.exec(line);
    if (!match) {
      invalidLines.push(line);
      return;
    }

    const [, victim, dateText, timeZone, event, levelText, killerText] = match;
    const date = formatUtcMinusThree(dateText, timeZone);
    const killers = killerText
      .replace(characterLinkPattern, '$1')
      .trim()
      .replace(/\.$/, '')
      .replace(/\s+and\s+(?=[^,]+$)/i, ', ')
      .split(',')
      .map(killer => killer.trim())
      .filter(Boolean);

    if (!date || !event.trim() || !killers.length) {
      invalidLines.push(line);
      return;
    }

    entries.push({ victim, date, event: event.trim(), level: Number(levelText), killers });
  });

  return { entries, invalidLines };
}

function characterUrl(name: string) {
  const query = new URLSearchParams({ subtopic: 'characters', name });
  return `https://www.tibia.com/community/?${query.toString()}`;
}

const KillFeed: React.FC = () => {
  const { entries, invalidLines } = parseKillFeed(rawKillFeed);

  return (
    <Window title="Pela Ordem!" isOpen={true}>
      <div className="killfeed">
        {invalidLines.map((line, index) => (
          <p className="killfeed__error" key={`invalid-${index}`} role="alert">
            Não foi possível interpretar este registro: {line}
          </p>
        ))}
        {entries.map((entry, index) => (
          <article className="killfeed__entry" key={`${entry.victim}-${entry.date}-${index}`}>
            <img className="killfeed__icon" src="/pk.gif" alt="PK" />
            <div className="killfeed__content">
              <div className="killfeed__header">
                <a className="killfeed__victim" href={characterUrl(entry.victim)} target="_blank" rel="noopener noreferrer">
                  {entry.victim}
                </a>
                <time className="killfeed__date">{entry.date}</time>
              </div>
              <p className="killfeed__details">
                {entry.event} at Level {entry.level} by{' '}
                {entry.killers.map((killer, killerIndex) => (
                  <React.Fragment key={`${entry.victim}-${killer}`}>
                    {killerIndex > 0 && (killerIndex === entry.killers.length - 1 ? ' and ' : ', ')}
                    <a href={characterUrl(killer)} target="_blank" rel="noopener noreferrer">
                      {killer}
                    </a>
                  </React.Fragment>
                ))}
                .
              </p>
            </div>
          </article>
        ))}
        {entries.length === 0 && invalidLines.length === 0 && (
          <p className="killfeed__empty">Nenhuma morte registrada.</p>
        )}
      </div>
    </Window>
  );
};

export default KillFeed;
