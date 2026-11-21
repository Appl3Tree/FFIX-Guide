import { useMemo, useState } from "react";
import { ChevronDown, ExternalLink, Search } from "lucide-react";
import { actionAbilityMastery, type ActionAbilityMastery } from "../data/abilityMastery";
import { arcs, guideAreas } from "../data/guide";
import { enemyRecords } from "../data/enemies";
import { gameItems, itemAcquisitionPaths, type GameItem, type ItemAcquisitionPath } from "../data/items";
import { sourceLinks } from "../data/sourceLinks";
import type { PlaythroughProfile } from "../domain/progress";

const summonNames = new Set([
  "Shiva", "Ifrit", "Ramuh", "Atomos", "Odin", "Leviathan", "Bahamut", "Ark",
  "Carbuncle", "Fenrir", "Phoenix", "Madeen",
]);

const itemByName = new Map<string, GameItem>(gameItems.map((item) => [item.name, item]));
const sourceById = new Map<string, (typeof sourceLinks)[number]>(sourceLinks.map((source) => [source.id, source] as const));
const chapterById = new Map(guideAreas.map((chapter) => [chapter.id, chapter] as const));
const arcById = new Map(arcs.map((arc) => [arc.id, arc] as const));
const enemyById = new Map(enemyRecords.map((enemy) => [enemy.id, enemy] as const));

const methodLabels: Record<ItemAcquisitionPath["method"], string> = {
  "starting-inventory": "Starting inventory",
  chest: "Chest",
  "hidden-pickup": "Hidden pickup",
  "fixed-pickup": "Pickup",
  "moogle-shop": "Moogle shop",
  shop: "Shop",
  "shop-candidate": "Shop candidate",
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
  "window-unverified": "window unverified",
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
      const routes = item ? itemAcquisitionPaths.filter((path) => path.itemId === item.id) : [];
      return { mastery, item, routes };
    });
  const searchText = [
    name,
    ...characters.flatMap(({ mastery, item, routes }) => [
      mastery.character,
      mastery.effect,
      mastery.researchNote ?? "",
      mastery.equipmentNames.join(" "),
      ...[...mastery.apSourceIds, ...mastery.detailSourceIds].map((id) => sourceById.get(id)?.title ?? id),
      item?.name ?? "",
      ...(item?.sourceIds.map((id) => sourceById.get(id)?.title ?? id) ?? []),
      ...routes.flatMap((path) => {
        const chapter = chapterById.get(path.chapterId);
        const enemy = path.enemyId ? enemyById.get(path.enemyId) : undefined;
        return [
          methodLabels[path.method],
          availabilityLabels[path.availability],
          path.shopName ?? "",
          path.conditions ?? "",
          path.notes ?? "",
          chapter?.title ?? path.chapterId,
          enemy?.name ?? "",
          ...path.sourceIds.map((id) => sourceById.get(id)?.title ?? id),
        ];
      }),
    ]),
  ].join(" ").toLowerCase();

  return { name, characters, searchText };
});

function SourceLinks({ sourceIds, label }: { sourceIds: string[]; label: string }) {
  const uniqueIds = [...new Set(sourceIds)];
  return <div className="summon-sources" aria-label={label}>
    {uniqueIds.map((sourceId) => {
      const source = sourceById.get(sourceId);
      return source ? <a href={source.url} key={sourceId} target="_blank" rel="noreferrer">{source.title}<ExternalLink size={10} aria-hidden="true" /></a> : null;
    })}
  </div>;
}

