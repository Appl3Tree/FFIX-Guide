// Generated from items.ts, abilityMastery.ts, and equipmentAbilityChapters.ts. Run npm run generate:reference-data after changing equipment ability claims, mastery, or item routes.
import type { EquipmentAbilityClaim, GameItem, ItemAcquisitionPath } from "./items.ts";

export type AbilityEquipmentClaim = Pick<EquipmentAbilityClaim, "itemId" | "abilityName" | "sourceIds" | "verification" | "sourceConflict">;
export type AbilityEquipmentItem = Pick<GameItem, "id" | "name">;
export type ActionAbilityRouteSummary = Pick<ItemAcquisitionPath, "itemId" | "chapterId" | "method" | "availability">;

export const abilityEquipmentClaims: AbilityEquipmentClaim[] = [
  {
    "itemId": "game-item.aquamarine",
    "abilityName": "Leviathan",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.golems-flute",
    "abilityName": "Cura",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-weapons",
      "cavesofnarshe-ff9-flutes"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.golems-flute",
    "abilityName": "Life",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-weapons",
      "cavesofnarshe-ff9-flutes"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.whale-whisker",
    "abilityName": "Curaga",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-weapons",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.whale-whisker",
    "abilityName": "Life",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-weapons",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.angels-flute",
    "abilityName": "Curaga",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-weapons",
      "cavesofnarshe-ff9-flutes"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.opal",
    "abilityName": "Shiva",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.topaz",
    "abilityName": "Ifrit",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.amethyst",
    "abilityName": "Atomos",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.garnet",
    "abilityName": "Bahamut",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.magic-racket",
    "abilityName": "Cure",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.silk-shirt",
    "abilityName": "Cure",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.wizard-rod",
    "abilityName": "Curaga",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.hamelin",
    "abilityName": "Curaga",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "ffdic-hamelin"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.wizard-rod",
    "abilityName": "Shell",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.wizard-rod",
    "abilityName": "Protect",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.asuras-rod",
    "abilityName": "Silence",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.magic-armlet",
    "abilityName": "Silence",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.magic-racket",
    "abilityName": "Mini",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.asuras-rod",
    "abilityName": "Mini",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.feather-boots",
    "abilityName": "Mini",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.asuras-rod",
    "abilityName": "Confuse",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.magic-racket",
    "abilityName": "Berserk",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.feather-boots",
    "abilityName": "Float",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.mage-staff",
    "abilityName": "Fire",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.broadsword",
    "abilityName": "Beast Killer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.flame-staff",
    "abilityName": "Fira",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-equipment-33383",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.flame-staff",
    "abilityName": "Sleep",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-equipment-33383",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.ice-brand",
    "abilityName": "Mental Break",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.javelin",
    "abilityName": "Dragon Killer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.partisan",
    "abilityName": "High Tide",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.partisan",
    "abilityName": "Lancer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.stardust-rod",
    "abilityName": "Ability Up",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.stardust-rod",
    "abilityName": "Reflect",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.stardust-rod",
    "abilityName": "Float",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.mythril-armor",
    "abilityName": "Cover",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.mythril-armor",
    "abilityName": "Jelly",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.mythril-armlet",
    "abilityName": "Bug Killer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.anklet",
    "abilityName": "Counter",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.anklet",
    "abilityName": "Healer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.anklet",
    "abilityName": "Locomotion",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.peridot",
    "abilityName": "Ramuh",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.peridot",
    "abilityName": "Thundara",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.gold-choker",
    "abilityName": "Auto-Potion",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.gold-choker",
    "abilityName": "Flee-Gil",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.gold-choker",
    "abilityName": "Shell",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.linen-cuirass",
    "abilityName": "Cover",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.rebirth-ring",
    "abilityName": "Auto-Life",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.rebirth-ring",
    "abilityName": "Life",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.rebirth-ring",
    "abilityName": "Revive",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.chimera-armlet",
    "abilityName": "Add Status",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "jegged-arm-gear"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.chimera-armlet",
    "abilityName": "Mug",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "jegged-arm-gear"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.silk-robe",
    "abilityName": "Ability Up",
    "sourceIds": [
      "gamefaqs-cleyra-71891",
      "gamefaqs-abilities-71891",
      "cavesofnarshe-ff9-robes"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.trident",
    "abilityName": "Luna",
    "sourceIds": [
      "gamefaqs-preparing-to-leave-71891",
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages",
      "ffwiki-trident"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.mythril-spear",
    "abilityName": "Reis's Wind",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-item-locations-54996",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.lightning-staff",
    "abilityName": "Thundara",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-item-locations-54996",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.lightning-staff",
    "abilityName": "Poison",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-item-locations-54996",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.air-racket",
    "abilityName": "Scan",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-item-locations-54996",
      "neoseeker-item-locations-182566",
      "cour89-air-racket",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.air-racket",
    "abilityName": "Panacea",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-item-locations-54996",
      "neoseeker-item-locations-182566",
      "cour89-air-racket",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.silver-gloves",
    "abilityName": "Undead Killer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "neoseeker-item-locations-182566"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.headgear",
    "abilityName": "Undead Killer",
    "sourceIds": [
      "gamefaqs-equipment-33383",
      "gamefaqs-abilities-71891",
      "ff9-irodori-items-armor"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.iron-helm",
    "abilityName": "Bright Eyes",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "neoseeker-item-locations-182566"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.iron-helm",
    "abilityName": "Level Up",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "neoseeker-item-locations-182566"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.chain-mail",
    "abilityName": "Bird Killer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "neoseeker-item-locations-182566",
      "rpgclassics-armor"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.chain-mail",
    "abilityName": "HP+10%",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "neoseeker-item-locations-182566",
      "rpgclassics-armor"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.battle-boots",
    "abilityName": "Initiative",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.battle-boots",
    "abilityName": "MP Attack",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.battle-boots",
    "abilityName": "HP+20%",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.grand-armor",
    "abilityName": "Chemist",
    "sourceIds": [
      "gamefaqs-items-71891",
      "rpgclassics-armor"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.grand-armor",
    "abilityName": "Restore HP",
    "sourceIds": [
      "gamefaqs-items-71891",
      "rpgclassics-armor"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.diamond-armor",
    "abilityName": "Ability Up",
    "sourceIds": [
      "gamefaqs-items-71891",
      "rpgclassics-armor"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.diamond-sword",
    "abilityName": "Power Break",
    "sourceIds": [
      "gamefaqs-preparing-to-leave-71891",
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.flame-saber",
    "abilityName": "Magic Break",
    "sourceIds": [
      "gamefaqs-preparing-to-leave-71891",
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "rpgclassics-weapons",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.heavy-lance",
    "abilityName": "Six Dragons",
    "sourceIds": [
      "gamefaqs-preparing-to-leave-71891",
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "rpgclassics-weapons",
      "piggyback-ffix-sample-pages",
      "ffwiki-six-dragons"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.scissor-fangs",
    "abilityName": "Aura",
    "sourceIds": [
      "gamefaqs-equipment-33383",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "rpgclassics-weapons"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.scissor-fangs",
    "abilityName": "Counter",
    "sourceIds": [
      "gamefaqs-equipment-33383",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "rpgclassics-weapons"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.tiger-fangs",
    "abilityName": "Revive",
    "sourceIds": [
      "gamefaqs-equipment-33383",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "rpgclassics-weapons",
      "ffwiki-tiger-fangs",
      "neoseeker-item-locations-182566",
      "kamigame-tiger-fangs",
      "jegged-fist-weapons"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.tiger-fangs",
    "abilityName": "Counter",
    "sourceIds": [
      "gamefaqs-equipment-33383",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "rpgclassics-weapons",
      "ffwiki-tiger-fangs",
      "neoseeker-item-locations-182566",
      "kamigame-tiger-fangs",
      "jegged-fist-weapons"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.black-hood",
    "abilityName": "Death",
    "sourceIds": [
      "gamefaqs-preparing-to-leave-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-item-ability-10332",
      "rpgclassics-abilities",
      "rpgclassics-armor"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.fairy-earrings",
    "abilityName": "Body Temp",
    "sourceIds": [
      "gamefaqs-items-71891",
      "rpgclassics-addons"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.fairy-earrings",
    "abilityName": "Level Up",
    "sourceIds": [
      "gamefaqs-items-71891",
      "rpgclassics-addons"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.fairy-earrings",
    "abilityName": "Regen",
    "sourceIds": [
      "gamefaqs-items-71891",
      "rpgclassics-addons"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.barette",
    "abilityName": "Chemist",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "jegged-add-ons",
      "rpgclassics-addons"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.barette",
    "abilityName": "Cura",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "jegged-add-ons",
      "rpgclassics-addons"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.barette",
    "abilityName": "Gamble Defense",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "jegged-add-ons",
      "rpgclassics-addons"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.angel-earrings",
    "abilityName": "Auto-Regen",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "jegged-add-ons",
      "rpgclassics-addons",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.angel-earrings",
    "abilityName": "MP+20%",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "jegged-add-ons",
      "rpgclassics-addons",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.angel-earrings",
    "abilityName": "Reis's Wind",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "jegged-add-ons",
      "rpgclassics-addons",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.lamias-tiara",
    "abilityName": "Clear Headed",
    "sourceIds": [
      "gamefaqs-items-71891",
      "rpgclassics-armor"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.lamias-tiara",
    "abilityName": "Confuse",
    "sourceIds": [
      "gamefaqs-items-71891",
      "rpgclassics-armor"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.lamias-tiara",
    "abilityName": "Float",
    "sourceIds": [
      "gamefaqs-items-71891",
      "rpgclassics-armor"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.survival-vest",
    "abilityName": "Antibody",
    "sourceIds": [
      "gamefaqs-items-71891",
      "rpgclassics-armor"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.survival-vest",
    "abilityName": "Mug",
    "sourceIds": [
      "gamefaqs-items-71891",
      "rpgclassics-armor"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.survival-vest",
    "abilityName": "Locomotion",
    "sourceIds": [
      "gamefaqs-items-71891",
      "rpgclassics-armor"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.hamelin",
    "abilityName": "Jewel",
    "sourceIds": [
      "gamefaqs-preparing-to-leave-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "ffdic-hamelin"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.octagon-rod",
    "abilityName": "Firaga",
    "sourceIds": [
      "gamefaqs-preparing-to-leave-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.octagon-rod",
    "abilityName": "Blizzaga",
    "sourceIds": [
      "gamefaqs-preparing-to-leave-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.octagon-rod",
    "abilityName": "Thundaga",
    "sourceIds": [
      "gamefaqs-preparing-to-leave-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.rune-blade",
    "abilityName": "Iai Strike",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "jegged-daguerreo",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.obelisk",
    "abilityName": "Cherry Blossom",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "jegged-daguerreo",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.obelisk",
    "abilityName": "Initiative",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "jegged-daguerreo",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.kains-lance",
    "abilityName": "White Draw",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.kains-lance",
    "abilityName": "Cherry Blossom",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.kains-lance",
    "abilityName": "Dragon's Crest",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.bone-wrist",
    "abilityName": "Add Status",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "jegged-arm-gear"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.magician-shoes",
    "abilityName": "Blind",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.magician-shoes",
    "abilityName": "Clear Headed",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.magician-shoes",
    "abilityName": "MP+10%",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.desert-boots",
    "abilityName": "Flee-Gil",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.desert-boots",
    "abilityName": "Protect",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.desert-boots",
    "abilityName": "Scan",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.germinas-boots",
    "abilityName": "Alert",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.germinas-boots",
    "abilityName": "Flee",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.thief-hat",
    "abilityName": "Lucky Seven",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.germinas-boots",
    "abilityName": "HP+10%",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "abilityName": "Phoenix",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "cavesofnarshe-ff9-items"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.steepled-hat",
    "abilityName": "Protect",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.power-belt",
    "abilityName": "Counter",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.power-belt",
    "abilityName": "Fira",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.power-belt",
    "abilityName": "MP Attack",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.glass-buckle",
    "abilityName": "Add Status",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.glass-buckle",
    "abilityName": "Antibody",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.glass-buckle",
    "abilityName": "Thunder",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.glass-armlet",
    "abilityName": "Steal Gil",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.glass-armlet",
    "abilityName": "Antibody",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.leather-wrist",
    "abilityName": "Beast Killer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.leather-wrist",
    "abilityName": "Blizzard",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.wrist",
    "abilityName": "Flee-Gil",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.mythril-fork",
    "abilityName": "High Tide",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "jegged-forks",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.cotton-robe",
    "abilityName": "Chemist",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.cotton-robe",
    "abilityName": "Shell",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.gluttons-robe",
    "abilityName": "Antibody",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.gluttons-robe",
    "abilityName": "Auto-Regen",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.gluttons-robe",
    "abilityName": "Body Temp",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.feather-hat",
    "abilityName": "Bright Eyes",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.feather-hat",
    "abilityName": "Add Status",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.yellow-scarf",
    "abilityName": "Bird Killer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.yellow-scarf",
    "abilityName": "Millionaire",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.yellow-scarf",
    "abilityName": "Steal Gil",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.magus-hat",
    "abilityName": "Slow",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.rubber-helm",
    "abilityName": "Minus Strike",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.bronze-gloves",
    "abilityName": "Antibody",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.bronze-helm",
    "abilityName": "Bug Killer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.bronze-armor",
    "abilityName": "Bird Killer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.cachusha",
    "abilityName": "Ability Up",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.cachusha",
    "abilityName": "Bright Eyes",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.cachusha",
    "abilityName": "Life",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.priests-racket",
    "abilityName": "Silence",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.priests-racket",
    "abilityName": "Might",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.butterfly-sword",
    "abilityName": "What's That!?",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.butterfly-sword",
    "abilityName": "Protect Girls",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.the-ogre",
    "abilityName": "Soul Blade",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.exploda",
    "abilityName": "Sacrifice",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.exploda",
    "abilityName": "Lucky Seven",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.angel-bless",
    "abilityName": "Thievery",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.sargatanas",
    "abilityName": "Annoy",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.masamune",
    "abilityName": "Sacrifice",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.duel-claws",
    "abilityName": "Aura",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.duel-claws",
    "abilityName": "No Mercy",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.duel-claws",
    "abilityName": "Counter",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.bracer",
    "abilityName": "Power Throw",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.grand-helm",
    "abilityName": "High Tide",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.rubber-suit",
    "abilityName": "Esuna",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.rubber-suit",
    "abilityName": "Eye 4 Eye",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.light-robe",
    "abilityName": "Auto-Regen",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.light-robe",
    "abilityName": "Full-Life",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.light-robe",
    "abilityName": "Half MP",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.dark-matter",
    "abilityName": "Odin",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.pumice-piece",
    "abilityName": "Boost",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.pumice",
    "abilityName": "Ark",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.circlet",
    "abilityName": "Clear Headed",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-item-ability-10332"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.circlet",
    "abilityName": "Jelly",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-item-ability-10332"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.golden-skullcap",
    "abilityName": "Locomotion",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-item-ability-10332"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.golden-skullcap",
    "abilityName": "Power Up",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-item-ability-10332"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.rune-tooth",
    "abilityName": "Lucky Seven",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.gauntlets",
    "abilityName": "Cover",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.brave-suit",
    "abilityName": "Auto-Regen",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.brave-suit",
    "abilityName": "Restore HP",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.adaman-vest",
    "abilityName": "Bird Killer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-armor"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.adaman-vest",
    "abilityName": "Stone Killer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-armor"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.oak-staff",
    "abilityName": "Stop",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-weapons",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.oak-staff",
    "abilityName": "Bio",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-weapons",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.oak-staff",
    "abilityName": "Drain",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-weapons",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.ribbon",
    "abilityName": "Ability Up",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "jegged-add-ons"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.ribbon",
    "abilityName": "Concentrate",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "jegged-add-ons"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.ribbon",
    "abilityName": "Madeen",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "jegged-add-ons"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.gladius",
    "abilityName": "Annoy",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-equipment-33383",
      "rpgclassics-weapons",
      "rpgclassics-abilities",
      "cavesofnarshe-ff9-daggers",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.gladius",
    "abilityName": "Lucky Seven",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-equipment-33383",
      "rpgclassics-weapons",
      "rpgclassics-abilities",
      "cavesofnarshe-ff9-daggers",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.coral-sword",
    "abilityName": "Charge!",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-equipment-33383",
      "rpgclassics-weapons",
      "rpgclassics-abilities",
      "cavesofnarshe-ff9-swords",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.healing-rod",
    "abilityName": "Healer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "cavesofnarshe-ff9-rods",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.healing-rod",
    "abilityName": "Cura",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "cavesofnarshe-ff9-rods",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.healing-rod",
    "abilityName": "Life",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "cavesofnarshe-ff9-rods",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.lamias-flute",
    "abilityName": "Float",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "cavesofnarshe-ff9-flutes"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.lamias-flute",
    "abilityName": "Stona",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "cavesofnarshe-ff9-flutes"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.lamias-flute",
    "abilityName": "Silence",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "cavesofnarshe-ff9-flutes"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.brigandine",
    "abilityName": "Ability Up",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "cavesofnarshe-ff9-brigandine"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.brigandine",
    "abilityName": "Return Magic",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "cavesofnarshe-ff9-brigandine"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.magician-cloak",
    "abilityName": "Insomniac",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-equipment-33383",
      "ffwiki-magician-cloak"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.magician-cloak",
    "abilityName": "MP+10%",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-equipment-33383",
      "ffwiki-magician-cloak"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.poison-knuckles",
    "abilityName": "Spare Change",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.poison-knuckles",
    "abilityName": "Counter",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.mythril-rod",
    "abilityName": "Life",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-item-ability-10332",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.mythril-rod",
    "abilityName": "Silence",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-item-ability-10332",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.mythril-rod",
    "abilityName": "Shell",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-item-ability-10332",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.mage-masher",
    "abilityName": "Flee",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-weapons",
      "tozanarkand-weapons",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.mage-masher",
    "abilityName": "Detect",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-weapons",
      "tozanarkand-weapons",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.iron-sword",
    "abilityName": "Minus Strike",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.multina-racket",
    "abilityName": "Blind",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.multina-racket",
    "abilityName": "Stona",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.multina-racket",
    "abilityName": "Shell",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.needle-fork",
    "abilityName": "High Tide",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.n-kai-armlet",
    "abilityName": "Bandit",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.n-kai-armlet",
    "abilityName": "Undead Killer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.n-kai-armlet",
    "abilityName": "Water",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.jade-armlet",
    "abilityName": "Body Temp",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.jade-armlet",
    "abilityName": "High Tide",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.venetia-shield",
    "abilityName": "Auto-Float",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.venetia-shield",
    "abilityName": "Counter",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.red-hat",
    "abilityName": "Cover",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.red-hat",
    "abilityName": "MP Attack",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.golden-hairpin",
    "abilityName": "Auto-Regen",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.golden-hairpin",
    "abilityName": "Loudmouth",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.coronet",
    "abilityName": "Man Eater",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.coronet",
    "abilityName": "Return Magic",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.cross-helm",
    "abilityName": "Devil Killer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.cross-helm",
    "abilityName": "MP Attack",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.diamond-helm",
    "abilityName": "Accuracy+",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.diamond-helm",
    "abilityName": "Insomniac",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.power-vest",
    "abilityName": "Counter",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.power-vest",
    "abilityName": "Gamble Defense",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.power-vest",
    "abilityName": "Stone Killer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.gaia-gear",
    "abilityName": "High Tide",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.gaia-gear",
    "abilityName": "Insomniac",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.gaia-gear",
    "abilityName": "Osmose",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.shield-armor",
    "abilityName": "Distract",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.demons-mail",
    "abilityName": "High Tide",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.moonstone",
    "abilityName": "Shell",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-item-locations-54996",
      "cavesofnarshe-moonstone"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.moonstone",
    "abilityName": "Beast Killer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-item-locations-54996",
      "cavesofnarshe-moonstone"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.ruby",
    "abilityName": "Carbuncle",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-item-locations-54996"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.ruby",
    "abilityName": "Reflect",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-item-locations-54996"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.pearl-rouge",
    "abilityName": "Level Up",
    "sourceIds": [
      "gamefaqs-items-71891",
      "cavesofnarshe-pearl-rouge"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.pearl-rouge",
    "abilityName": "Loudmouth",
    "sourceIds": [
      "gamefaqs-items-71891",
      "cavesofnarshe-pearl-rouge"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.pearl-rouge",
    "abilityName": "Reflect-Null",
    "sourceIds": [
      "gamefaqs-items-71891",
      "cavesofnarshe-pearl-rouge"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.carabini-mail",
    "abilityName": "Auto-Regen",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-portal-to-another-world-71891",
      "jegged-pandemonium"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.dagger",
    "abilityName": "Flee",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.mythril-dagger",
    "abilityName": "Bandit",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.zorlin-shape",
    "abilityName": "Flee",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.orichalcon",
    "abilityName": "Detect",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.defender",
    "abilityName": "Thunder Slash",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.holy-lance",
    "abilityName": "Dragon's Crest",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.holy-lance",
    "abilityName": "Reis's Wind",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.avenger",
    "abilityName": "Demi Shock",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.avenger",
    "abilityName": "Counter",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.mythril-racket",
    "abilityName": "Reflect",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.mythril-racket",
    "abilityName": "Shell",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.mythril-racket",
    "abilityName": "Protect",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.bistro-fork",
    "abilityName": "High Tide",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.gastro-fork",
    "abilityName": "High Tide",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "jegged-forks",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.dragon-wrist",
    "abilityName": "Jelly",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.dragon-wrist",
    "abilityName": "Lancer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.defense-gloves",
    "abilityName": "HP+20%",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.flash-hat",
    "abilityName": "Beast Killer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.flash-hat",
    "abilityName": "Eye 4 Eye",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.adaman-hat",
    "abilityName": "Gamble Defense",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.adaman-hat",
    "abilityName": "HP+20%",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.platinum-helm",
    "abilityName": "Restore HP",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.platinum-helm",
    "abilityName": "Stone Killer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.demons-vest",
    "abilityName": "Auto-Potion",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.demons-vest",
    "abilityName": "Devil Killer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.demons-vest",
    "abilityName": "Locomotion",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.minervas-plate",
    "abilityName": "High Tide",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.minervas-plate",
    "abilityName": "Restore HP",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.platina-armor",
    "abilityName": "Beast Killer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.white-robe",
    "abilityName": "Auto-Potion",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.white-robe",
    "abilityName": "Holy",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.white-robe",
    "abilityName": "Loudmouth",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.reflect-ring",
    "abilityName": "Auto-Reflect",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-addons"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.reflect-ring",
    "abilityName": "Distract",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-addons"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.reflect-ring",
    "abilityName": "Reflect",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-addons"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.madain-ring",
    "abilityName": "Body Temp",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-addons"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.madain-ring",
    "abilityName": "Chemist",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-addons"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.madain-ring",
    "abilityName": "Guardian Mog",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-addons"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.rosetta-ring",
    "abilityName": "Concentrate",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-addons"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.rosetta-ring",
    "abilityName": "Level Up",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-addons"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.rosetta-ring",
    "abilityName": "Reflectx2",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-addons"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.rod",
    "abilityName": "Cure",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.rod",
    "abilityName": "Panacea",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.rod",
    "abilityName": "Protect",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.coral-ring",
    "abilityName": "Insomniac",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.coral-ring",
    "abilityName": "Lancer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.coral-ring",
    "abilityName": "Man Eater",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.sapphire",
    "abilityName": "Fenrir",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.fairy-flute",
    "abilityName": "Regen",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.sirens-flute",
    "abilityName": "Full-Life",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.fairy-flute",
    "abilityName": "Esuna",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.sirens-flute",
    "abilityName": "Esuna",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.angels-flute",
    "abilityName": "Esuna",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.fairy-flute",
    "abilityName": "Haste",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.running-shoes",
    "abilityName": "Haste",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.running-shoes",
    "abilityName": "Auto-Haste",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-item-locations-54996",
      "rpgclassics-abilities",
      "ffwiki-running-shoes"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.running-shoes",
    "abilityName": "Auto-Potion",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-item-locations-54996",
      "ffwiki-running-shoes"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.emerald",
    "abilityName": "Haste",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.tiger-racket",
    "abilityName": "Dispel",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-on-the-high-seas-71891",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.sirens-flute",
    "abilityName": "Dispel",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.hamelin",
    "abilityName": "Might",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.angels-flute",
    "abilityName": "Holy",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.leather-hat",
    "abilityName": "Fire",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.mages-hat",
    "abilityName": "Fira",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.topaz",
    "abilityName": "Fira",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.ice-staff",
    "abilityName": "Blizzara",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.opal",
    "abilityName": "Blizzara",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.ice-staff",
    "abilityName": "Slow",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.silk-shirt",
    "abilityName": "Thunder",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.high-mage-staff",
    "abilityName": "Osmose",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.cypress-pile",
    "abilityName": "Demi",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.black-belt",
    "abilityName": "Demi",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.amethyst",
    "abilityName": "Demi",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.cypress-pile",
    "abilityName": "Comet",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.cypress-pile",
    "abilityName": "Break",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.high-mage-staff",
    "abilityName": "Meteor",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.black-robe",
    "abilityName": "Flare",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.mace-of-zeus",
    "abilityName": "Doomsday",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-memoria-71891",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.blood-sword",
    "abilityName": "Darkside",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.excalibur-ii",
    "abilityName": "Minus Strike",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "rpgclassics-excalibur",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.mythril-sword",
    "abilityName": "Armor Break",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "gamefaqs-steiner-abilities-9401",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.gold-helm",
    "abilityName": "Mental Break",
    "sourceIds": [
      "gamefaqs-items-71891",
      "rpgclassics-abilities",
      "gamefaqs-steiner-abilities-9401"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.aegis-gloves",
    "abilityName": "Charge!",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.ragnarok",
    "abilityName": "Thunder Slash",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "rpgclassics-weapons",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.ragnarok",
    "abilityName": "Shock",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "rpgclassics-weapons",
      "gamefaqs-steiner-abilities-9401",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.ultima-sword",
    "abilityName": "Stock Break",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.excalibur-ii",
    "abilityName": "Stock Break",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "rpgclassics-excalibur",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.excalibur",
    "abilityName": "Climhazzard",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "rpgclassics-excalibur",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.excalibur-ii",
    "abilityName": "Climhazzard",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "rpgclassics-excalibur",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.gold-helm",
    "abilityName": "Reis's Wind",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "jegged-abilities-dragon"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.emerald",
    "abilityName": "White Draw",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "jegged-abilities-dragon"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.ice-lance",
    "abilityName": "White Draw",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-item-locations-54996",
      "rpgclassics-abilities",
      "jegged-abilities-dragon",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.dragons-hair",
    "abilityName": "Dragon Breath",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-item-locations-54996",
      "rpgclassics-abilities",
      "jegged-abilities-dragon",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.trident",
    "abilityName": "Six Dragons",
    "sourceIds": [
      "jegged-abilities-dragon"
    ],
    "verification": "partial",
    "sourceConflict": "Single-source conflict: Jegged pairs Six Dragons with Trident, while GameFAQs, RPGClassics, Piggyback, and Final Fantasy Wiki pair Six Dragons with Heavy Lance and list Luna as Trident's only taught ability. Use Heavy Lance for route planning; direct release verification remains open."
  },
  {
    "itemId": "game-item.cats-claws",
    "abilityName": "Chakra",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities",
      "jegged-abilities-flair"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.ultima-weapon",
    "abilityName": "Flee",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-return-to-gaia-71891",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.the-tower",
    "abilityName": "Lucky Seven",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-memoria-71891",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.the-tower",
    "abilityName": "Thievery",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-memoria-71891",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.leather-plate",
    "abilityName": "Chakra",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities",
      "jegged-abilities-flair"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.kaiser-knuckles",
    "abilityName": "Countdown",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities",
      "jegged-abilities-flair"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.kaiser-knuckles",
    "abilityName": "Curse",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities",
      "jegged-abilities-flair"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.mythril-claws",
    "abilityName": "Curse",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities",
      "jegged-abilities-flair"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.rune-claws",
    "abilityName": "Demi Shock",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-memoria-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities",
      "jegged-abilities-flair"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.dragons-claws",
    "abilityName": "No Mercy",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities",
      "jegged-abilities-flair"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.rune-claws",
    "abilityName": "Revive",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-memoria-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities",
      "jegged-abilities-flair"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.rune-claws",
    "abilityName": "Spare Change",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-memoria-71891",
      "rpgclassics-abilities",
      "icksmehl-ffix-action-abilities",
      "jegged-abilities-flair"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.robe-of-lords",
    "abilityName": "Concentrate",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.robe-of-lords",
    "abilityName": "Reflect-Null",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.leather-shirt",
    "abilityName": "Protect Girls",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.lapis-lazuli",
    "abilityName": "Ability Up",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.lapis-lazuli",
    "abilityName": "Accuracy+",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.diamond",
    "abilityName": "Body Temp",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.diamond",
    "abilityName": "Distract",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.protect-ring",
    "abilityName": "Half MP",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.protect-ring",
    "abilityName": "Long Reach",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.protect-ring",
    "abilityName": "Mag Elem Null",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.chain-plate",
    "abilityName": "Devil Killer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.chain-plate",
    "abilityName": "HP+10%",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.bandana",
    "abilityName": "Insomniac",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.bandana",
    "abilityName": "Man Eater",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.mythril-vest",
    "abilityName": "Auto-Potion",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.green-beret",
    "abilityName": "Ability Up",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.green-beret",
    "abilityName": "Clear Headed",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.gold-armor",
    "abilityName": "Stone Killer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.plate-mail",
    "abilityName": "Locomotion",
    "sourceIds": [
      "gamefaqs-items-71891",
      "rpgclassics-armor"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.plate-mail",
    "abilityName": "Undead Killer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "rpgclassics-armor"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.judo-uniform",
    "abilityName": "Distract",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.judo-uniform",
    "abilityName": "HP+10%",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.diamond-gloves",
    "abilityName": "Ability Up",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.diamond-gloves",
    "abilityName": "Jelly",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.silver-fork",
    "abilityName": "High Tide",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.fork",
    "abilityName": "High Tide",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "piggyback-ffix-sample-pages"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.egoists-armlet",
    "abilityName": "Beast Killer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.egoists-armlet",
    "abilityName": "Level Up",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.power-wrist",
    "abilityName": "Accuracy+",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.kaiser-helm",
    "abilityName": "Eye 4 Eye",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.ninja-gear",
    "abilityName": "Alert",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.ninja-gear",
    "abilityName": "Eye 4 Eye",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.ninja-gear",
    "abilityName": "Locomotion",
    "sourceIds": [
      "gamefaqs-items-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.dragon-mail",
    "abilityName": "High Jump",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.holy-miter",
    "abilityName": "Body Temp",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.holy-miter",
    "abilityName": "Insomniac",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.dark-gear",
    "abilityName": "Clear Headed",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.dark-gear",
    "abilityName": "Jelly",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.genji-armor",
    "abilityName": "Accuracy+",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.genji-armor",
    "abilityName": "Body Temp",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.genji-gloves",
    "abilityName": "High Tide",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.twist-headband",
    "abilityName": "Add Status",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.twist-headband",
    "abilityName": "Gamble Defense",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.genji-helmet",
    "abilityName": "HP+20%",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.extension",
    "abilityName": "Auto-Potion",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.extension",
    "abilityName": "Level Up",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.extension",
    "abilityName": "MP+10%",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.magician-robe",
    "abilityName": "Auto-Potion",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.mantra-band",
    "abilityName": "Antibody",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "ffwiki-mantra-band"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.mantra-band",
    "abilityName": "HP+20%",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "ffwiki-mantra-band"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.dark-hat",
    "abilityName": "High Tide",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "ffwiki-dark-hat"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.dark-hat",
    "abilityName": "Jelly",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "ffwiki-dark-hat"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.maximillian",
    "abilityName": "HP+20%",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "ffwiki-maximillian"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.ancient-aroma",
    "abilityName": "Odin's Sword",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "ffwiki-ancient-aroma"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.maiden-prayer",
    "abilityName": "Auto-Regen",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "ffwiki-maiden-prayer"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.magician-robe",
    "abilityName": "MP+10%",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.promist-ring",
    "abilityName": "Absorb MP",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.promist-ring",
    "abilityName": "Mag Elem Null",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.promist-ring",
    "abilityName": "Restore HP",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.thief-gloves",
    "abilityName": "Master Thief",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.mythril-gloves",
    "abilityName": "Bug Killer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.mythril-gloves",
    "abilityName": "Man Eater",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.thunder-gloves",
    "abilityName": "Add Status",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.thunder-gloves",
    "abilityName": "Devil Killer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.mythril-helm",
    "abilityName": "Antibody",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.mythril-helm",
    "abilityName": "Insomniac",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.barbut",
    "abilityName": "Alert",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-equipment-helmets"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.barbut",
    "abilityName": "Dragon Killer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities",
      "icksmehl-equipment-helmets"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.bronze-vest",
    "abilityName": "Jelly",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-abilities"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.ritual-hat",
    "abilityName": "Counter",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-armor"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.ritual-hat",
    "abilityName": "Bright Eyes",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-armor"
    ],
    "verification": "partial"
  },
  {
    "itemId": "game-item.ritual-hat",
    "abilityName": "Undead Killer",
    "sourceIds": [
      "gamefaqs-items-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-armor"
    ],
    "verification": "partial"
  }
];

export const abilityEquipmentItems: AbilityEquipmentItem[] = [
  {
    "id": "game-item.coral-ring",
    "name": "Coral Ring"
  },
  {
    "id": "game-item.emerald",
    "name": "Emerald"
  },
  {
    "id": "game-item.moonstone",
    "name": "Moonstone"
  },
  {
    "id": "game-item.ruby",
    "name": "Ruby"
  },
  {
    "id": "game-item.pearl-rouge",
    "name": "Pearl Rouge"
  },
  {
    "id": "game-item.red-hat",
    "name": "Red Hat"
  },
  {
    "id": "game-item.madain-ring",
    "name": "Madain's Ring"
  },
  {
    "id": "game-item.reflect-ring",
    "name": "Reflect Ring"
  },
  {
    "id": "game-item.running-shoes",
    "name": "Running Shoes"
  },
  {
    "id": "game-item.robe-of-lords",
    "name": "Robe of Lords"
  },
  {
    "id": "game-item.white-robe",
    "name": "White Robe"
  },
  {
    "id": "game-item.battle-boots",
    "name": "Battle Boots"
  },
  {
    "id": "game-item.magician-shoes",
    "name": "Magician Shoes"
  },
  {
    "id": "game-item.bone-wrist",
    "name": "Bone Wrist"
  },
  {
    "id": "game-item.silk-robe",
    "name": "Silk Robe"
  },
  {
    "id": "game-item.silk-shirt",
    "name": "Silk Shirt"
  },
  {
    "id": "game-item.leather-shirt",
    "name": "Leather Shirt"
  },
  {
    "id": "game-item.bronze-gloves",
    "name": "Bronze Gloves"
  },
  {
    "id": "game-item.bronze-helm",
    "name": "Bronze Helm"
  },
  {
    "id": "game-item.bronze-armor",
    "name": "Bronze Armor"
  },
  {
    "id": "game-item.leather-hat",
    "name": "Leather Hat"
  },
  {
    "id": "game-item.demons-mail",
    "name": "Demon's Mail"
  },
  {
    "id": "game-item.germinas-boots",
    "name": "Germinas Boots"
  },
  {
    "id": "game-item.desert-boots",
    "name": "Desert Boots"
  },
  {
    "id": "game-item.phoenix-pinion",
    "name": "Phoenix Pinion"
  },
  {
    "id": "game-item.lapis-lazuli",
    "name": "Lapis Lazuli"
  },
  {
    "id": "game-item.aquamarine",
    "name": "Aquamarine"
  },
  {
    "id": "game-item.garnet",
    "name": "Garnet"
  },
  {
    "id": "game-item.amethyst",
    "name": "Amethyst"
  },
  {
    "id": "game-item.sapphire",
    "name": "Sapphire"
  },
  {
    "id": "game-item.golems-flute",
    "name": "Golem's Flute"
  },
  {
    "id": "game-item.whale-whisker",
    "name": "Whale Whisker"
  },
  {
    "id": "game-item.angels-flute",
    "name": "Angel's Flute"
  },
  {
    "id": "game-item.chimera-armlet",
    "name": "Chimera Armlet"
  },
  {
    "id": "game-item.diamond",
    "name": "Diamond"
  },
  {
    "id": "game-item.peridot",
    "name": "Peridot"
  },
  {
    "id": "game-item.opal",
    "name": "Opal"
  },
  {
    "id": "game-item.topaz",
    "name": "Topaz"
  },
  {
    "id": "game-item.linen-cuirass",
    "name": "Linen Cuirass"
  },
  {
    "id": "game-item.gold-choker",
    "name": "Gold Choker"
  },
  {
    "id": "game-item.anklet",
    "name": "Anklet"
  },
  {
    "id": "game-item.rebirth-ring",
    "name": "Rebirth Ring"
  },
  {
    "id": "game-item.protect-ring",
    "name": "Protect Ring"
  },
  {
    "id": "game-item.ribbon",
    "name": "Ribbon"
  },
  {
    "id": "game-item.javelin",
    "name": "Javelin"
  },
  {
    "id": "game-item.rod",
    "name": "Rod"
  },
  {
    "id": "game-item.mythril-spear",
    "name": "Mythril Spear"
  },
  {
    "id": "game-item.lightning-staff",
    "name": "Lightning Staff"
  },
  {
    "id": "game-item.air-racket",
    "name": "Air Racket"
  },
  {
    "id": "game-item.wrist",
    "name": "Wrist"
  },
  {
    "id": "game-item.cotton-robe",
    "name": "Cotton Robe"
  },
  {
    "id": "game-item.mythril-fork",
    "name": "Mythril Fork"
  },
  {
    "id": "game-item.steepled-hat",
    "name": "Steepled Hat"
  },
  {
    "id": "game-item.silver-gloves",
    "name": "Silver Gloves"
  },
  {
    "id": "game-item.iron-helm",
    "name": "Iron Helm"
  },
  {
    "id": "game-item.chain-mail",
    "name": "Chain Mail"
  },
  {
    "id": "game-item.power-belt",
    "name": "Power Belt"
  },
  {
    "id": "game-item.glass-buckle",
    "name": "Glass Buckle"
  },
  {
    "id": "game-item.glass-armlet",
    "name": "Glass Armlet"
  },
  {
    "id": "game-item.leather-wrist",
    "name": "Leather Wrist"
  },
  {
    "id": "game-item.shield-armor",
    "name": "Shield Armor"
  },
  {
    "id": "game-item.power-vest",
    "name": "Power Vest"
  },
  {
    "id": "game-item.feather-boots",
    "name": "Feather Boots"
  },
  {
    "id": "game-item.gaia-gear",
    "name": "Gaia Gear"
  },
  {
    "id": "game-item.pumice-piece",
    "name": "Pumice Piece"
  },
  {
    "id": "game-item.dark-matter",
    "name": "Dark Matter"
  },
  {
    "id": "game-item.pumice",
    "name": "Pumice"
  },
  {
    "id": "game-item.chain-plate",
    "name": "Chain Plate"
  },
  {
    "id": "game-item.mythril-sword",
    "name": "Mythril Sword"
  },
  {
    "id": "game-item.ice-brand",
    "name": "Ice Brand"
  },
  {
    "id": "game-item.adaman-vest",
    "name": "Adaman Vest"
  },
  {
    "id": "game-item.oak-staff",
    "name": "Oak Staff"
  },
  {
    "id": "game-item.mythril-armor",
    "name": "Mythril Armor"
  },
  {
    "id": "game-item.grand-armor",
    "name": "Grand Armor"
  },
  {
    "id": "game-item.bandana",
    "name": "Bandana"
  },
  {
    "id": "game-item.leather-plate",
    "name": "Leather Plate"
  },
  {
    "id": "game-item.cats-claws",
    "name": "Cat's Claws"
  },
  {
    "id": "game-item.mythril-vest",
    "name": "Mythril Vest"
  },
  {
    "id": "game-item.fairy-flute",
    "name": "Fairy Flute"
  },
  {
    "id": "game-item.healing-rod",
    "name": "Healing Rod"
  },
  {
    "id": "game-item.lamias-flute",
    "name": "Lamia's Flute"
  },
  {
    "id": "game-item.brigandine",
    "name": "Brigandine"
  },
  {
    "id": "game-item.magician-cloak",
    "name": "Magician Cloak"
  },
  {
    "id": "game-item.mage-staff",
    "name": "Mage Staff"
  },
  {
    "id": "game-item.mythril-claws",
    "name": "Mythril Claws"
  },
  {
    "id": "game-item.poison-knuckles",
    "name": "Poison Knuckles"
  },
  {
    "id": "game-item.trident",
    "name": "Trident"
  },
  {
    "id": "game-item.green-beret",
    "name": "Green Beret"
  },
  {
    "id": "game-item.gold-armor",
    "name": "Gold Armor"
  },
  {
    "id": "game-item.plate-mail",
    "name": "Plate Mail"
  },
  {
    "id": "game-item.judo-uniform",
    "name": "Judo Uniform"
  },
  {
    "id": "game-item.diamond-gloves",
    "name": "Diamond Gloves"
  },
  {
    "id": "game-item.diamond-sword",
    "name": "Diamond Sword"
  },
  {
    "id": "game-item.flame-saber",
    "name": "Flame Saber"
  },
  {
    "id": "game-item.heavy-lance",
    "name": "Heavy Lance"
  },
  {
    "id": "game-item.scissor-fangs",
    "name": "Scissor Fangs"
  },
  {
    "id": "game-item.silver-fork",
    "name": "Silver Fork"
  },
  {
    "id": "game-item.black-hood",
    "name": "Black Hood"
  },
  {
    "id": "game-item.asuras-rod",
    "name": "Asura's Rod"
  },
  {
    "id": "game-item.hamelin",
    "name": "Hamelin"
  },
  {
    "id": "game-item.octagon-rod",
    "name": "Octagon Rod"
  },
  {
    "id": "game-item.cypress-pile",
    "name": "Cypress Pile"
  },
  {
    "id": "game-item.mace-of-zeus",
    "name": "Mace of Zeus"
  },
  {
    "id": "game-item.obelisk",
    "name": "Obelisk"
  },
  {
    "id": "game-item.rune-blade",
    "name": "Rune Blade"
  },
  {
    "id": "game-item.kains-lance",
    "name": "Kain's Lance"
  },
  {
    "id": "game-item.tiger-fangs",
    "name": "Tiger Fangs"
  },
  {
    "id": "game-item.diamond-armor",
    "name": "Diamond Armor"
  },
  {
    "id": "game-item.orichalcon",
    "name": "Orichalcon"
  },
  {
    "id": "game-item.defender",
    "name": "Defender"
  },
  {
    "id": "game-item.ultima-sword",
    "name": "Ultima Sword"
  },
  {
    "id": "game-item.ultima-weapon",
    "name": "Ultima Weapon"
  },
  {
    "id": "game-item.the-tower",
    "name": "The Tower"
  },
  {
    "id": "game-item.holy-lance",
    "name": "Holy Lance"
  },
  {
    "id": "game-item.avenger",
    "name": "Avenger"
  },
  {
    "id": "game-item.kaiser-knuckles",
    "name": "Kaiser Knuckles"
  },
  {
    "id": "game-item.magic-racket",
    "name": "Magic Racket"
  },
  {
    "id": "game-item.mythril-racket",
    "name": "Mythril Racket"
  },
  {
    "id": "game-item.fork",
    "name": "Fork"
  },
  {
    "id": "game-item.bistro-fork",
    "name": "Bistro Fork"
  },
  {
    "id": "game-item.gastro-fork",
    "name": "Gastro Fork"
  },
  {
    "id": "game-item.magic-armlet",
    "name": "Magic Armlet"
  },
  {
    "id": "game-item.fairy-earrings",
    "name": "Fairy Earrings"
  },
  {
    "id": "game-item.angel-earrings",
    "name": "Angel Earrings"
  },
  {
    "id": "game-item.egoists-armlet",
    "name": "Egoist's Armlet"
  },
  {
    "id": "game-item.dragon-wrist",
    "name": "Dragon Wrist"
  },
  {
    "id": "game-item.power-wrist",
    "name": "Power Wrist"
  },
  {
    "id": "game-item.defense-gloves",
    "name": "Defense Gloves"
  },
  {
    "id": "game-item.aegis-gloves",
    "name": "Aegis Gloves"
  },
  {
    "id": "game-item.lamias-tiara",
    "name": "Lamia's Tiara"
  },
  {
    "id": "game-item.survival-vest",
    "name": "Survival Vest"
  },
  {
    "id": "game-item.golden-hairpin",
    "name": "Golden Hairpin"
  },
  {
    "id": "game-item.coronet",
    "name": "Coronet"
  },
  {
    "id": "game-item.flash-hat",
    "name": "Flash Hat"
  },
  {
    "id": "game-item.adaman-hat",
    "name": "Adaman Hat"
  },
  {
    "id": "game-item.platinum-helm",
    "name": "Platinum Helm"
  },
  {
    "id": "game-item.kaiser-helm",
    "name": "Kaiser Helm"
  },
  {
    "id": "game-item.demons-vest",
    "name": "Demon's Vest"
  },
  {
    "id": "game-item.minervas-plate",
    "name": "Minerva's Plate"
  },
  {
    "id": "game-item.ninja-gear",
    "name": "Ninja Gear"
  },
  {
    "id": "game-item.platina-armor",
    "name": "Platina Armor"
  },
  {
    "id": "game-item.carabini-mail",
    "name": "Carabini Mail"
  },
  {
    "id": "game-item.dragon-mail",
    "name": "Dragon Mail"
  },
  {
    "id": "game-item.wizard-rod",
    "name": "Wizard Rod"
  },
  {
    "id": "game-item.sirens-flute",
    "name": "Siren's Flute"
  },
  {
    "id": "game-item.high-mage-staff",
    "name": "High Mage Staff"
  },
  {
    "id": "game-item.thief-hat",
    "name": "Thief Hat"
  },
  {
    "id": "game-item.holy-miter",
    "name": "Holy Miter"
  },
  {
    "id": "game-item.dark-gear",
    "name": "Dark Gear"
  },
  {
    "id": "game-item.genji-armor",
    "name": "Genji Armor"
  },
  {
    "id": "game-item.masamune",
    "name": "Masamune"
  },
  {
    "id": "game-item.blood-sword",
    "name": "Blood Sword"
  },
  {
    "id": "game-item.grand-helm",
    "name": "Grand Helm"
  },
  {
    "id": "game-item.genji-gloves",
    "name": "Genji Gloves"
  },
  {
    "id": "game-item.black-robe",
    "name": "Black Robe"
  },
  {
    "id": "game-item.black-belt",
    "name": "Black Belt"
  },
  {
    "id": "game-item.twist-headband",
    "name": "Twist Headband"
  },
  {
    "id": "game-item.duel-claws",
    "name": "Duel Claws"
  },
  {
    "id": "game-item.genji-helmet",
    "name": "Genji Helmet"
  },
  {
    "id": "game-item.gluttons-robe",
    "name": "Glutton's Robe"
  },
  {
    "id": "game-item.yellow-scarf",
    "name": "Yellow Scarf"
  },
  {
    "id": "game-item.feather-hat",
    "name": "Feather Hat"
  },
  {
    "id": "game-item.magus-hat",
    "name": "Magus Hat"
  },
  {
    "id": "game-item.rubber-helm",
    "name": "Rubber Helm"
  },
  {
    "id": "game-item.cachusha",
    "name": "Cachusha"
  },
  {
    "id": "game-item.priests-racket",
    "name": "Priest's Racket"
  },
  {
    "id": "game-item.tiger-racket",
    "name": "Tiger Racket"
  },
  {
    "id": "game-item.butterfly-sword",
    "name": "Butterfly Sword"
  },
  {
    "id": "game-item.the-ogre",
    "name": "The Ogre"
  },
  {
    "id": "game-item.exploda",
    "name": "Exploda"
  },
  {
    "id": "game-item.angel-bless",
    "name": "Angel Bless"
  },
  {
    "id": "game-item.sargatanas",
    "name": "Sargatanas"
  },
  {
    "id": "game-item.bracer",
    "name": "Bracer"
  },
  {
    "id": "game-item.rubber-suit",
    "name": "Rubber Suit"
  },
  {
    "id": "game-item.light-robe",
    "name": "Light Robe"
  },
  {
    "id": "game-item.dagger",
    "name": "Dagger"
  },
  {
    "id": "game-item.mage-masher",
    "name": "Mage Masher"
  },
  {
    "id": "game-item.mythril-dagger",
    "name": "Mythril Dagger"
  },
  {
    "id": "game-item.gladius",
    "name": "Gladius"
  },
  {
    "id": "game-item.coral-sword",
    "name": "Coral Sword"
  },
  {
    "id": "game-item.zorlin-shape",
    "name": "Zorlin Shape"
  },
  {
    "id": "game-item.dragons-claws",
    "name": "Dragon's Claws"
  },
  {
    "id": "game-item.rune-claws",
    "name": "Rune Claws"
  },
  {
    "id": "game-item.venetia-shield",
    "name": "Venetia Shield"
  },
  {
    "id": "game-item.cross-helm",
    "name": "Cross Helm"
  },
  {
    "id": "game-item.extension",
    "name": "Extension"
  },
  {
    "id": "game-item.magician-robe",
    "name": "Magician Robe"
  },
  {
    "id": "game-item.promist-ring",
    "name": "Promist Ring"
  },
  {
    "id": "game-item.thief-gloves",
    "name": "Thief Gloves"
  },
  {
    "id": "game-item.circlet",
    "name": "Circlet"
  },
  {
    "id": "game-item.golden-skullcap",
    "name": "Golden Skullcap"
  },
  {
    "id": "game-item.rune-tooth",
    "name": "Rune Tooth"
  },
  {
    "id": "game-item.gauntlets",
    "name": "Gauntlets"
  },
  {
    "id": "game-item.brave-suit",
    "name": "Brave Suit"
  },
  {
    "id": "game-item.mythril-gloves",
    "name": "Mythril Gloves"
  },
  {
    "id": "game-item.mythril-rod",
    "name": "Mythril Rod"
  },
  {
    "id": "game-item.gold-helm",
    "name": "Gold Helm"
  },
  {
    "id": "game-item.rosetta-ring",
    "name": "Rosetta Ring"
  },
  {
    "id": "game-item.ritual-hat",
    "name": "Ritual Hat"
  },
  {
    "id": "game-item.partisan",
    "name": "Partisan"
  },
  {
    "id": "game-item.broadsword",
    "name": "Broadsword"
  },
  {
    "id": "game-item.stardust-rod",
    "name": "Stardust Rod"
  },
  {
    "id": "game-item.multina-racket",
    "name": "Multina Racket"
  },
  {
    "id": "game-item.flame-staff",
    "name": "Flame Staff"
  },
  {
    "id": "game-item.ice-staff",
    "name": "Ice Staff"
  },
  {
    "id": "game-item.needle-fork",
    "name": "Needle Fork"
  },
  {
    "id": "game-item.mythril-armlet",
    "name": "Mythril Armlet"
  },
  {
    "id": "game-item.thunder-gloves",
    "name": "Thunder Gloves"
  },
  {
    "id": "game-item.mages-hat",
    "name": "Mage's Hat"
  },
  {
    "id": "game-item.mythril-helm",
    "name": "Mythril Helm"
  },
  {
    "id": "game-item.headgear",
    "name": "Headgear"
  },
  {
    "id": "game-item.barbut",
    "name": "Barbut"
  },
  {
    "id": "game-item.barette",
    "name": "Barette"
  },
  {
    "id": "game-item.bronze-vest",
    "name": "Bronze Vest"
  },
  {
    "id": "game-item.iron-sword",
    "name": "Iron Sword"
  },
  {
    "id": "game-item.n-kai-armlet",
    "name": "N-Kai Armlet"
  },
  {
    "id": "game-item.jade-armlet",
    "name": "Jade Armlet"
  },
  {
    "id": "game-item.diamond-helm",
    "name": "Diamond Helm"
  },
  {
    "id": "game-item.excalibur",
    "name": "Excalibur"
  },
  {
    "id": "game-item.excalibur-ii",
    "name": "Excalibur II"
  },
  {
    "id": "game-item.ragnarok",
    "name": "Ragnarok"
  },
  {
    "id": "game-item.ice-lance",
    "name": "Ice Lance"
  },
  {
    "id": "game-item.dragons-hair",
    "name": "Dragon's Hair"
  },
  {
    "id": "game-item.mantra-band",
    "name": "Mantra Band"
  },
  {
    "id": "game-item.dark-hat",
    "name": "Dark Hat"
  },
  {
    "id": "game-item.maximillian",
    "name": "Maximillian"
  },
  {
    "id": "game-item.ancient-aroma",
    "name": "Ancient Aroma"
  },
  {
    "id": "game-item.maiden-prayer",
    "name": "Maiden Prayer"
  }
];

export const abilityEquipmentChapterIds: Record<string, string[]> = {
  "game-item.ancient-aroma": [
    "disc-3.ipsens-castle"
  ],
  "game-item.dark-hat": [
    "disc-3.on-the-high-seas",
    "disc-3.forgotten-continent",
    "disc-3.desert-palace"
  ],
  "game-item.maiden-prayer": [
    "disc-3.forgotten-continent",
    "disc-3.ipsens-castle"
  ],
  "game-item.mantra-band": [
    "disc-3.on-the-high-seas",
    "disc-3.forgotten-continent",
    "disc-3.desert-palace"
  ],
  "game-item.maximillian": [
    "disc-4.return-to-gaia"
  ],
  "game-item.adaman-hat": [
    "disc-3.portal-to-another-world",
    "disc-4.return-to-gaia"
  ],
  "game-item.adaman-vest": [
    "disc-2.return-to-alexandria",
    "disc-2.return-to-lindblum",
    "disc-2.journey-to-outer-continent",
    "disc-2.outer-continent",
    "disc-2.madain-sari",
    "disc-3.on-the-high-seas"
  ],
  "game-item.air-racket": [
    "disc-2.journey-to-treno",
    "disc-2.treno",
    "disc-3.ipsens-castle"
  ],
  "game-item.angel-bless": [
    "disc-3.card-tournament",
    "disc-3.on-the-high-seas",
    "disc-3.aerial-exploration",
    "disc-4.return-to-gaia"
  ],
  "game-item.angel-earrings": [
    "disc-3.trouble-on-the-home-front",
    "disc-3.aerial-exploration",
    "disc-3.portal-to-another-world"
  ],
  "game-item.anklet": [
    "disc-1.exploring-lindblum-kingdom",
    "disc-3.card-tournament",
    "disc-3.on-the-high-seas",
    "disc-3.desert-palace",
    "disc-3.aerial-exploration",
    "disc-4.return-to-gaia"
  ],
  "game-item.avenger": [
    "disc-3.breaking-the-seal",
    "disc-3.portal-to-another-world",
    "disc-4.return-to-gaia"
  ],
  "game-item.barette": [
    "disc-1.exploring-lindblum-kingdom",
    "disc-2.return-to-lindblum",
    "disc-2.outer-continent",
    "disc-3.the-home-front",
    "disc-3.card-tournament",
    "disc-3.the-aftermath",
    "disc-3.on-the-high-seas",
    "disc-3.aerial-exploration",
    "disc-3.ipsens-castle"
  ],
  "game-item.battle-boots": [
    "disc-1.exploring-lindblum-kingdom",
    "disc-3.aerial-exploration",
    "disc-3.portal-to-another-world",
    "disc-4.memoria"
  ],
  "game-item.bistro-fork": [
    "disc-2.journey-to-outer-continent",
    "disc-3.portal-to-another-world",
    "disc-4.return-to-gaia"
  ],
  "game-item.black-hood": [
    "disc-3.desert-palace",
    "disc-3.lost-continent"
  ],
  "game-item.bone-wrist": [
    "disc-2.treno",
    "disc-2.journey-to-cleyra",
    "disc-2.cleyra",
    "disc-2.return-to-lindblum",
    "disc-2.outer-continent",
    "disc-3.the-home-front",
    "disc-3.aerial-exploration"
  ],
  "game-item.bracer": [
    "disc-4.return-to-gaia"
  ],
  "game-item.brave-suit": [
    "disc-4.return-to-gaia"
  ],
  "game-item.brigandine": [
    "disc-2.iifa-tree",
    "disc-3.the-home-front",
    "disc-3.card-tournament",
    "disc-3.forgotten-continent",
    "disc-3.desert-palace",
    "disc-3.aerial-exploration"
  ],
  "game-item.broadsword": [
    "disc-1.alexandria",
    "disc-1.evil-forest",
    "disc-1.village-of-dali",
    "disc-3.ipsens-castle"
  ],
  "game-item.bronze-armor": [
    "disc-1.alexandria",
    "disc-1.village-of-dali"
  ],
  "game-item.bronze-helm": [
    "disc-1.alexandria",
    "disc-1.village-of-dali"
  ],
  "game-item.bronze-gloves": [
    "disc-1.evil-forest",
    "disc-1.village-of-dali",
    "disc-1.lindblum",
    "disc-3.card-tournament"
  ],
  "game-item.butterfly-sword": [
    "disc-1.lindblum",
    "disc-2.treno",
    "disc-2.return-to-lindblum",
    "disc-2.outer-continent",
    "disc-4.return-to-gaia"
  ],
  "game-item.cachusha": [
    "disc-1.exploring-lindblum-kingdom",
    "disc-2.treno",
    "disc-2.return-to-lindblum",
    "disc-2.outer-continent",
    "disc-3.the-home-front",
    "disc-3.card-tournament",
    "disc-3.on-the-high-seas",
    "disc-3.aerial-exploration",
    "disc-4.return-to-gaia"
  ],
  "game-item.carabini-mail": [
    "disc-3.portal-to-another-world",
    "disc-4.return-to-gaia"
  ],
  "game-item.chain-mail": [
    "disc-2.treno",
    "disc-2.cleyra",
    "disc-2.return-to-lindblum"
  ],
  "game-item.chimera-armlet": [
    "disc-3.card-tournament",
    "disc-3.the-aftermath",
    "disc-3.on-the-high-seas",
    "disc-3.forgotten-continent",
    "disc-3.desert-palace",
    "disc-3.aerial-exploration"
  ],
  "game-item.circlet": [
    "disc-3.aerial-exploration",
    "disc-4.return-to-gaia"
  ],
  "game-item.coral-ring": [
    "disc-1.lindblum",
    "disc-2.treno",
    "disc-2.return-to-lindblum",
    "disc-2.magdalene-forest",
    "disc-3.the-home-front",
    "disc-3.on-the-high-seas",
    "disc-3.aerial-exploration",
    "disc-4.return-to-gaia"
  ],
  "game-item.coral-sword": [
    "disc-2.journey-to-outer-continent",
    "disc-3.card-tournament",
    "disc-3.on-the-high-seas"
  ],
  "game-item.coronet": [
    "disc-3.aerial-exploration",
    "disc-3.ipsens-castle",
    "disc-3.portal-to-another-world",
    "disc-4.return-to-gaia"
  ],
  "game-item.cotton-robe": [
    "disc-1.lindblum",
    "disc-1.exploring-lindblum-kingdom",
    "disc-2.treno",
    "disc-2.return-to-lindblum",
    "disc-2.outer-continent",
    "disc-3.the-home-front",
    "disc-3.card-tournament",
    "disc-3.on-the-high-seas",
    "disc-3.aerial-exploration",
    "disc-4.return-to-gaia"
  ],
  "game-item.cross-helm": [
    "disc-3.the-home-front",
    "disc-3.forgotten-continent",
    "disc-3.ipsens-castle",
    "disc-4.return-to-gaia"
  ],
  "game-item.dagger": [
    "disc-1.alexandria",
    "disc-1.village-of-dali",
    "disc-1.lindblum",
    "disc-2.treno",
    "disc-2.return-to-lindblum",
    "disc-2.madain-sari",
    "disc-3.ipsens-castle",
    "disc-3.portal-to-another-world"
  ],
  "game-item.dark-matter": [
    "disc-3.card-tournament",
    "disc-4.final-preparations"
  ],
  "game-item.defender": [
    "disc-3.portal-to-another-world",
    "disc-4.return-to-gaia"
  ],
  "game-item.defense-gloves": [
    "disc-3.aerial-exploration",
    "disc-3.portal-to-another-world",
    "disc-4.return-to-gaia"
  ],
  "game-item.demons-mail": [
    "disc-2.return-to-alexandria",
    "disc-3.on-the-high-seas",
    "disc-3.lost-continent",
    "disc-3.aerial-exploration",
    "disc-3.ipsens-castle"
  ],
  "game-item.demons-vest": [
    "disc-3.lost-continent",
    "disc-3.aerial-exploration",
    "disc-3.portal-to-another-world",
    "disc-4.return-to-gaia"
  ],
  "game-item.desert-boots": [
    "disc-1.lindblum",
    "disc-2.treno",
    "disc-2.cleyra",
    "disc-2.return-to-lindblum",
    "disc-2.outer-continent",
    "disc-3.the-home-front",
    "disc-3.card-tournament",
    "disc-3.on-the-high-seas",
    "disc-4.return-to-gaia"
  ],
  "game-item.diamond-armor": [
    "disc-3.aerial-exploration"
  ],
  "game-item.diamond-helm": [
    "disc-3.aerial-exploration",
    "disc-3.ipsens-castle"
  ],
  "game-item.diamond-sword": [
    "disc-3.forgotten-continent",
    "disc-3.desert-palace",
    "disc-3.lost-continent"
  ],
  "game-item.dragon-wrist": [
    "disc-3.portal-to-another-world",
    "disc-4.return-to-gaia",
    "disc-4.second-battle-of-iifa-tree"
  ],
  "game-item.dragons-hair": [
    "disc-3.forgotten-continent"
  ],
  "game-item.duel-claws": [
    "disc-4.return-to-gaia",
    "disc-4.memoria"
  ],
  "game-item.exploda": [
    "disc-2.return-to-lindblum",
    "disc-2.outer-continent",
    "disc-3.card-tournament",
    "disc-3.on-the-high-seas",
    "disc-4.return-to-gaia"
  ],
  "game-item.fairy-earrings": [
    "disc-2.treno",
    "disc-2.journey-to-outer-continent",
    "disc-2.outer-continent",
    "disc-3.the-home-front",
    "disc-3.on-the-high-seas",
    "disc-3.desert-palace",
    "disc-3.aerial-exploration",
    "disc-4.return-to-gaia"
  ],
  "game-item.feather-hat": [
    "disc-1.alexandria",
    "disc-1.village-of-dali",
    "disc-2.outer-continent",
    "disc-2.conde-petie-mountain-path"
  ],
  "game-item.flame-saber": [
    "disc-3.lost-continent"
  ],
  "game-item.flame-staff": [
    "disc-2.journey-to-treno",
    "disc-2.treno",
    "disc-2.cleyra",
    "disc-2.return-to-lindblum",
    "disc-2.outer-continent",
    "disc-2.magdalene-forest",
    "disc-3.the-home-front",
    "disc-3.on-the-high-seas"
  ],
  "game-item.flash-hat": [
    "disc-3.portal-to-another-world",
    "disc-4.return-to-gaia"
  ],
  "game-item.gaia-gear": [
    "disc-3.on-the-high-seas",
    "disc-3.forgotten-continent",
    "disc-3.lost-continent",
    "disc-3.aerial-exploration",
    "disc-3.ipsens-castle"
  ],
  "game-item.gauntlets": [
    "disc-3.forgotten-continent",
    "disc-4.return-to-gaia"
  ],
  "game-item.germinas-boots": [
    "disc-1.exploring-lindblum-kingdom",
    "disc-1.burmecia",
    "disc-2.treno",
    "disc-2.return-to-lindblum",
    "disc-2.outer-continent",
    "disc-2.madain-sari",
    "disc-3.the-home-front",
    "disc-3.card-tournament",
    "disc-3.on-the-high-seas",
    "disc-4.return-to-gaia"
  ],
  "game-item.gladius": [
    "disc-2.journey-to-outer-continent",
    "disc-2.magdalene-forest",
    "disc-2.madain-sari",
    "disc-3.the-home-front",
    "disc-3.card-tournament",
    "disc-3.lost-continent",
    "disc-3.aerial-exploration",
    "disc-3.portal-to-another-world"
  ],
  "game-item.glass-armlet": [
    "disc-1.lindblum",
    "disc-1.burmecia",
    "disc-2.journey-to-treno",
    "disc-2.treno",
    "disc-2.journey-to-cleyra",
    "disc-2.return-to-lindblum",
    "disc-2.outer-continent",
    "disc-2.madain-sari",
    "disc-3.the-home-front",
    "disc-3.card-tournament",
    "disc-3.aerial-exploration"
  ],
  "game-item.glass-buckle": [
    "disc-1.lindblum",
    "disc-2.treno",
    "disc-2.return-to-lindblum",
    "disc-2.outer-continent",
    "disc-3.the-home-front",
    "disc-3.card-tournament",
    "disc-3.on-the-high-seas",
    "disc-4.return-to-gaia"
  ],
  "game-item.gluttons-robe": [
    "disc-3.aerial-exploration",
    "disc-4.return-to-gaia",
    "disc-4.memoria"
  ],
  "game-item.gold-choker": [
    "disc-2.treno",
    "disc-2.return-to-lindblum",
    "disc-2.outer-continent",
    "disc-3.the-home-front",
    "disc-3.card-tournament",
    "disc-3.on-the-high-seas",
    "disc-3.aerial-exploration",
    "disc-4.return-to-gaia"
  ],
  "game-item.golden-hairpin": [
    "disc-3.lost-continent",
    "disc-3.aerial-exploration",
    "disc-3.ipsens-castle",
    "disc-4.return-to-gaia"
  ],
  "game-item.golden-skullcap": [
    "disc-4.return-to-gaia"
  ],
  "game-item.grand-armor": [
    "disc-4.return-to-gaia",
    "disc-4.second-battle-of-iifa-tree"
  ],
  "game-item.grand-helm": [
    "disc-4.return-to-gaia",
    "disc-4.memoria"
  ],
  "game-item.hamelin": [
    "disc-3.lost-continent",
    "disc-3.aerial-exploration"
  ],
  "game-item.headgear": [
    "disc-1.lindblum",
    "disc-1.burmecia",
    "disc-2.journey-to-treno",
    "disc-2.journey-to-cleyra",
    "disc-2.return-to-lindblum",
    "disc-2.magdalene-forest",
    "disc-3.aerial-exploration",
    "disc-4.return-to-gaia"
  ],
  "game-item.healing-rod": [
    "disc-2.iifa-tree",
    "disc-3.the-home-front",
    "disc-3.card-tournament",
    "disc-3.forgotten-continent",
    "disc-3.desert-palace",
    "disc-3.aerial-exploration"
  ],
  "game-item.heavy-lance": [
    "disc-3.lost-continent"
  ],
  "game-item.holy-lance": [
    "disc-3.forgotten-continent",
    "disc-3.portal-to-another-world",
    "disc-4.return-to-gaia"
  ],
  "game-item.ice-brand": [
    "disc-2.cleyra",
    "disc-2.return-to-alexandria",
    "disc-2.return-to-lindblum",
    "disc-2.journey-to-outer-continent",
    "disc-3.the-home-front",
    "disc-3.card-tournament"
  ],
  "game-item.ice-lance": [
    "disc-3.the-home-front",
    "disc-3.aerial-exploration"
  ],
  "game-item.iron-helm": [
    "disc-1.evil-forest",
    "disc-1.village-of-dali",
    "disc-1.lindblum",
    "disc-2.journey-to-treno",
    "disc-2.cleyra",
    "disc-3.aerial-exploration"
  ],
  "game-item.iron-sword": [
    "disc-1.alexandria",
    "disc-1.evil-forest",
    "disc-1.village-of-dali",
    "disc-3.ipsens-castle"
  ],
  "game-item.jade-armlet": [
    "disc-3.on-the-high-seas",
    "disc-3.lost-continent",
    "disc-3.aerial-exploration",
    "disc-3.ipsens-castle"
  ],
  "game-item.javelin": [
    "disc-1.lindblum",
    "disc-3.ipsens-castle"
  ],
  "game-item.kains-lance": [
    "disc-4.memoria"
  ],
  "game-item.lamias-flute": [
    "disc-2.iifa-tree",
    "disc-3.the-home-front",
    "disc-3.card-tournament",
    "disc-3.aerial-exploration",
    "disc-3.ipsens-castle"
  ],
  "game-item.lamias-tiara": [
    "disc-2.journey-to-outer-continent",
    "disc-2.outer-continent",
    "disc-2.madain-sari",
    "disc-3.the-home-front",
    "disc-3.on-the-high-seas",
    "disc-3.aerial-exploration",
    "disc-4.return-to-gaia"
  ],
  "game-item.leather-wrist": [
    "disc-1.evil-forest",
    "disc-1.ice-cavern",
    "disc-1.village-of-dali",
    "disc-1.lindblum",
    "disc-2.treno",
    "disc-2.return-to-lindblum",
    "disc-2.outer-continent",
    "disc-2.madain-sari"
  ],
  "game-item.light-robe": [
    "disc-3.aerial-exploration",
    "disc-3.portal-to-another-world",
    "disc-4.return-to-gaia"
  ],
  "game-item.lightning-staff": [
    "disc-1.burmecia",
    "disc-2.journey-to-treno",
    "disc-2.treno",
    "disc-2.return-to-lindblum",
    "disc-2.outer-continent",
    "disc-2.magdalene-forest",
    "disc-3.the-home-front",
    "disc-3.on-the-high-seas"
  ],
  "game-item.linen-cuirass": [
    "disc-1.cargo-ship",
    "disc-1.lindblum",
    "disc-2.journey-to-treno",
    "disc-2.treno",
    "disc-2.journey-to-cleyra",
    "disc-2.return-to-lindblum",
    "disc-3.the-home-front"
  ],
  "game-item.madain-ring": [
    "disc-2.treno",
    "disc-2.journey-to-outer-continent",
    "disc-2.magdalene-forest",
    "disc-3.the-home-front",
    "disc-3.on-the-high-seas",
    "disc-3.forgotten-continent",
    "disc-3.aerial-exploration"
  ],
  "game-item.mage-masher": [
    "disc-1.alexandria",
    "disc-1.ice-cavern",
    "disc-1.village-of-dali",
    "disc-1.lindblum",
    "disc-2.treno",
    "disc-2.return-to-lindblum",
    "disc-2.outer-continent",
    "disc-2.madain-sari",
    "disc-3.aerial-exploration",
    "disc-3.ipsens-castle",
    "disc-3.portal-to-another-world"
  ],
  "game-item.mage-staff": [
    "disc-1.alexandria",
    "disc-1.village-of-dali",
    "disc-2.outer-continent",
    "disc-3.ipsens-castle"
  ],
  "game-item.magician-cloak": [
    "disc-2.outer-continent",
    "disc-2.iifa-tree",
    "disc-2.return-to-madain-sari",
    "disc-3.the-home-front",
    "disc-3.card-tournament",
    "disc-3.on-the-high-seas",
    "disc-3.aerial-exploration"
  ],
  "game-item.magician-shoes": [
    "disc-2.cleyra",
    "disc-2.return-to-lindblum",
    "disc-2.magdalene-forest",
    "disc-3.the-home-front",
    "disc-3.card-tournament",
    "disc-3.on-the-high-seas",
    "disc-3.aerial-exploration"
  ],
  "game-item.magus-hat": [
    "disc-1.journey-to-burmecia",
    "disc-1.burmecia",
    "disc-2.journey-to-treno",
    "disc-2.treno",
    "disc-2.journey-to-cleyra",
    "disc-2.cleyra",
    "disc-2.return-to-lindblum",
    "disc-2.outer-continent"
  ],
  "game-item.masamune": [
    "disc-4.return-to-gaia",
    "disc-4.memoria"
  ],
  "game-item.minervas-plate": [
    "disc-3.portal-to-another-world",
    "disc-4.return-to-gaia"
  ],
  "game-item.moonstone": [
    "disc-1.alexandria",
    "disc-2.conde-petie-mountain-path",
    "disc-3.forgotten-continent",
    "disc-4.return-to-gaia"
  ],
  "game-item.multina-racket": [
    "disc-1.journey-to-burmecia",
    "disc-2.cleyra",
    "disc-2.return-to-lindblum",
    "disc-2.journey-to-outer-continent",
    "disc-2.outer-continent",
    "disc-2.madain-sari",
    "disc-3.on-the-high-seas",
    "disc-3.ipsens-castle"
  ],
  "game-item.mythril-armlet": [
    "disc-2.cleyra",
    "disc-2.return-to-alexandria",
    "disc-2.pinnacle-rocks",
    "disc-2.return-to-lindblum",
    "disc-2.journey-to-outer-continent",
    "disc-2.outer-continent",
    "disc-3.the-home-front",
    "disc-3.on-the-high-seas",
    "disc-3.aerial-exploration"
  ],
  "game-item.mythril-armor": [
    "disc-2.cleyra",
    "disc-2.return-to-alexandria",
    "disc-2.return-to-lindblum",
    "disc-2.journey-to-outer-continent",
    "disc-3.the-home-front",
    "disc-3.card-tournament",
    "disc-3.on-the-high-seas"
  ],
  "game-item.mythril-dagger": [
    "disc-1.ice-cavern",
    "disc-1.lindblum",
    "disc-2.treno",
    "disc-2.return-to-lindblum",
    "disc-2.outer-continent",
    "disc-2.madain-sari",
    "disc-3.the-home-front",
    "disc-3.on-the-high-seas",
    "disc-3.aerial-exploration",
    "disc-3.portal-to-another-world"
  ],
  "game-item.mythril-fork": [
    "disc-2.journey-to-cleyra",
    "disc-2.outer-continent",
    "disc-2.conde-petie-mountain-path",
    "disc-3.on-the-high-seas",
    "disc-3.lost-continent"
  ],
  "game-item.mythril-racket": [
    "disc-3.aerial-exploration",
    "disc-3.portal-to-another-world",
    "disc-4.return-to-gaia"
  ],
  "game-item.mythril-rod": [
    "disc-2.journey-to-treno",
    "disc-2.treno",
    "disc-2.cleyra",
    "disc-3.lost-continent",
    "disc-3.ipsens-castle"
  ],
  "game-item.mythril-spear": [
    "disc-1.burmecia",
    "disc-2.treno",
    "disc-3.lost-continent",
    "disc-3.ipsens-castle"
  ],
  "game-item.n-kai-armlet": [
    "disc-3.on-the-high-seas",
    "disc-3.desert-palace",
    "disc-3.lost-continent",
    "disc-3.aerial-exploration",
    "disc-3.ipsens-castle"
  ],
  "game-item.needle-fork": [
    "disc-1.lindblum",
    "disc-2.treno",
    "disc-2.journey-to-cleyra",
    "disc-2.cleyra",
    "disc-3.ipsens-castle"
  ],
  "game-item.oak-staff": [
    "disc-1.journey-to-burmecia",
    "disc-2.return-to-alexandria",
    "disc-2.outer-continent",
    "disc-2.iifa-tree",
    "disc-3.the-home-front",
    "disc-3.card-tournament",
    "disc-3.on-the-high-seas",
    "disc-3.ipsens-castle"
  ],
  "game-item.obelisk": [
    "disc-3.aerial-exploration"
  ],
  "game-item.octagon-rod": [
    "disc-3.lost-continent",
    "disc-3.aerial-exploration"
  ],
  "game-item.orichalcon": [
    "disc-3.ipsens-castle",
    "disc-3.portal-to-another-world",
    "disc-4.return-to-gaia"
  ],
  "game-item.partisan": [
    "disc-2.cleyra",
    "disc-2.return-to-alexandria",
    "disc-2.return-to-lindblum",
    "disc-2.journey-to-outer-continent",
    "disc-3.the-home-front",
    "disc-3.card-tournament",
    "disc-3.on-the-high-seas"
  ],
  "game-item.pearl-rouge": [
    "disc-2.treno",
    "disc-3.the-home-front",
    "disc-3.card-tournament",
    "disc-3.aerial-exploration"
  ],
  "game-item.peridot": [
    "disc-2.pinnacle-rocks",
    "disc-2.journey-to-outer-continent",
    "disc-2.outer-continent",
    "disc-2.iifa-tree",
    "disc-2.battle-of-iifa-tree",
    "disc-3.on-the-high-seas",
    "disc-3.forgotten-continent",
    "disc-3.lost-continent",
    "disc-3.aerial-exploration",
    "disc-3.ipsens-castle",
    "disc-4.return-to-gaia",
    "disc-4.memoria"
  ],
  "game-item.phoenix-pinion": [
    "disc-1.alexandria",
    "disc-1.evil-forest",
    "disc-1.ice-cavern",
    "disc-1.village-of-dali",
    "disc-1.exploring-lindblum-kingdom",
    "disc-1.journey-to-burmecia",
    "disc-2.journey-to-treno",
    "disc-2.treno",
    "disc-2.journey-to-cleyra",
    "disc-2.cleyra",
    "disc-2.return-to-alexandria",
    "disc-2.return-to-lindblum",
    "disc-2.journey-to-outer-continent",
    "disc-2.outer-continent",
    "disc-2.conde-petie-mountain-path",
    "disc-2.madain-sari",
    "disc-2.iifa-tree",
    "disc-3.the-home-front",
    "disc-3.card-tournament",
    "disc-3.forgotten-continent",
    "disc-3.desert-palace",
    "disc-3.lost-continent",
    "disc-3.aerial-exploration",
    "disc-3.ipsens-castle",
    "disc-3.breaking-the-seal",
    "disc-3.portal-to-another-world",
    "disc-4.return-to-gaia",
    "disc-4.memoria"
  ],
  "game-item.platina-armor": [
    "disc-3.portal-to-another-world",
    "disc-4.return-to-gaia"
  ],
  "game-item.platinum-helm": [
    "disc-3.portal-to-another-world",
    "disc-4.return-to-gaia"
  ],
  "game-item.poison-knuckles": [
    "disc-2.outer-continent",
    "disc-2.madain-sari",
    "disc-2.return-to-madain-sari",
    "disc-3.the-home-front",
    "disc-3.card-tournament",
    "disc-3.on-the-high-seas",
    "disc-3.ipsens-castle"
  ],
  "game-item.power-belt": [
    "disc-2.treno",
    "disc-2.return-to-lindblum",
    "disc-2.outer-continent",
    "disc-3.the-home-front",
    "disc-3.card-tournament",
    "disc-3.on-the-high-seas",
    "disc-3.aerial-exploration",
    "disc-4.return-to-gaia"
  ],
  "game-item.power-vest": [
    "disc-3.forgotten-continent",
    "disc-3.ipsens-castle"
  ],
  "game-item.priests-racket": [
    "disc-4.return-to-gaia"
  ],
  "game-item.pumice": [
    "disc-4.memoria",
    "disc-4.final-preparations"
  ],
  "game-item.pumice-piece": [
    "disc-3.forgotten-continent",
    "disc-3.aerial-exploration",
    "disc-4.memoria",
    "disc-4.final-preparations"
  ],
  "game-item.rebirth-ring": [
    "disc-3.card-tournament",
    "disc-3.aerial-exploration",
    "disc-4.the-final-battle"
  ],
  "game-item.red-hat": [
    "disc-3.lost-continent",
    "disc-3.ipsens-castle"
  ],
  "game-item.reflect-ring": [
    "disc-2.treno",
    "disc-2.magdalene-forest",
    "disc-3.the-home-front",
    "disc-3.on-the-high-seas",
    "disc-3.aerial-exploration",
    "disc-4.memoria"
  ],
  "game-item.ribbon": [
    "disc-3.lost-continent",
    "disc-3.aerial-exploration",
    "disc-4.return-to-gaia"
  ],
  "game-item.rod": [
    "disc-1.alexandria",
    "disc-1.village-of-dali",
    "disc-1.lindblum",
    "disc-3.ipsens-castle"
  ],
  "game-item.rosetta-ring": [
    "disc-3.on-the-high-seas",
    "disc-3.aerial-exploration",
    "disc-4.return-to-gaia"
  ],
  "game-item.ritual-hat": [
    "disc-2.outer-continent",
    "disc-2.madain-sari",
    "disc-3.the-home-front",
    "disc-3.card-tournament",
    "disc-3.on-the-high-seas"
  ],
  "game-item.rubber-helm": [
    "disc-1.evil-forest",
    "disc-1.village-of-dali",
    "disc-1.lindblum",
    "disc-2.journey-to-treno",
    "disc-3.card-tournament",
    "disc-4.return-to-gaia"
  ],
  "game-item.rubber-suit": [
    "disc-3.breaking-the-seal",
    "disc-4.return-to-gaia"
  ],
  "game-item.ruby": [
    "disc-2.iifa-tree",
    "disc-4.return-to-gaia"
  ],
  "game-item.rune-blade": [
    "disc-3.aerial-exploration"
  ],
  "game-item.rune-tooth": [
    "disc-2.outer-continent",
    "disc-3.card-tournament",
    "disc-3.on-the-high-seas",
    "disc-4.return-to-gaia"
  ],
  "game-item.sargatanas": [
    "disc-3.aerial-exploration",
    "disc-4.return-to-gaia"
  ],
  "game-item.scissor-fangs": [
    "disc-3.lost-continent"
  ],
  "game-item.shield-armor": [
    "disc-3.on-the-high-seas",
    "disc-3.forgotten-continent",
    "disc-3.ipsens-castle"
  ],
  "game-item.silk-robe": [
    "disc-1.exploring-lindblum-kingdom",
    "disc-2.cleyra",
    "disc-2.return-to-lindblum",
    "disc-2.outer-continent",
    "disc-3.the-home-front",
    "disc-3.card-tournament",
    "disc-3.on-the-high-seas",
    "disc-3.aerial-exploration",
    "disc-4.return-to-gaia"
  ],
  "game-item.silver-gloves": [
    "disc-1.cargo-ship",
    "disc-1.lindblum",
    "disc-2.journey-to-treno",
    "disc-3.aerial-exploration"
  ],
  "game-item.stardust-rod": [
    "disc-2.return-to-alexandria",
    "disc-2.return-to-lindblum",
    "disc-2.journey-to-outer-continent",
    "disc-2.outer-continent",
    "disc-3.the-home-front",
    "disc-3.card-tournament",
    "disc-3.on-the-high-seas"
  ],
  "game-item.steepled-hat": [
    "disc-1.village-of-dali",
    "disc-1.cargo-ship",
    "disc-1.lindblum",
    "disc-1.burmecia",
    "disc-2.journey-to-treno",
    "disc-2.journey-to-cleyra",
    "disc-2.outer-continent",
    "disc-4.return-to-gaia"
  ],
  "game-item.survival-vest": [
    "disc-2.return-to-alexandria",
    "disc-2.journey-to-outer-continent",
    "disc-2.outer-continent",
    "disc-2.madain-sari",
    "disc-2.return-to-madain-sari",
    "disc-3.the-home-front",
    "disc-3.on-the-high-seas",
    "disc-4.return-to-gaia"
  ],
  "game-item.thief-hat": [
    "disc-4.return-to-gaia"
  ],
  "game-item.the-ogre": [
    "disc-1.lindblum",
    "disc-2.treno",
    "disc-2.pinnacle-rocks",
    "disc-2.return-to-lindblum",
    "disc-2.outer-continent",
    "disc-3.card-tournament",
    "disc-3.on-the-high-seas",
    "disc-4.return-to-gaia"
  ],
  "game-item.tiger-fangs": [
    "disc-3.aerial-exploration",
    "disc-4.return-to-gaia"
  ],
  "game-item.trident": [
    "disc-3.forgotten-continent",
    "disc-3.desert-palace"
  ],
  "game-item.venetia-shield": [
    "disc-3.desert-palace",
    "disc-3.aerial-exploration",
    "disc-3.ipsens-castle"
  ],
  "game-item.white-robe": [
    "disc-3.aerial-exploration",
    "disc-4.return-to-gaia",
    "disc-4.the-final-battle"
  ],
  "game-item.wrist": [
    "disc-1.alexandria",
    "disc-1.evil-forest",
    "disc-1.village-of-dali"
  ],
  "game-item.yellow-scarf": [
    "disc-1.lindblum",
    "disc-2.treno",
    "disc-2.cleyra",
    "disc-2.return-to-lindblum",
    "disc-2.outer-continent",
    "disc-3.the-home-front",
    "disc-3.card-tournament",
    "disc-3.the-aftermath",
    "disc-4.return-to-gaia"
  ],
  "game-item.zorlin-shape": [
    "disc-3.lost-continent",
    "disc-3.aerial-exploration",
    "disc-3.portal-to-another-world",
    "disc-4.return-to-gaia"
  ],
  "game-item.aquamarine": [
    "disc-2.battle-of-iifa-tree",
    "disc-3.aerial-exploration",
    "disc-4.return-to-gaia"
  ],
  "game-item.golems-flute": [
    "disc-2.madain-sari",
    "disc-3.ipsens-castle"
  ],
  "game-item.whale-whisker": [
    "disc-3.aerial-exploration"
  ],
  "game-item.angels-flute": [
    "disc-4.memoria"
  ],
  "game-item.opal": [
    "disc-3.on-the-high-seas",
    "disc-3.forgotten-continent",
    "disc-3.lost-continent",
    "disc-3.aerial-exploration",
    "disc-3.ipsens-castle",
    "disc-3.portal-to-another-world",
    "disc-4.return-to-gaia",
    "disc-4.memoria"
  ],
  "game-item.topaz": [
    "disc-3.on-the-high-seas",
    "disc-3.forgotten-continent",
    "disc-3.lost-continent",
    "disc-3.aerial-exploration",
    "disc-3.ipsens-castle",
    "disc-3.portal-to-another-world",
    "disc-4.return-to-gaia",
    "disc-4.memoria"
  ],
  "game-item.amethyst": [
    "disc-3.forgotten-continent",
    "disc-3.desert-palace",
    "disc-3.aerial-exploration",
    "disc-3.ipsens-castle",
    "disc-3.portal-to-another-world",
    "disc-4.return-to-gaia",
    "disc-4.memoria"
  ],
  "game-item.garnet": [
    "disc-3.aerial-exploration",
    "disc-3.portal-to-another-world",
    "disc-4.return-to-gaia",
    "disc-4.memoria"
  ],
  "game-item.magic-racket": [
    "disc-3.on-the-high-seas",
    "disc-3.forgotten-continent",
    "disc-3.desert-palace",
    "disc-3.lost-continent",
    "disc-3.aerial-exploration"
  ],
  "game-item.silk-shirt": [
    "disc-1.alexandria",
    "disc-1.evil-forest",
    "disc-1.ice-cavern",
    "disc-1.village-of-dali",
    "disc-2.treno",
    "disc-2.return-to-lindblum",
    "disc-2.outer-continent",
    "disc-2.madain-sari"
  ],
  "game-item.wizard-rod": [
    "disc-4.return-to-gaia",
    "disc-4.memoria"
  ],
  "game-item.asuras-rod": [
    "disc-3.lost-continent",
    "disc-3.aerial-exploration"
  ],
  "game-item.magic-armlet": [
    "disc-2.outer-continent",
    "disc-2.madain-sari",
    "disc-3.the-home-front",
    "disc-3.on-the-high-seas",
    "disc-3.aerial-exploration",
    "disc-4.return-to-gaia"
  ],
  "game-item.feather-boots": [
    "disc-3.the-home-front",
    "disc-3.on-the-high-seas",
    "disc-3.forgotten-continent",
    "disc-3.aerial-exploration",
    "disc-4.return-to-gaia",
    "disc-4.memoria"
  ],
  "game-item.sapphire": [
    "disc-2.conde-petie-mountain-path",
    "disc-3.on-the-high-seas",
    "disc-3.picking-up-the-trail",
    "disc-3.forgotten-continent",
    "disc-3.desert-palace",
    "disc-3.lost-continent",
    "disc-3.aerial-exploration",
    "disc-3.ipsens-castle",
    "disc-4.return-to-gaia",
    "disc-4.memoria"
  ],
  "game-item.fairy-flute": [
    "disc-2.conde-petie-mountain-path",
    "disc-3.forgotten-continent",
    "disc-3.desert-palace"
  ],
  "game-item.sirens-flute": [
    "disc-4.return-to-gaia",
    "disc-4.memoria"
  ],
  "game-item.running-shoes": [
    "disc-2.return-to-alexandria",
    "disc-3.aerial-exploration",
    "disc-4.return-to-gaia",
    "disc-4.memoria"
  ],
  "game-item.emerald": [
    "disc-2.cleyra",
    "disc-2.journey-to-iifa-tree",
    "disc-3.forgotten-continent"
  ],
  "game-item.tiger-racket": [
    "disc-3.on-the-high-seas"
  ],
  "game-item.cypress-pile": [
    "disc-3.on-the-high-seas",
    "disc-3.forgotten-continent",
    "disc-3.desert-palace",
    "disc-3.lost-continent"
  ],
  "game-item.mace-of-zeus": [
    "disc-4.memoria"
  ],
  "game-item.leather-hat": [
    "disc-1.alexandria",
    "disc-1.evil-forest",
    "disc-1.village-of-dali",
    "disc-2.outer-continent"
  ],
  "game-item.mages-hat": [
    "disc-2.cleyra",
    "disc-2.return-to-lindblum",
    "disc-2.journey-to-outer-continent"
  ],
  "game-item.ice-staff": [
    "disc-1.journey-to-burmecia",
    "disc-2.treno",
    "disc-2.cleyra",
    "disc-2.return-to-lindblum",
    "disc-2.outer-continent",
    "disc-3.the-home-front",
    "disc-3.on-the-high-seas"
  ],
  "game-item.high-mage-staff": [
    "disc-3.aerial-exploration",
    "disc-4.return-to-gaia"
  ],
  "game-item.black-belt": [
    "disc-2.treno",
    "disc-2.magdalene-forest",
    "disc-3.card-tournament",
    "disc-3.on-the-high-seas",
    "disc-3.aerial-exploration",
    "disc-4.return-to-gaia",
    "disc-4.memoria"
  ],
  "game-item.black-robe": [
    "disc-3.on-the-high-seas",
    "disc-3.aerial-exploration",
    "disc-4.return-to-gaia",
    "disc-4.memoria"
  ],
  "game-item.aegis-gloves": [
    "disc-4.return-to-gaia"
  ],
  "game-item.blood-sword": [
    "disc-2.treno",
    "disc-4.memoria"
  ],
  "game-item.excalibur": [
    "disc-4.return-to-gaia"
  ],
  "game-item.excalibur-ii": [
    "disc-4.memoria"
  ],
  "game-item.gold-helm": [
    "disc-2.cleyra",
    "disc-3.the-home-front",
    "disc-3.card-tournament",
    "disc-4.return-to-gaia"
  ],
  "game-item.mythril-sword": [
    "disc-1.burmecia",
    "disc-2.treno",
    "disc-3.on-the-high-seas"
  ],
  "game-item.ragnarok": [
    "disc-3.aerial-exploration"
  ],
  "game-item.ultima-sword": [
    "disc-4.return-to-gaia",
    "disc-4.memoria"
  ],
  "game-item.ultima-weapon": [
    "disc-4.return-to-gaia"
  ],
  "game-item.the-tower": [
    "disc-4.memoria"
  ],
  "game-item.cats-claws": [
    "disc-2.return-to-madain-sari",
    "disc-3.the-home-front",
    "disc-3.card-tournament",
    "disc-3.ipsens-castle"
  ],
  "game-item.leather-plate": [
    "disc-1.village-of-dali",
    "disc-1.lindblum",
    "disc-2.treno",
    "disc-2.return-to-lindblum",
    "disc-2.outer-continent",
    "disc-3.picking-up-the-trail"
  ],
  "game-item.kaiser-knuckles": [
    "disc-3.on-the-high-seas",
    "disc-3.portal-to-another-world",
    "disc-4.return-to-gaia"
  ],
  "game-item.mythril-claws": [
    "disc-3.forgotten-continent",
    "disc-3.desert-palace",
    "disc-3.ipsens-castle"
  ],
  "game-item.dragons-claws": [
    "disc-3.on-the-high-seas"
  ],
  "game-item.rune-claws": [
    "disc-4.memoria"
  ],
  "game-item.robe-of-lords": [
    "disc-3.aerial-exploration",
    "disc-4.return-to-gaia",
    "disc-4.memoria",
    "disc-4.final-preparations"
  ],
  "game-item.leather-shirt": [
    "disc-1.alexandria",
    "disc-1.village-of-dali"
  ],
  "game-item.lapis-lazuli": [
    "disc-3.the-home-front",
    "disc-3.the-aftermath",
    "disc-3.forgotten-continent",
    "disc-4.return-to-gaia",
    "disc-4.memoria"
  ],
  "game-item.diamond": [
    "disc-2.outer-continent",
    "disc-3.aerial-exploration",
    "disc-3.portal-to-another-world"
  ],
  "game-item.protect-ring": [
    "disc-1.exploring-lindblum-kingdom",
    "disc-3.on-the-high-seas",
    "disc-3.aerial-exploration",
    "disc-4.memoria",
    "disc-4.final-preparations"
  ],
  "game-item.chain-plate": [
    "disc-1.burmecia",
    "disc-2.treno",
    "disc-2.journey-to-cleyra",
    "disc-2.cleyra",
    "disc-2.return-to-lindblum",
    "disc-2.journey-to-outer-continent",
    "disc-2.outer-continent",
    "disc-3.picking-up-the-trail"
  ],
  "game-item.bandana": [
    "disc-2.treno",
    "disc-2.cleyra",
    "disc-2.return-to-lindblum",
    "disc-2.journey-to-outer-continent",
    "disc-2.outer-continent",
    "disc-3.picking-up-the-trail"
  ],
  "game-item.mythril-vest": [
    "disc-2.cleyra",
    "disc-2.pinnacle-rocks",
    "disc-2.return-to-lindblum",
    "disc-2.journey-to-outer-continent",
    "disc-2.outer-continent",
    "disc-3.picking-up-the-trail",
    "disc-3.lost-continent"
  ],
  "game-item.green-beret": [
    "disc-3.forgotten-continent",
    "disc-3.desert-palace"
  ],
  "game-item.gold-armor": [
    "disc-3.forgotten-continent",
    "disc-3.desert-palace",
    "disc-3.lost-continent"
  ],
  "game-item.plate-mail": [
    "disc-3.the-home-front",
    "disc-3.card-tournament",
    "disc-3.on-the-high-seas",
    "disc-3.forgotten-continent",
    "disc-3.desert-palace"
  ],
  "game-item.judo-uniform": [
    "disc-3.forgotten-continent",
    "disc-3.desert-palace",
    "disc-3.lost-continent"
  ],
  "game-item.diamond-gloves": [
    "disc-2.outer-continent",
    "disc-3.forgotten-continent",
    "disc-3.desert-palace",
    "disc-3.lost-continent"
  ],
  "game-item.silver-fork": [
    "disc-2.return-to-alexandria",
    "disc-2.journey-to-outer-continent",
    "disc-3.lost-continent"
  ],
  "game-item.fork": [
    "disc-1.lindblum",
    "disc-1.exploring-lindblum-kingdom",
    "disc-2.treno",
    "disc-3.aerial-exploration",
    "disc-3.ipsens-castle",
    "disc-4.return-to-gaia"
  ],
  "game-item.gastro-fork": [
    "disc-4.return-to-gaia"
  ],
  "game-item.egoists-armlet": [
    "disc-3.the-aftermath",
    "disc-3.aerial-exploration",
    "disc-4.return-to-gaia"
  ],
  "game-item.power-wrist": [
    "disc-4.return-to-gaia"
  ],
  "game-item.kaiser-helm": [
    "disc-4.return-to-gaia"
  ],
  "game-item.ninja-gear": [
    "disc-3.portal-to-another-world",
    "disc-4.return-to-gaia"
  ],
  "game-item.dragon-mail": [
    "disc-3.portal-to-another-world",
    "disc-4.return-to-gaia"
  ],
  "game-item.holy-miter": [
    "disc-3.aerial-exploration",
    "disc-3.portal-to-another-world",
    "disc-4.return-to-gaia"
  ],
  "game-item.dark-gear": [
    "disc-3.portal-to-another-world",
    "disc-4.return-to-gaia"
  ],
  "game-item.genji-armor": [
    "disc-3.aerial-exploration",
    "disc-4.memoria"
  ],
  "game-item.genji-gloves": [
    "disc-3.on-the-high-seas",
    "disc-4.memoria"
  ],
  "game-item.twist-headband": [
    "disc-3.the-home-front",
    "disc-3.aerial-exploration",
    "disc-4.return-to-gaia"
  ],
  "game-item.genji-helmet": [
    "disc-3.forgotten-continent",
    "disc-4.memoria"
  ],
  "game-item.extension": [
    "disc-2.outer-continent",
    "disc-3.card-tournament",
    "disc-3.on-the-high-seas",
    "disc-3.aerial-exploration"
  ],
  "game-item.magician-robe": [
    "disc-2.treno",
    "disc-3.the-home-front",
    "disc-3.card-tournament",
    "disc-3.on-the-high-seas",
    "disc-3.aerial-exploration",
    "disc-4.return-to-gaia"
  ],
  "game-item.promist-ring": [
    "disc-3.on-the-high-seas",
    "disc-3.desert-palace",
    "disc-3.aerial-exploration"
  ],
  "game-item.thief-gloves": [
    "disc-3.on-the-high-seas",
    "disc-3.aerial-exploration"
  ],
  "game-item.mythril-gloves": [
    "disc-1.lindblum",
    "disc-1.journey-to-burmecia",
    "disc-2.journey-to-treno",
    "disc-2.treno",
    "disc-2.journey-to-cleyra",
    "disc-2.cleyra",
    "disc-2.return-to-lindblum",
    "disc-3.the-home-front",
    "disc-4.return-to-gaia"
  ],
  "game-item.thunder-gloves": [
    "disc-2.cleyra",
    "disc-2.return-to-lindblum",
    "disc-2.journey-to-outer-continent",
    "disc-3.the-home-front"
  ],
  "game-item.mythril-helm": [
    "disc-2.cleyra",
    "disc-2.return-to-lindblum",
    "disc-2.journey-to-outer-continent",
    "disc-3.the-home-front"
  ],
  "game-item.barbut": [
    "disc-2.journey-to-treno",
    "disc-2.treno",
    "disc-2.journey-to-cleyra",
    "disc-3.the-home-front"
  ],
  "game-item.bronze-vest": [
    "disc-1.lindblum",
    "disc-1.journey-to-burmecia",
    "disc-2.journey-to-treno",
    "disc-2.treno",
    "disc-2.journey-to-cleyra",
    "disc-2.return-to-lindblum"
  ]
};

export const actionAbilityRouteSummaries: ActionAbilityRouteSummary[] = [
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-2.return-to-alexandria",
    "method": "steal",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.opal",
    "chapterId": "disc-3.forgotten-continent",
    "method": "drop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.amethyst",
    "chapterId": "disc-3.portal-to-another-world",
    "method": "drop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.amethyst",
    "chapterId": "disc-3.forgotten-continent",
    "method": "steal",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.amethyst",
    "chapterId": "disc-3.forgotten-continent",
    "method": "drop",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.peridot",
    "chapterId": "disc-3.forgotten-continent",
    "method": "steal",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-3.forgotten-continent",
    "method": "steal",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.peridot",
    "chapterId": "disc-3.forgotten-continent",
    "method": "drop",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.opal",
    "chapterId": "disc-3.forgotten-continent",
    "method": "steal",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.opal",
    "chapterId": "disc-3.forgotten-continent",
    "method": "drop",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.sapphire",
    "chapterId": "disc-3.forgotten-continent",
    "method": "steal",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.sapphire",
    "chapterId": "disc-3.forgotten-continent",
    "method": "drop",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.topaz",
    "chapterId": "disc-3.forgotten-continent",
    "method": "steal",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.topaz",
    "chapterId": "disc-3.forgotten-continent",
    "method": "drop",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.gaia-gear",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "chocograph",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.opal",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "chocograph",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.sapphire",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "chocograph",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.topaz",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "chocograph",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.amethyst",
    "chapterId": "disc-3.aerial-exploration",
    "method": "chocograph",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.garnet",
    "chapterId": "disc-3.aerial-exploration",
    "method": "chocograph",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.sapphire",
    "chapterId": "disc-3.aerial-exploration",
    "method": "chocograph",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.butterfly-sword",
    "chapterId": "disc-2.treno",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.the-ogre",
    "chapterId": "disc-2.treno",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.peridot",
    "chapterId": "disc-4.return-to-gaia",
    "method": "drop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.multina-racket",
    "chapterId": "disc-2.outer-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.ice-staff",
    "chapterId": "disc-2.outer-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.poison-knuckles",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.multina-racket",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.stardust-rod",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.ice-staff",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.lightning-staff",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.oak-staff",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.magic-armlet",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.lamias-tiara",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.dagger",
    "chapterId": "disc-3.ipsens-castle",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.dagger",
    "chapterId": "disc-2.madain-sari",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.mage-masher",
    "chapterId": "disc-2.outer-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.mage-masher",
    "chapterId": "disc-2.madain-sari",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.multina-racket",
    "chapterId": "disc-2.madain-sari",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.ultima-weapon",
    "chapterId": "disc-4.return-to-gaia",
    "method": "fixed-pickup",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.the-tower",
    "chapterId": "disc-4.memoria",
    "method": "fixed-pickup",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.cats-claws",
    "chapterId": "disc-2.return-to-madain-sari",
    "method": "starting-equipment",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.cats-claws",
    "chapterId": "disc-3.ipsens-castle",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.cats-claws",
    "chapterId": "disc-3.the-home-front",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.cats-claws",
    "chapterId": "disc-3.card-tournament",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.rune-claws",
    "chapterId": "disc-4.memoria",
    "method": "fixed-pickup",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.kaiser-knuckles",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "chocograph",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.kaiser-knuckles",
    "chapterId": "disc-3.portal-to-another-world",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.ice-lance",
    "chapterId": "disc-3.the-home-front",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.ice-lance",
    "chapterId": "disc-3.aerial-exploration",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.dragons-hair",
    "chapterId": "disc-3.forgotten-continent",
    "method": "fixed-pickup",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.leather-plate",
    "chapterId": "disc-3.picking-up-the-trail",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.fairy-flute",
    "chapterId": "disc-3.forgotten-continent",
    "method": "mogshop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.mythril-claws",
    "chapterId": "disc-3.forgotten-continent",
    "method": "mogshop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.trident",
    "chapterId": "disc-3.forgotten-continent",
    "method": "mogshop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.diamond-sword",
    "chapterId": "disc-3.forgotten-continent",
    "method": "mogshop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.fairy-flute",
    "chapterId": "disc-3.desert-palace",
    "method": "mogshop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.mythril-claws",
    "chapterId": "disc-3.desert-palace",
    "method": "mogshop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.trident",
    "chapterId": "disc-3.desert-palace",
    "method": "mogshop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.diamond-sword",
    "chapterId": "disc-3.desert-palace",
    "method": "mogshop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.diamond-sword",
    "chapterId": "disc-3.lost-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.flame-saber",
    "chapterId": "disc-3.lost-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.heavy-lance",
    "chapterId": "disc-3.lost-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.scissor-fangs",
    "chapterId": "disc-3.lost-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.black-hood",
    "chapterId": "disc-3.lost-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.asuras-rod",
    "chapterId": "disc-3.lost-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.zorlin-shape",
    "chapterId": "disc-3.lost-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.hamelin",
    "chapterId": "disc-3.lost-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.octagon-rod",
    "chapterId": "disc-3.lost-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.asuras-rod",
    "chapterId": "disc-3.aerial-exploration",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.hamelin",
    "chapterId": "disc-3.aerial-exploration",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.octagon-rod",
    "chapterId": "disc-3.aerial-exploration",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.obelisk",
    "chapterId": "disc-3.aerial-exploration",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.rune-blade",
    "chapterId": "disc-3.aerial-exploration",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.tiger-fangs",
    "chapterId": "disc-3.aerial-exploration",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.mage-masher",
    "chapterId": "disc-3.aerial-exploration",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.zorlin-shape",
    "chapterId": "disc-3.aerial-exploration",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.mythril-racket",
    "chapterId": "disc-3.aerial-exploration",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.lamias-tiara",
    "chapterId": "disc-3.aerial-exploration",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.gaia-gear",
    "chapterId": "disc-3.aerial-exploration",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.magic-armlet",
    "chapterId": "disc-3.aerial-exploration",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.magic-racket",
    "chapterId": "disc-3.aerial-exploration",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.ice-staff",
    "chapterId": "disc-3.the-home-front",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.gold-helm",
    "chapterId": "disc-3.the-home-front",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.butterfly-sword",
    "chapterId": "disc-1.lindblum",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.the-ogre",
    "chapterId": "disc-1.lindblum",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.butterfly-sword",
    "chapterId": "disc-2.return-to-lindblum",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.the-ogre",
    "chapterId": "disc-2.return-to-lindblum",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.exploda",
    "chapterId": "disc-2.return-to-lindblum",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.butterfly-sword",
    "chapterId": "disc-2.outer-continent",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.the-ogre",
    "chapterId": "disc-2.outer-continent",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.exploda",
    "chapterId": "disc-2.outer-continent",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.rune-tooth",
    "chapterId": "disc-2.outer-continent",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.barette",
    "chapterId": "disc-2.outer-continent",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.barette",
    "chapterId": "disc-2.return-to-lindblum",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.barette",
    "chapterId": "disc-3.the-home-front",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.barette",
    "chapterId": "disc-3.the-aftermath",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.barette",
    "chapterId": "disc-3.card-tournament",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.barette",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.mage-staff",
    "chapterId": "disc-1.alexandria",
    "method": "starting-equipment",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.mage-staff",
    "chapterId": "disc-1.village-of-dali",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.mage-staff",
    "chapterId": "disc-2.outer-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.mage-staff",
    "chapterId": "disc-3.ipsens-castle",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.garnet",
    "chapterId": "disc-3.aerial-exploration",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.garnet",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.amethyst",
    "chapterId": "disc-3.aerial-exploration",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.amethyst",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.peridot",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.sapphire",
    "chapterId": "disc-3.aerial-exploration",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.sapphire",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.opal",
    "chapterId": "disc-3.aerial-exploration",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.opal",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.topaz",
    "chapterId": "disc-3.aerial-exploration",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.topaz",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.cachusha",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.coral-ring",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.angel-bless",
    "chapterId": "disc-3.aerial-exploration",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.sargatanas",
    "chapterId": "disc-3.aerial-exploration",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.black-belt",
    "chapterId": "disc-3.aerial-exploration",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.magic-racket",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.magic-racket",
    "chapterId": "disc-3.forgotten-continent",
    "method": "mogshop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.magic-racket",
    "chapterId": "disc-3.desert-palace",
    "method": "mogshop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.magic-racket",
    "chapterId": "disc-3.lost-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.white-robe",
    "chapterId": "disc-3.aerial-exploration",
    "method": "chocograph",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.white-robe",
    "chapterId": "disc-3.aerial-exploration",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.light-robe",
    "chapterId": "disc-3.aerial-exploration",
    "method": "chocograph",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.reflect-ring",
    "chapterId": "disc-2.treno",
    "method": "auction",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.reflect-ring",
    "chapterId": "disc-2.magdalene-forest",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.reflect-ring",
    "chapterId": "disc-3.the-home-front",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.reflect-ring",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.reflect-ring",
    "chapterId": "disc-3.aerial-exploration",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.wizard-rod",
    "chapterId": "disc-4.return-to-gaia",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.sirens-flute",
    "chapterId": "disc-4.return-to-gaia",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.high-mage-staff",
    "chapterId": "disc-4.return-to-gaia",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.thief-hat",
    "chapterId": "disc-4.return-to-gaia",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.orichalcon",
    "chapterId": "disc-4.return-to-gaia",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.defender",
    "chapterId": "disc-4.return-to-gaia",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.ultima-sword",
    "chapterId": "disc-4.return-to-gaia",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.holy-lance",
    "chapterId": "disc-4.return-to-gaia",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.avenger",
    "chapterId": "disc-4.return-to-gaia",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.kaiser-knuckles",
    "chapterId": "disc-4.return-to-gaia",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.mythril-racket",
    "chapterId": "disc-4.return-to-gaia",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.magic-armlet",
    "chapterId": "disc-4.return-to-gaia",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.dragon-wrist",
    "chapterId": "disc-4.return-to-gaia",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.aegis-gloves",
    "chapterId": "disc-4.return-to-gaia",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.lamias-tiara",
    "chapterId": "disc-4.return-to-gaia",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.mage-masher",
    "chapterId": "disc-1.lindblum",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.dagger",
    "chapterId": "disc-1.lindblum",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.coral-ring",
    "chapterId": "disc-1.lindblum",
    "method": "quest-reward",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.rod",
    "chapterId": "disc-1.alexandria",
    "method": "starting-equipment",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.rod",
    "chapterId": "disc-1.village-of-dali",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.rod",
    "chapterId": "disc-1.lindblum",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.rod",
    "chapterId": "disc-3.ipsens-castle",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.coral-ring",
    "chapterId": "disc-2.return-to-lindblum",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.coral-ring",
    "chapterId": "disc-2.magdalene-forest",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.coral-ring",
    "chapterId": "disc-3.the-home-front",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.coral-ring",
    "chapterId": "disc-2.treno",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.coral-ring",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.coral-ring",
    "chapterId": "disc-3.aerial-exploration",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.zorlin-shape",
    "chapterId": "disc-4.return-to-gaia",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.tiger-fangs",
    "chapterId": "disc-4.return-to-gaia",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.dagger",
    "chapterId": "disc-3.portal-to-another-world",
    "method": "mogshop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.mage-masher",
    "chapterId": "disc-3.portal-to-another-world",
    "method": "mogshop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.orichalcon",
    "chapterId": "disc-3.portal-to-another-world",
    "method": "mogshop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.defender",
    "chapterId": "disc-3.portal-to-another-world",
    "method": "mogshop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.holy-lance",
    "chapterId": "disc-3.portal-to-another-world",
    "method": "mogshop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.mythril-racket",
    "chapterId": "disc-3.portal-to-another-world",
    "method": "mogshop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.dragon-wrist",
    "chapterId": "disc-3.portal-to-another-world",
    "method": "mogshop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.gladius",
    "chapterId": "disc-3.portal-to-another-world",
    "method": "mogshop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.zorlin-shape",
    "chapterId": "disc-3.portal-to-another-world",
    "method": "mogshop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.avenger",
    "chapterId": "disc-3.portal-to-another-world",
    "method": "mogshop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.partisan",
    "chapterId": "disc-2.cleyra",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.multina-racket",
    "chapterId": "disc-2.cleyra",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.mythril-rod",
    "chapterId": "disc-2.cleyra",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.flame-staff",
    "chapterId": "disc-2.cleyra",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.ice-staff",
    "chapterId": "disc-2.cleyra",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.mages-hat",
    "chapterId": "disc-2.cleyra",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.dagger",
    "chapterId": "disc-2.return-to-lindblum",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.partisan",
    "chapterId": "disc-2.return-to-lindblum",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.multina-racket",
    "chapterId": "disc-2.return-to-lindblum",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.flame-staff",
    "chapterId": "disc-2.return-to-lindblum",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.ice-staff",
    "chapterId": "disc-2.return-to-lindblum",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.mages-hat",
    "chapterId": "disc-2.return-to-lindblum",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.mage-masher",
    "chapterId": "disc-2.return-to-lindblum",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.gold-helm",
    "chapterId": "disc-3.card-tournament",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.leather-hat",
    "chapterId": "disc-1.evil-forest",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.dagger",
    "chapterId": "disc-1.village-of-dali",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-1.ice-cavern",
    "method": "steal",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-1.village-of-dali",
    "method": "steal",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-2.journey-to-cleyra",
    "method": "steal",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.amethyst",
    "chapterId": "disc-3.ipsens-castle",
    "method": "drop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.opal",
    "chapterId": "disc-3.ipsens-castle",
    "method": "drop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-3.ipsens-castle",
    "method": "steal",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.sapphire",
    "chapterId": "disc-3.ipsens-castle",
    "method": "drop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.peridot",
    "chapterId": "disc-3.ipsens-castle",
    "method": "drop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.topaz",
    "chapterId": "disc-3.ipsens-castle",
    "method": "drop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.peridot",
    "chapterId": "disc-3.lost-continent",
    "method": "drop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.topaz",
    "chapterId": "disc-3.lost-continent",
    "method": "steal",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-3.lost-continent",
    "method": "steal",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.topaz",
    "chapterId": "disc-3.lost-continent",
    "method": "drop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.sapphire",
    "chapterId": "disc-3.desert-palace",
    "method": "drop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-3.desert-palace",
    "method": "steal",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.amethyst",
    "chapterId": "disc-3.desert-palace",
    "method": "drop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.sapphire",
    "chapterId": "disc-3.lost-continent",
    "method": "drop",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.garnet",
    "chapterId": "disc-3.portal-to-another-world",
    "method": "steal",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-3.portal-to-another-world",
    "method": "steal",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.garnet",
    "chapterId": "disc-3.portal-to-another-world",
    "method": "drop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.topaz",
    "chapterId": "disc-3.portal-to-another-world",
    "method": "drop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.dragon-wrist",
    "chapterId": "disc-4.second-battle-of-iifa-tree",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.opal",
    "chapterId": "disc-3.portal-to-another-world",
    "method": "steal",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.opal",
    "chapterId": "disc-3.portal-to-another-world",
    "method": "drop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-3.forgotten-continent",
    "method": "steal",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-3.card-tournament",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-2.journey-to-treno",
    "method": "steal",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-4.return-to-gaia",
    "method": "steal",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.sapphire",
    "chapterId": "disc-3.picking-up-the-trail",
    "method": "drop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-4.memoria",
    "method": "steal",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.garnet",
    "chapterId": "disc-4.memoria",
    "method": "steal",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.sapphire",
    "chapterId": "disc-4.memoria",
    "method": "drop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.garnet",
    "chapterId": "disc-4.memoria",
    "method": "drop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.amethyst",
    "chapterId": "disc-4.memoria",
    "method": "drop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.topaz",
    "chapterId": "disc-4.memoria",
    "method": "drop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.opal",
    "chapterId": "disc-4.memoria",
    "method": "drop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-1.village-of-dali",
    "method": "steal",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-1.exploring-lindblum-kingdom",
    "method": "steal",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-2.conde-petie-mountain-path",
    "method": "steal",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.sapphire",
    "chapterId": "disc-2.conde-petie-mountain-path",
    "method": "drop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-1.evil-forest",
    "method": "steal",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-1.journey-to-burmecia",
    "method": "steal",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-2.cleyra",
    "method": "steal",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-2.cleyra",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.multina-racket",
    "chapterId": "disc-1.journey-to-burmecia",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.multina-racket",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "chest",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.mage-masher",
    "chapterId": "disc-1.alexandria",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.iron-sword",
    "chapterId": "disc-1.evil-forest",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.iron-sword",
    "chapterId": "disc-1.evil-forest",
    "method": "starting-equipment",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.iron-sword",
    "chapterId": "disc-1.alexandria",
    "method": "starting-equipment",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.mage-masher",
    "chapterId": "disc-1.village-of-dali",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.iron-sword",
    "chapterId": "disc-1.village-of-dali",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.mythril-claws",
    "chapterId": "disc-3.ipsens-castle",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.orichalcon",
    "chapterId": "disc-3.ipsens-castle",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.flame-staff",
    "chapterId": "disc-2.journey-to-treno",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.flame-staff",
    "chapterId": "disc-2.cleyra",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.flame-staff",
    "chapterId": "disc-2.treno",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.flame-staff",
    "chapterId": "disc-2.outer-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.flame-staff",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.flame-staff",
    "chapterId": "disc-2.magdalene-forest",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.flame-staff",
    "chapterId": "disc-3.the-home-front",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.mage-masher",
    "chapterId": "disc-3.ipsens-castle",
    "method": "mogshop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.iron-sword",
    "chapterId": "disc-3.ipsens-castle",
    "method": "mogshop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.multina-racket",
    "chapterId": "disc-3.ipsens-castle",
    "method": "mogshop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.n-kai-armlet",
    "chapterId": "disc-3.ipsens-castle",
    "method": "mogshop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.gaia-gear",
    "chapterId": "disc-3.ipsens-castle",
    "method": "mogshop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.partisan",
    "chapterId": "disc-2.journey-to-outer-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.partisan",
    "chapterId": "disc-3.the-home-front",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.partisan",
    "chapterId": "disc-3.card-tournament",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.partisan",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.stardust-rod",
    "chapterId": "disc-2.return-to-lindblum",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.stardust-rod",
    "chapterId": "disc-2.journey-to-outer-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.stardust-rod",
    "chapterId": "disc-2.outer-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.stardust-rod",
    "chapterId": "disc-3.the-home-front",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.stardust-rod",
    "chapterId": "disc-3.card-tournament",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.multina-racket",
    "chapterId": "disc-2.journey-to-outer-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.mages-hat",
    "chapterId": "disc-2.journey-to-outer-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.partisan",
    "chapterId": "disc-2.return-to-alexandria",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.stardust-rod",
    "chapterId": "disc-2.return-to-alexandria",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.barette",
    "chapterId": "disc-1.exploring-lindblum-kingdom",
    "method": "quest-reward",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.barette",
    "chapterId": "disc-3.ipsens-castle",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.barette",
    "chapterId": "disc-3.aerial-exploration",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.ice-brand",
    "chapterId": "disc-2.cleyra",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.ice-brand",
    "chapterId": "disc-2.return-to-alexandria",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.ice-brand",
    "chapterId": "disc-2.return-to-alexandria",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.ice-brand",
    "chapterId": "disc-2.return-to-lindblum",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.ice-brand",
    "chapterId": "disc-2.journey-to-outer-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.ice-brand",
    "chapterId": "disc-3.the-home-front",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.ice-brand",
    "chapterId": "disc-3.card-tournament",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.leather-plate",
    "chapterId": "disc-1.lindblum",
    "method": "hidden-pickup",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.leather-plate",
    "chapterId": "disc-1.village-of-dali",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.leather-plate",
    "chapterId": "disc-2.return-to-lindblum",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.leather-plate",
    "chapterId": "disc-2.treno",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.leather-plate",
    "chapterId": "disc-2.outer-continent",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.the-ogre",
    "chapterId": "disc-2.pinnacle-rocks",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.gold-helm",
    "chapterId": "disc-2.cleyra",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.silk-shirt",
    "chapterId": "disc-1.village-of-dali",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.silk-shirt",
    "chapterId": "disc-1.ice-cavern",
    "method": "starting-equipment",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.silk-shirt",
    "chapterId": "disc-1.evil-forest",
    "method": "starting-equipment",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.silk-shirt",
    "chapterId": "disc-2.madain-sari",
    "method": "starting-equipment",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.silk-shirt",
    "chapterId": "disc-1.ice-cavern",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.silk-shirt",
    "chapterId": "disc-1.alexandria",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.silk-shirt",
    "chapterId": "disc-1.alexandria",
    "method": "quest-reward",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.silk-shirt",
    "chapterId": "disc-2.treno",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.silk-shirt",
    "chapterId": "disc-2.return-to-lindblum",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.silk-shirt",
    "chapterId": "disc-2.outer-continent",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.rebirth-ring",
    "chapterId": "disc-3.card-tournament",
    "method": "quest-reward",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.ribbon",
    "chapterId": "disc-3.lost-continent",
    "method": "quest-reward",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.rebirth-ring",
    "chapterId": "disc-3.aerial-exploration",
    "method": "chocograph",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.ribbon",
    "chapterId": "disc-3.aerial-exploration",
    "method": "chocograph",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.ribbon",
    "chapterId": "disc-4.return-to-gaia",
    "method": "auction",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.ribbon",
    "chapterId": "disc-4.return-to-gaia",
    "method": "quest-reward",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.rebirth-ring",
    "chapterId": "disc-4.the-final-battle",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.white-robe",
    "chapterId": "disc-4.the-final-battle",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.dark-matter",
    "chapterId": "disc-4.final-preparations",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.pumice",
    "chapterId": "disc-4.final-preparations",
    "method": "drop",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.dark-matter",
    "chapterId": "disc-4.final-preparations",
    "method": "drop",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.peridot",
    "chapterId": "disc-2.pinnacle-rocks",
    "method": "quest-reward",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.peridot",
    "chapterId": "disc-2.outer-continent",
    "method": "chocograph",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.peridot",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "chocograph",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.peridot",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "fixed-pickup",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.peridot",
    "chapterId": "disc-2.journey-to-outer-continent",
    "method": "drop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.peridot",
    "chapterId": "disc-2.battle-of-iifa-tree",
    "method": "drop",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.peridot",
    "chapterId": "disc-2.battle-of-iifa-tree",
    "method": "drop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.peridot",
    "chapterId": "disc-2.iifa-tree",
    "method": "drop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.peridot",
    "chapterId": "disc-2.iifa-tree",
    "method": "steal",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.peridot",
    "chapterId": "disc-4.memoria",
    "method": "drop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.kains-lance",
    "chapterId": "disc-4.memoria",
    "method": "hidden-pickup",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.n-kai-armlet",
    "chapterId": "disc-3.desert-palace",
    "method": "fixed-pickup",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.peridot",
    "chapterId": "disc-3.aerial-exploration",
    "method": "synthesis",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.gold-choker",
    "chapterId": "disc-2.treno",
    "method": "synthesis",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.gold-choker",
    "chapterId": "disc-2.return-to-lindblum",
    "method": "synthesis",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.gold-choker",
    "chapterId": "disc-2.outer-continent",
    "method": "synthesis",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.gold-choker",
    "chapterId": "disc-3.the-home-front",
    "method": "synthesis",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.gold-choker",
    "chapterId": "disc-3.card-tournament",
    "method": "synthesis",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.gold-choker",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "synthesis",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.gold-choker",
    "chapterId": "disc-3.aerial-exploration",
    "method": "synthesis",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.gold-choker",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.rebirth-ring",
    "chapterId": "disc-3.aerial-exploration",
    "method": "synthesis",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-1.alexandria",
    "method": "starting-inventory",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-1.alexandria",
    "method": "hidden-pickup",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-1.village-of-dali",
    "method": "hidden-pickup",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-2.return-to-lindblum",
    "method": "hidden-pickup",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-2.cleyra",
    "method": "hidden-pickup",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-2.cleyra",
    "method": "quest-reward",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-2.cleyra",
    "method": "moogle-shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-2.journey-to-outer-continent",
    "method": "moogle-shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.fairy-earrings",
    "chapterId": "disc-2.journey-to-outer-continent",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.lamias-tiara",
    "chapterId": "disc-2.journey-to-outer-continent",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.fairy-earrings",
    "chapterId": "disc-3.desert-palace",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.fairy-earrings",
    "chapterId": "disc-2.outer-continent",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.fairy-earrings",
    "chapterId": "disc-3.the-home-front",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.fairy-earrings",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.fairy-earrings",
    "chapterId": "disc-3.aerial-exploration",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.angel-earrings",
    "chapterId": "disc-3.aerial-exploration",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.fairy-earrings",
    "chapterId": "disc-2.treno",
    "method": "auction",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.fairy-earrings",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "auction",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.fairy-earrings",
    "chapterId": "disc-4.return-to-gaia",
    "method": "auction",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.magic-armlet",
    "chapterId": "disc-2.outer-continent",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.magic-armlet",
    "chapterId": "disc-2.madain-sari",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.magic-armlet",
    "chapterId": "disc-3.the-home-front",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.magic-armlet",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.lamias-tiara",
    "chapterId": "disc-2.outer-continent",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.lamias-tiara",
    "chapterId": "disc-2.madain-sari",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.lamias-tiara",
    "chapterId": "disc-3.the-home-front",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.lamias-tiara",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-2.outer-continent",
    "method": "hidden-pickup",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-2.madain-sari",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-2.treno",
    "method": "quest-reward",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-2.outer-continent",
    "method": "chocograph",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-3.aerial-exploration",
    "method": "chocograph",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-1.exploring-lindblum-kingdom",
    "method": "quest-reward",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-1.exploring-lindblum-kingdom",
    "method": "point-redemption",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-4.return-to-gaia",
    "method": "quest-reward",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-4.memoria",
    "method": "synthesis",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-3.breaking-the-seal",
    "method": "drop",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.avenger",
    "chapterId": "disc-3.breaking-the-seal",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.rubber-suit",
    "chapterId": "disc-3.breaking-the-seal",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-2.iifa-tree",
    "method": "drop",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-4.memoria",
    "method": "drop",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-3.the-home-front",
    "method": "hidden-pickup",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.phoenix-pinion",
    "chapterId": "disc-3.the-home-front",
    "method": "moogle-shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.magician-shoes",
    "chapterId": "disc-2.cleyra",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.magician-shoes",
    "chapterId": "disc-2.cleyra",
    "method": "chest",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.magician-shoes",
    "chapterId": "disc-2.return-to-lindblum",
    "method": "synthesis",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.magician-shoes",
    "chapterId": "disc-2.magdalene-forest",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.magician-shoes",
    "chapterId": "disc-3.the-home-front",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.magician-shoes",
    "chapterId": "disc-3.card-tournament",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.magician-shoes",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.magician-shoes",
    "chapterId": "disc-3.aerial-exploration",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.mythril-sword",
    "chapterId": "disc-2.treno",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.mythril-sword",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.black-hood",
    "chapterId": "disc-3.desert-palace",
    "method": "fixed-pickup",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.diamond-sword",
    "chapterId": "disc-3.forgotten-continent",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.gaia-gear",
    "chapterId": "disc-3.forgotten-continent",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.feather-boots",
    "chapterId": "disc-3.forgotten-continent",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.feather-boots",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "chocograph",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.n-kai-armlet",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "chocograph",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.feather-boots",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "auction",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.feather-boots",
    "chapterId": "disc-4.return-to-gaia",
    "method": "auction",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.feather-boots",
    "chapterId": "disc-4.memoria",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.wizard-rod",
    "chapterId": "disc-4.memoria",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.ultima-sword",
    "chapterId": "disc-4.memoria",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.masamune",
    "chapterId": "disc-4.memoria",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.blood-sword",
    "chapterId": "disc-4.memoria",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.sirens-flute",
    "chapterId": "disc-4.memoria",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.black-robe",
    "chapterId": "disc-4.memoria",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.black-belt",
    "chapterId": "disc-4.memoria",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.duel-claws",
    "chapterId": "disc-4.memoria",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.blood-sword",
    "chapterId": "disc-2.treno",
    "method": "quest-reward",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.black-belt",
    "chapterId": "disc-2.treno",
    "method": "quest-reward",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.black-belt",
    "chapterId": "disc-2.magdalene-forest",
    "method": "hidden-pickup",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.black-robe",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "fixed-pickup",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.black-robe",
    "chapterId": "disc-3.aerial-exploration",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.black-robe",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.feather-boots",
    "chapterId": "disc-3.the-home-front",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.feather-boots",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.feather-boots",
    "chapterId": "disc-3.aerial-exploration",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.emerald",
    "chapterId": "disc-2.cleyra",
    "method": "quest-reward",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.emerald",
    "chapterId": "disc-2.journey-to-iifa-tree",
    "method": "quest-reward",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.emerald",
    "chapterId": "disc-3.forgotten-continent",
    "method": "moogle-shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.holy-lance",
    "chapterId": "disc-3.forgotten-continent",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.dark-matter",
    "chapterId": "disc-3.card-tournament",
    "method": "auction",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.angel-earrings",
    "chapterId": "disc-3.portal-to-another-world",
    "method": "hidden-pickup",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.angel-earrings",
    "chapterId": "disc-3.trouble-on-the-home-front",
    "method": "quest-reward",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.dragon-wrist",
    "chapterId": "disc-3.portal-to-another-world",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.mythril-racket",
    "chapterId": "disc-3.portal-to-another-world",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.reflect-ring",
    "chapterId": "disc-4.memoria",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.running-shoes",
    "chapterId": "disc-4.memoria",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.running-shoes",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.running-shoes",
    "chapterId": "disc-3.aerial-exploration",
    "method": "hidden-pickup",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.running-shoes",
    "chapterId": "disc-3.aerial-exploration",
    "method": "quest-reward",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.running-shoes",
    "chapterId": "disc-2.return-to-alexandria",
    "method": "drop",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.gaia-gear",
    "chapterId": "disc-3.lost-continent",
    "method": "fixed-pickup",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.opal",
    "chapterId": "disc-3.lost-continent",
    "method": "drop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.germinas-boots",
    "chapterId": "disc-1.burmecia",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.germinas-boots",
    "chapterId": "disc-1.exploring-lindblum-kingdom",
    "method": "chocograph",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.mythril-spear",
    "chapterId": "disc-1.burmecia",
    "method": "fixed-pickup",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.mythril-spear",
    "chapterId": "disc-2.treno",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.mythril-spear",
    "chapterId": "disc-3.lost-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.mythril-spear",
    "chapterId": "disc-3.ipsens-castle",
    "method": "mogshop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.lightning-staff",
    "chapterId": "disc-1.burmecia",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.lightning-staff",
    "chapterId": "disc-2.journey-to-treno",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.lightning-staff",
    "chapterId": "disc-2.treno",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.lightning-staff",
    "chapterId": "disc-2.return-to-lindblum",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.lightning-staff",
    "chapterId": "disc-2.outer-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.lightning-staff",
    "chapterId": "disc-2.magdalene-forest",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.lightning-staff",
    "chapterId": "disc-3.the-home-front",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.air-racket",
    "chapterId": "disc-2.journey-to-treno",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.air-racket",
    "chapterId": "disc-2.treno",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.air-racket",
    "chapterId": "disc-3.ipsens-castle",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.power-belt",
    "chapterId": "disc-2.treno",
    "method": "quest-reward",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.power-belt",
    "chapterId": "disc-2.return-to-lindblum",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.power-belt",
    "chapterId": "disc-2.outer-continent",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.power-belt",
    "chapterId": "disc-3.the-home-front",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.power-belt",
    "chapterId": "disc-3.card-tournament",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.power-belt",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.power-belt",
    "chapterId": "disc-3.aerial-exploration",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.power-belt",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.glass-buckle",
    "chapterId": "disc-1.lindblum",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.glass-buckle",
    "chapterId": "disc-2.treno",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.glass-buckle",
    "chapterId": "disc-2.return-to-lindblum",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.glass-buckle",
    "chapterId": "disc-2.outer-continent",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.glass-buckle",
    "chapterId": "disc-3.the-home-front",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.glass-buckle",
    "chapterId": "disc-3.card-tournament",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.glass-buckle",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.glass-buckle",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.leather-wrist",
    "chapterId": "disc-2.madain-sari",
    "method": "starting-equipment",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.leather-wrist",
    "chapterId": "disc-1.ice-cavern",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.leather-wrist",
    "chapterId": "disc-1.village-of-dali",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.leather-wrist",
    "chapterId": "disc-1.lindblum",
    "method": "fixed-pickup",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.leather-wrist",
    "chapterId": "disc-1.evil-forest",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.leather-wrist",
    "chapterId": "disc-1.village-of-dali",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.leather-wrist",
    "chapterId": "disc-1.lindblum",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.leather-wrist",
    "chapterId": "disc-2.treno",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.leather-wrist",
    "chapterId": "disc-2.return-to-lindblum",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.leather-wrist",
    "chapterId": "disc-2.outer-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.fairy-flute",
    "chapterId": "disc-2.conde-petie-mountain-path",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.cotton-robe",
    "chapterId": "disc-1.exploring-lindblum-kingdom",
    "method": "chocograph",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.cotton-robe",
    "chapterId": "disc-1.lindblum",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.cotton-robe",
    "chapterId": "disc-2.treno",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.cotton-robe",
    "chapterId": "disc-2.outer-continent",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.cotton-robe",
    "chapterId": "disc-3.the-home-front",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.cotton-robe",
    "chapterId": "disc-3.aerial-exploration",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.cotton-robe",
    "chapterId": "disc-2.return-to-lindblum",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.cotton-robe",
    "chapterId": "disc-3.card-tournament",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.cotton-robe",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.cotton-robe",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.white-robe",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.black-robe",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.cotton-robe",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.magus-hat",
    "chapterId": "disc-1.journey-to-burmecia",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.magus-hat",
    "chapterId": "disc-1.journey-to-burmecia",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.ice-staff",
    "chapterId": "disc-1.journey-to-burmecia",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.ice-staff",
    "chapterId": "disc-2.cleyra",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.magus-hat",
    "chapterId": "disc-1.burmecia",
    "method": "mogshop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.magus-hat",
    "chapterId": "disc-2.journey-to-cleyra",
    "method": "mogshop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.magus-hat",
    "chapterId": "disc-2.journey-to-treno",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.magus-hat",
    "chapterId": "disc-2.treno",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.magus-hat",
    "chapterId": "disc-2.cleyra",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.magus-hat",
    "chapterId": "disc-2.return-to-lindblum",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.magus-hat",
    "chapterId": "disc-2.outer-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.rubber-helm",
    "chapterId": "disc-1.lindblum",
    "method": "starting-equipment",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.rubber-helm",
    "chapterId": "disc-1.evil-forest",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.rubber-helm",
    "chapterId": "disc-1.village-of-dali",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.rubber-helm",
    "chapterId": "disc-2.journey-to-treno",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.rubber-helm",
    "chapterId": "disc-3.card-tournament",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.rubber-helm",
    "chapterId": "disc-4.return-to-gaia",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.rubber-helm",
    "chapterId": "disc-2.journey-to-treno",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.cachusha",
    "chapterId": "disc-1.exploring-lindblum-kingdom",
    "method": "quest-reward",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.cachusha",
    "chapterId": "disc-3.card-tournament",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.cachusha",
    "chapterId": "disc-2.treno",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.cachusha",
    "chapterId": "disc-2.return-to-lindblum",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.cachusha",
    "chapterId": "disc-2.outer-continent",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.cachusha",
    "chapterId": "disc-3.the-home-front",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.cachusha",
    "chapterId": "disc-3.aerial-exploration",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.priests-racket",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.butterfly-sword",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.the-ogre",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.exploda",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.angel-bless",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.sargatanas",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.masamune",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.black-belt",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.duel-claws",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.rubber-suit",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.light-robe",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.gold-helm",
    "chapterId": "disc-4.return-to-gaia",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.rune-tooth",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.mythril-rod",
    "chapterId": "disc-2.journey-to-treno",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.mythril-rod",
    "chapterId": "disc-2.treno",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.mythril-rod",
    "chapterId": "disc-3.lost-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.mythril-rod",
    "chapterId": "disc-3.ipsens-castle",
    "method": "mogshop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.dagger",
    "chapterId": "disc-1.alexandria",
    "method": "starting-equipment",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.mage-masher",
    "chapterId": "disc-1.ice-cavern",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.gladius",
    "chapterId": "disc-2.magdalene-forest",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.gladius",
    "chapterId": "disc-2.journey-to-outer-continent",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.gladius",
    "chapterId": "disc-2.madain-sari",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.gladius",
    "chapterId": "disc-3.the-home-front",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.gladius",
    "chapterId": "disc-3.card-tournament",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.gladius",
    "chapterId": "disc-3.lost-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.n-kai-armlet",
    "chapterId": "disc-3.lost-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.gladius",
    "chapterId": "disc-3.aerial-exploration",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.n-kai-armlet",
    "chapterId": "disc-3.aerial-exploration",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.coral-sword",
    "chapterId": "disc-2.journey-to-outer-continent",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.coral-sword",
    "chapterId": "disc-3.card-tournament",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.coral-sword",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.dragons-claws",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "chocograph",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.mythril-sword",
    "chapterId": "disc-1.burmecia",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.light-robe",
    "chapterId": "disc-3.portal-to-another-world",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.germinas-boots",
    "chapterId": "disc-2.madain-sari",
    "method": "starting-equipment",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.desert-boots",
    "chapterId": "disc-2.cleyra",
    "method": "starting-equipment",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.desert-boots",
    "chapterId": "disc-2.cleyra",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.leather-hat",
    "chapterId": "disc-1.alexandria",
    "method": "starting-equipment",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.leather-hat",
    "chapterId": "disc-1.alexandria",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.leather-hat",
    "chapterId": "disc-1.evil-forest",
    "method": "starting-equipment",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.leather-hat",
    "chapterId": "disc-1.village-of-dali",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.leather-hat",
    "chapterId": "disc-2.outer-continent",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.desert-boots",
    "chapterId": "disc-1.lindblum",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.desert-boots",
    "chapterId": "disc-2.treno",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.desert-boots",
    "chapterId": "disc-2.return-to-lindblum",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.desert-boots",
    "chapterId": "disc-2.outer-continent",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.desert-boots",
    "chapterId": "disc-3.the-home-front",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.desert-boots",
    "chapterId": "disc-3.card-tournament",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.desert-boots",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.desert-boots",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.germinas-boots",
    "chapterId": "disc-2.treno",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.germinas-boots",
    "chapterId": "disc-2.return-to-lindblum",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.germinas-boots",
    "chapterId": "disc-2.outer-continent",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.germinas-boots",
    "chapterId": "disc-3.the-home-front",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.germinas-boots",
    "chapterId": "disc-3.card-tournament",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.rune-tooth",
    "chapterId": "disc-3.card-tournament",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.the-ogre",
    "chapterId": "disc-3.card-tournament",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.exploda",
    "chapterId": "disc-3.card-tournament",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.angel-bless",
    "chapterId": "disc-3.card-tournament",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.cachusha",
    "chapterId": "disc-3.card-tournament",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.black-belt",
    "chapterId": "disc-3.card-tournament",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.germinas-boots",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.germinas-boots",
    "chapterId": "disc-4.return-to-gaia",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.steepled-hat",
    "chapterId": "disc-1.lindblum",
    "method": "fixed-pickup",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.steepled-hat",
    "chapterId": "disc-1.village-of-dali",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.steepled-hat",
    "chapterId": "disc-1.cargo-ship",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.steepled-hat",
    "chapterId": "disc-2.journey-to-treno",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.steepled-hat",
    "chapterId": "disc-1.lindblum",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.steepled-hat",
    "chapterId": "disc-1.burmecia",
    "method": "mogshop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.steepled-hat",
    "chapterId": "disc-2.journey-to-cleyra",
    "method": "mogshop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.steepled-hat",
    "chapterId": "disc-2.journey-to-treno",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.steepled-hat",
    "chapterId": "disc-2.outer-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.steepled-hat",
    "chapterId": "disc-4.return-to-gaia",
    "method": "mogshop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.oak-staff",
    "chapterId": "disc-2.return-to-alexandria",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.oak-staff",
    "chapterId": "disc-2.iifa-tree",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.oak-staff",
    "chapterId": "disc-1.journey-to-burmecia",
    "method": "chocograph",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.oak-staff",
    "chapterId": "disc-2.outer-continent",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.oak-staff",
    "chapterId": "disc-2.outer-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.oak-staff",
    "chapterId": "disc-3.the-home-front",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.oak-staff",
    "chapterId": "disc-3.card-tournament",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.oak-staff",
    "chapterId": "disc-3.ipsens-castle",
    "method": "mogshop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.healing-rod",
    "chapterId": "disc-2.iifa-tree",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.lamias-flute",
    "chapterId": "disc-2.iifa-tree",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.healing-rod",
    "chapterId": "disc-3.forgotten-continent",
    "method": "mogshop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.healing-rod",
    "chapterId": "disc-3.desert-palace",
    "method": "mogshop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.healing-rod",
    "chapterId": "disc-3.the-home-front",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.healing-rod",
    "chapterId": "disc-3.card-tournament",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.healing-rod",
    "chapterId": "disc-3.aerial-exploration",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.lamias-flute",
    "chapterId": "disc-3.the-home-front",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.lamias-flute",
    "chapterId": "disc-3.card-tournament",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.lamias-flute",
    "chapterId": "disc-3.aerial-exploration",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.lamias-flute",
    "chapterId": "disc-3.ipsens-castle",
    "method": "mogshop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.poison-knuckles",
    "chapterId": "disc-2.return-to-madain-sari",
    "method": "steal",
    "availability": "one-time-encounter"
  },
  {
    "itemId": "game-item.poison-knuckles",
    "chapterId": "disc-2.outer-continent",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.poison-knuckles",
    "chapterId": "disc-2.madain-sari",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.poison-knuckles",
    "chapterId": "disc-3.the-home-front",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.poison-knuckles",
    "chapterId": "disc-3.card-tournament",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.poison-knuckles",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.poison-knuckles",
    "chapterId": "disc-3.ipsens-castle",
    "method": "mogshop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.ruby",
    "chapterId": "disc-2.iifa-tree",
    "method": "quest-reward",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.ruby",
    "chapterId": "disc-4.return-to-gaia",
    "method": "mogshop",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.moonstone",
    "chapterId": "disc-1.alexandria",
    "method": "quest-reward",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.moonstone",
    "chapterId": "disc-2.conde-petie-mountain-path",
    "method": "quest-reward",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.moonstone",
    "chapterId": "disc-3.forgotten-continent",
    "method": "quest-reward",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.moonstone",
    "chapterId": "disc-4.return-to-gaia",
    "method": "mogshop",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.pumice",
    "chapterId": "disc-4.memoria",
    "method": "synthesis",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.garnet",
    "chapterId": "disc-4.memoria",
    "method": "synthesis",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.amethyst",
    "chapterId": "disc-4.memoria",
    "method": "synthesis",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.peridot",
    "chapterId": "disc-4.memoria",
    "method": "synthesis",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.sapphire",
    "chapterId": "disc-4.memoria",
    "method": "synthesis",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.opal",
    "chapterId": "disc-4.memoria",
    "method": "synthesis",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.topaz",
    "chapterId": "disc-4.memoria",
    "method": "synthesis",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.dagger",
    "chapterId": "disc-2.treno",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.mage-masher",
    "chapterId": "disc-2.treno",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.ice-staff",
    "chapterId": "disc-2.treno",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.the-ogre",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.exploda",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.rune-tooth",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.angel-bless",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.cachusha",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.black-belt",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "synthesis",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.aquamarine",
    "chapterId": "disc-2.battle-of-iifa-tree",
    "method": "quest-reward",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.aquamarine",
    "chapterId": "disc-4.return-to-gaia",
    "method": "fixed-pickup",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.aquamarine",
    "chapterId": "disc-3.aerial-exploration",
    "method": "item-exchange",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.golems-flute",
    "chapterId": "disc-2.madain-sari",
    "method": "starting-equipment",
    "availability": "conditional"
  },
  {
    "itemId": "game-item.golems-flute",
    "chapterId": "disc-3.ipsens-castle",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.golems-flute",
    "chapterId": "disc-2.madain-sari",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.whale-whisker",
    "chapterId": "disc-3.aerial-exploration",
    "method": "chocograph",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.angels-flute",
    "chapterId": "disc-4.memoria",
    "method": "chest",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.tiger-racket",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "fixed-pickup",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.cypress-pile",
    "chapterId": "disc-3.on-the-high-seas",
    "method": "shop",
    "availability": "repeatable"
  },
  {
    "itemId": "game-item.cypress-pile",
    "chapterId": "disc-3.forgotten-continent",
    "method": "mogshop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.cypress-pile",
    "chapterId": "disc-3.desert-palace",
    "method": "mogshop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.cypress-pile",
    "chapterId": "disc-3.lost-continent",
    "method": "shop",
    "availability": "limited-window"
  },
  {
    "itemId": "game-item.mace-of-zeus",
    "chapterId": "disc-4.memoria",
    "method": "fixed-pickup",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.high-mage-staff",
    "chapterId": "disc-3.aerial-exploration",
    "method": "chocograph",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.ragnarok",
    "chapterId": "disc-3.aerial-exploration",
    "method": "chocograph",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.excalibur",
    "chapterId": "disc-4.return-to-gaia",
    "method": "quest-reward",
    "availability": "single-use"
  },
  {
    "itemId": "game-item.excalibur-ii",
    "chapterId": "disc-4.memoria",
    "method": "hidden-pickup",
    "availability": "limited-window"
  }
];
