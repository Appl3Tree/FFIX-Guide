import { useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { actionAbilityMastery, type ActionAbilityMastery } from "../data/abilityMastery";
import { arcs, guideAreas } from "../data/guide";
import type { GameItem, ItemAcquisitionPath } from "../data/items";
import { summonEnemyNames, summonItemPaths, summonItems } from "../data/summonReferenceIndex";
import type { PlaythroughProfile } from "../domain/progress";
import { formatPlayerLabel, formatPlayerText } from "../lib/playerCopy";

const summonNames = new Set([
  "Shiva", "Ifrit", "Ramuh", "Atomos", "Odin", "Leviathan", "Bahamut", "Ark",
  "Carbuncle", "Fenrir", "Phoenix", "Madeen",
]);

const itemByName = new Map<string, GameItem>(summonItems.map((item) => [item.name, item]));
const chapterById = new Map(guideAreas.map((chapter) => [chapter.id, chapter] as const));
const arcById = new Map(arcs.map((arc) => [arc.id, arc] as const));

const methodLabels: Record<ItemAcquisitionPath["method"], string> = {
  "starting-inventory": "Starting inventory",
  chest: "Chest",
  "hidden-pickup": "Hidden pickup",
  "fixed-pickup": "Pickup",
  "moogle-shop": "Moogle shop",
  shop: "Shop",
  "shop-candidate": "Shop",
  mogshop: "Mogshop",
  "mognet-reward": "Mognet reward",
  "quest-reward": "Quest reward",
  "point-redemption": "Point reward",
  steal: "Steal",
  drop: "Drop",
  "ability-extract": "Ability source",
  "hot-and-cold": "Hot & Cold excavation",
  chocograph: "Chocograph",
  "item-exchange": "Item exchange",
  auction: "Auction",
  "starting-equipment": "Starting equipment",
  synthesis: "Synthesis",
};

const availabilityLabels: Record<ItemAcquisitionPath["availability"], string> = {
  "single-use": "single-use source",
  "one-time-encounter": "one-time encounter",
  "limited-window": "limited window",
  conditional: "conditional source",
  repeatable: "repeatable source",
  "window-unverified": "stock may vary",
};

type SummonCharacterEntry = {
  mastery: ActionAbilityMastery;
  item?: GameItem;
  routes: ItemAcquisitionPath[];
};

type SummonRecord = {
  name: string;
  characters: SummonCharacterEntry[];
  searchText: string;
};

const summonRecords: SummonRecord[] = [...new Set(actionAbilityMastery
  .filter((entry) => summonNames.has(entry.abilityName))
  .map((entry) => entry.abilityName))].map((name) => {
  const characters = actionAbilityMastery
    .filter((entry) => entry.abilityName === name)
    .map((mastery) => {
      const item = itemByName.get(mastery.equipmentNames[0] ?? "");
      const routes = item ? summonItemPaths.filter((path) => path.itemId === item.id) : [];
      return { mastery, item, routes };
    });
  const searchText = [
    name,
    ...characters.flatMap(({ mastery, item, routes }) => [
      mastery.character,
      mastery.effect,
      mastery.equipmentNames.join(" "),
      item?.name ?? "",
      ...routes.flatMap((path) => {
        const chapter = chapterById.get(path.chapterId);
        const enemyName = path.enemyId ? summonEnemyNames[path.enemyId] : undefined;
        return [
          methodLabels[path.method],
          availabilityLabels[path.availability],
          path.shopName ?? "",
          path.conditions ?? "",
          chapter?.title ?? path.chapterId,
          enemyName ?? "",
        ];
      }),
    ]),
  ].join(" ").toLowerCase();

  return { name, characters, searchText };
});

function acquisitionTitle(path: ItemAcquisitionPath) {
  if (path.shopName) return formatPlayerLabel(path.shopName);
  if (path.enemyId) return summonEnemyNames[path.enemyId] ?? methodLabels[path.method];
  return methodLabels[path.method];
}

function SummonLearningSource({ entry, profile, onToggleObjective, onOpenChapter }: {
  entry: SummonCharacterEntry;
  profile: PlaythroughProfile;
  onToggleObjective: (id: string) => void;
  onOpenChapter: (id: string) => void;
}) {
  const { mastery, item, routes } = entry;
  const learned = profile.marks[mastery.id]?.complete === true;

  return <section className="summon-character-record" aria-label={`${mastery.character} ${mastery.abilityName} learning details`}>
    <div className="summon-character-heading">
      <div>
        <h3>{mastery.character}</h3>
        <p>{!mastery.apDisputed && `${mastery.apToMaster} AP to master`}{!mastery.apDisputed && !mastery.mpDisputed && mastery.mpCost !== null && " · "}{!mastery.mpDisputed && mastery.mpCost !== null && `${mastery.mpCost} MP`}</p>
        {mastery.versionTip && <p>{mastery.versionTip}</p>}
      </div>
      <button
        type="button"
        className={`ability-learning-toggle ${learned ? "is-learned" : ""}`}
        aria-pressed={learned}
        aria-label={`Mark ${mastery.abilityName} as ${learned ? "not learned" : "learned"} for ${mastery.character}`}
        onClick={() => onToggleObjective(mastery.id)}
      >{learned ? "Learned" : "Mark learned"}</button>
    </div>

    <dl className="summon-facts">
      <div><dt>Learning item</dt><dd>{item?.name ?? mastery.equipmentNames.join(", ")}</dd></div>
      <div><dt>Effect</dt><dd>{mastery.effect}</dd></div>
    </dl>

    {item && <details className="summon-acquisition-details">
      <summary>{item.name} · {routes.length} acquisition {routes.length === 1 ? "route" : "routes"}<ChevronDown size={14} aria-hidden="true" /></summary>
      {routes.length > 0 ? <ul className="summon-route-list">
        {routes.map((path) => {
          const chapter = chapterById.get(path.chapterId);
          const arcLabel = chapter ? arcById.get(chapter.arcId)?.label : undefined;
          const conditionText = formatPlayerText(path.conditions);
          return <li key={path.id}>
            <div className="summon-route-heading">
              <strong>{acquisitionTitle(path)}</strong>
              {chapter && <button type="button" className="inline-link" onClick={() => onOpenChapter(chapter.id)}>Open {chapter.title}</button>}
            </div>
            <p className="summon-route-meta">{arcLabel ? `${arcLabel} · ` : ""}{chapter?.title ?? "World Map / Multiple"} · {methodLabels[path.method]} · {availabilityLabels[path.availability]} · {path.quantity}×{path.cost ? ` · ${path.cost.amount.toLocaleString()} Gil` : ""}</p>
            {conditionText && <p>{conditionText}</p>}
          </li>;

        })}
      </ul> : <p>No additional acquisition routes listed.</p>}
    </details>}
  </section>;
}

export function SummonReference({ profile, onToggleObjective, onOpenChapter, initialQuery, queryNonce }: {
  profile: PlaythroughProfile;
  onToggleObjective: (id: string) => void;
  onOpenChapter: (id: string) => void;
  initialQuery?: string;
  queryNonce?: number;
}) {
  const [query, setQuery] = useState(initialQuery ?? "");
  const [prevNonce, setPrevNonce] = useState(queryNonce);
  if (queryNonce !== undefined && queryNonce !== prevNonce) {
    setPrevNonce(queryNonce);
    setQuery(initialQuery ?? "");
  }
  const filteredSummons = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return summonRecords;
    return summonRecords.filter((summon) => summon.searchText.includes(normalizedQuery));
  }, [query]);
  const normalizedQuery = query.trim().toLowerCase();
  const deepLinkQuery = queryNonce !== undefined && normalizedQuery === initialQuery?.trim().toLowerCase() ? normalizedQuery : "";
  const masteryCount = summonRecords.reduce((count, summon) => count + summon.characters.length, 0);
  const learnedCount = summonRecords.reduce((count, summon) => count + summon.characters.filter(({ mastery }) => profile.marks[mastery.id]?.complete === true).length, 0);

  return <section className="summon-reference" aria-labelledby="summon-reference-heading">
    <div className="summon-reference-heading">
      <div>
        <div className="eyebrow">12 EIDOLONS · LEARNING ITEMS · MASTERY</div>
        <h2 id="summon-reference-heading">Summon index</h2>
        <p>{learnedCount} of {masteryCount} summons learned across Dagger and Eiko.</p>
        <p>Dagger’s early summons cost more MP. After her Disc III story event at the Iifa Tree, their costs drop to the amounts shown here.</p>
      </div>
    </div>

    <label className="summon-search">
      <Search size={15} aria-hidden="true" />
      <span className="sr-only">Search summons by Eidolon, character, learning item, effect, or route</span>
      <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search Eidolon, item, effect, or route" />
    </label>
    <p className="summon-result-count" role="status">Showing {filteredSummons.length} of {summonRecords.length} Eidolons.</p>

    <ol className="summon-list">
      {filteredSummons.map((summon) => {
        const learned = summon.characters.filter(({ mastery }) => profile.marks[mastery.id]?.complete === true).length;
        const openOnNavigation = Boolean(deepLinkQuery) && (filteredSummons.length === 1 || summon.name.toLowerCase() === deepLinkQuery);
        return <li className="summon-entry" key={summon.name}>
          <details key={openOnNavigation ? queryNonce : undefined} open={openOnNavigation || undefined}>
            <summary>
              <span className="summon-name"><strong>{summon.name}</strong><small>{summon.characters.map(({ mastery }) => [mastery.character, !mastery.apDisputed && `${mastery.apToMaster} AP`, !mastery.mpDisputed && mastery.mpCost !== null && `${mastery.mpCost} MP`].filter(Boolean).join(" · ")).join("; ")} · {learned}/{summon.characters.length} learned</small></span>
              <ChevronDown className="enemy-record-chevron" size={16} aria-hidden="true" />
            </summary>
            <div className="summon-entry-body">
              {summon.characters.map((entry) => <SummonLearningSource key={entry.mastery.id} entry={entry} profile={profile} onToggleObjective={onToggleObjective} onOpenChapter={onOpenChapter} />)}
            </div>
          </details>
        </li>;
      })}
    </ol>
    {filteredSummons.length === 0 && <p className="empty-state">No summons match that search.</p>}
  </section>;
}