function acquisitionTitle(path: ItemAcquisitionPath) {
  if (path.shopName) return path.shopName;
  if (path.enemyId) return enemyById.get(path.enemyId)?.name ?? methodLabels[path.method];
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
  const sources = [...mastery.apSourceIds, ...mastery.detailSourceIds];

  return <section className="summon-character-record" aria-label={`${mastery.character} ${mastery.abilityName} learning details`}>
    <div className="summon-character-heading">
      <div>
        <h3>{mastery.character}</h3>
        <p>{mastery.apToMaster} AP to master · {mastery.mpCost ?? "No listed MP cost"} MP listed</p>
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
    {mastery.researchNote && <p className="summon-research-note">{mastery.researchNote}</p>}
    <SourceLinks sourceIds={sources} label={`${mastery.abilityName} AP, effect, and learning-item sources`} />

    {item && <details className="summon-acquisition-details">
      <summary>{item.name} · {routes.length} modeled acquisition {routes.length === 1 ? "route" : "routes"}<ChevronDown size={14} aria-hidden="true" /></summary>
      <p className="summon-item-note">These routes track source-listed ways to obtain the learning item. Their coverage and availability are based on the cited references; current-build access has not been tested.</p>
      {routes.length > 0 ? <ul className="summon-route-list">
        {routes.map((path) => {
          const chapter = chapterById.get(path.chapterId);
          const arcLabel = chapter ? arcById.get(chapter.arcId)?.label : undefined;
          const routeSources = path.sourceIds;
          return <li key={path.id}>
            <div className="summon-route-heading">
              <strong>{acquisitionTitle(path)}</strong>
              {chapter && <button type="button" className="inline-link" onClick={() => onOpenChapter(chapter.id)}>Open {chapter.title}</button>}
            </div>
            <p className="summon-route-meta">{arcLabel ? `${arcLabel} · ` : ""}{chapter?.title ?? path.chapterId} · {methodLabels[path.method]} · {availabilityLabels[path.availability]} · {path.quantity}×{path.cost ? ` · ${path.cost.amount.toLocaleString()} Gil` : ""}</p>
            {path.conditions && <p>{path.conditions}</p>}
            {path.notes && <p>{path.notes}</p>}
            <SourceLinks sourceIds={routeSources} label={`Sources for ${item.name}: ${acquisitionTitle(path)}`} />
          </li>;
        })}
      </ul> : <p>No acquisition route is currently modeled for this item.</p>}
      <SourceLinks sourceIds={item.sourceIds} label={`${item.name} item-record sources`} />
    </details>}
  </section>;
}

export function SummonReference({ profile, onToggleObjective, onOpenChapter }: {
  profile: PlaythroughProfile;
  onToggleObjective: (id: string) => void;
  onOpenChapter: (id: string) => void;
}) {
  const [query, setQuery] = useState("");
  const filteredSummons = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return summonRecords;
    return summonRecords.filter((summon) => summon.searchText.includes(normalizedQuery));
  }, [query]);
  const masteryCount = summonRecords.reduce((count, summon) => count + summon.characters.length, 0);
  const learnedCount = summonRecords.reduce((count, summon) => count + summon.characters.filter(({ mastery }) => profile.marks[mastery.id]?.complete === true).length, 0);

  return <section className="summon-reference" aria-labelledby="summon-reference-heading">
    <div className="summon-reference-heading">
      <div>
        <div className="eyebrow">12 EIDOLONS · ITEM SOURCES · ACTION MASTERY</div>
        <h2 id="summon-reference-heading">Summon index</h2>
        <p>{learnedCount} of {masteryCount} character-specific summon mastery entries marked learned. The learned buttons share their existing action mastery progress IDs with the ability reference.</p>
      </div>
    </div>

    <label className="summon-search">
      <Search size={15} aria-hidden="true" />
      <span className="sr-only">Search summons by Eidolon, character, learning item, effect, route, or source</span>
      <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search Eidolon, item, effect, route, or source" />
    </label>
    <p className="summon-result-count" role="status">Showing {filteredSummons.length} of {summonRecords.length} Eidolons.</p>

    <ol className="summon-list">
      {filteredSummons.map((summon) => {
        const learned = summon.characters.filter(({ mastery }) => profile.marks[mastery.id]?.complete === true).length;
        return <li className="summon-entry" key={summon.name}>
          <details>
            <summary>
              <span className="summon-name"><strong>{summon.name}</strong><small>{summon.characters.map(({ mastery }) => `${mastery.character} · ${mastery.apToMaster} AP · ${mastery.mpCost} MP`).join("; ")} · {learned}/{summon.characters.length} learned</small></span>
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
    <p className="summon-reference-note">The ability values and listed learning items follow the cited PlayStation ability references; Dagger’s displayed MP costs are endgame figures and differ earlier. Item routes link to the guide chapters that model their sources. This is a source index, not direct gameplay or release-by-release verification.</p>
  </section>;
}
