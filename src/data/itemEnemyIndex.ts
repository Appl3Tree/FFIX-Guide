// Generated from enemies.ts. Run npm run generate:reference-data after changing bestiary records.
import type { EnemyEncounter, EnemyRecord } from "./enemies.ts";

export type ItemEnemyRecord = Pick<EnemyRecord, "id" | "name" | "sourceIds" | "encounterIds" | "steals" | "drops">;
export type ItemEnemyEncounter = Pick<EnemyEncounter, "id" | "chapterId" | "location" | "sourceIds" | "formation">;

export const itemEnemyRecords: ItemEnemyRecord[] = [
  {
    "id": "enemy.type-c",
    "name": "Type C",
    "sourceIds": [
      "gamefaqs-return-to-alexandria-71891",
      "game8-type-c",
      "jegged-return-to-alexandria-castle",
      "ffwiki-type-c",
      "cour89-type-c",
      "ffsky-monster-encyclopedia-t",
      "cavesofnarshe-enemies"
    ],
    "encounterIds": [
      "encounter.return-to-alexandria.type-c-escape"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "ffwiki-type-c",
          "cour89-type-c"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.tent",
        "sourceIds": [
          "ffwiki-type-c",
          "cour89-type-c"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-type-c",
          "cour89-type-c"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-type-c",
          "cour89-type-c"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-type-c",
          "cour89-type-c"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "ffwiki-type-c",
          "cour89-type-c"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.echo-screen",
        "sourceIds": [
          "ffwiki-type-c",
          "cour89-type-c"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "ffwiki-type-c",
          "cour89-type-c"
        ]
      }
    ]
  },
  {
    "id": "enemy.epitaph",
    "name": "Epitaph",
    "sourceIds": [
      "gamefaqs-forgotten-continent-71891",
      "jegged-oeilvert",
      "jegged-bestiary-epitaph",
      "ffwiki-epitaph",
      "cour89-epitaph",
      "ffsky-monster-encyclopedia-e",
      "cavesofnarshe-enemies"
    ],
    "encounterIds": [
      "encounter.oeilvert.epitaph-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "ffwiki-epitaph",
          "cour89-epitaph"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.soft",
        "sourceIds": [
          "ffwiki-epitaph",
          "cour89-epitaph"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-epitaph",
          "cour89-epitaph"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-epitaph",
          "cour89-epitaph"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "ffwiki-epitaph",
          "cour89-epitaph"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.opal",
        "sourceIds": [
          "ffwiki-epitaph",
          "cour89-epitaph"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "ffwiki-epitaph",
          "cour89-epitaph"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "ffwiki-epitaph",
          "cour89-epitaph"
        ]
      }
    ]
  },
  {
    "id": "enemy.yan",
    "name": "Yan (normal)",
    "sourceIds": [
      "gamefaqs-aerial-exploration-71891",
      "ffwiki-yan",
      "jegged-bestiary-yan",
      "cour89-yan",
      "ffsky-monster-encyclopedia-y",
      "cavesofnarshe-enemies"
    ],
    "encounterIds": [
      "encounter.aerial-exploration.vile-island-yan-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "ffwiki-yan",
          "cour89-yan"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-yan",
          "cour89-yan"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-yan",
          "cour89-yan"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "ffwiki-yan",
          "cour89-yan"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "ffwiki-yan",
          "cour89-yan"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "ffwiki-yan",
          "cour89-yan"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "ffwiki-yan",
          "cour89-yan"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-yan",
          "cour89-yan"
        ]
      }
    ]
  },
  {
    "id": "enemy.friendly-yan",
    "name": "Friendly Yan",
    "sourceIds": [
      "gamefaqs-friendly-creatures-71891",
      "gamefaqs-aerial-exploration-71891",
      "jegged-friendly-monsters",
      "cour89-friendly-yan",
      "jinsoku-friendly-yan",
      "ffwiki-yan",
      "opatil-friendly-creature-stats",
      "drslice-friendly-yan",
      "ffsky-monster-encyclopedia-y"
    ],
    "encounterIds": [
      "encounter.aerial-exploration.vile-island-friendly-yan"
    ],
    "steals": [],
    "drops": []
  },
  {
    "id": "enemy.ring-leader",
    "name": "Ring Leader",
    "sourceIds": [
      "gamefaqs-portal-to-another-world-71891",
      "jegged-four-shrines-terra",
      "jegged-bestiary-ring-leader",
      "ign-ring-leader",
      "ffwiki-ring-leader",
      "cour89-ring-leader",
      "ffsky-monster-encyclopedia-r",
      "cavesofnarshe-enemies"
    ],
    "encounterIds": [
      "encounter.portal-to-another-world.ring-leader-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.echo-screen",
        "sourceIds": [
          "ffwiki-ring-leader",
          "cour89-ring-leader"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.vaccine",
        "sourceIds": [
          "ffwiki-ring-leader",
          "cour89-ring-leader"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-ring-leader",
          "cour89-ring-leader"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-ring-leader",
          "cour89-ring-leader"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-ring-leader",
          "cour89-ring-leader"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.amethyst",
        "sourceIds": [
          "ffwiki-ring-leader",
          "cour89-ring-leader"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.eye-drops",
        "sourceIds": [
          "ffwiki-ring-leader",
          "cour89-ring-leader"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-ring-leader",
          "cour89-ring-leader"
        ]
      }
    ]
  },
  {
    "id": "enemy.armodullahan",
    "name": "Armodullahan",
    "sourceIds": [
      "gamefaqs-journey-to-outer-continent-71891",
      "jegged-fossil-roo",
      "ffwiki-armodullahan",
      "ign-armodullahan",
      "cour89-armodullahan",
      "ffsky-monster-encyclopedia-a",
      "ffonline-bosses"
    ],
    "encounterIds": [
      "encounter.fossil-roo.armodullahan-chase"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "ffwiki-armodullahan",
          "cour89-armodullahan"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "ffwiki-armodullahan",
          "cour89-armodullahan"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-armodullahan",
          "cour89-armodullahan"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "ffwiki-armodullahan",
          "cour89-armodullahan"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-armodullahan",
          "cour89-armodullahan"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-armodullahan",
          "cour89-armodullahan"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-armodullahan",
          "cour89-armodullahan"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-armodullahan",
          "cour89-armodullahan"
        ]
      }
    ]
  },
  {
    "id": "enemy.zidane-mirror",
    "name": "Zidane (Mirror)",
    "sourceIds": [
      "ffwiki-epitaph",
      "ffwiki-zidane-mirror",
      "cour89-zidane-mirror",
      "ffsky-monster-encyclopedia-e",
      "cavesofnarshe-enemies"
    ],
    "encounterIds": [
      "encounter.oeilvert.epitaph-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.soft",
        "sourceIds": [
          "ffwiki-zidane-mirror",
          "cour89-zidane-mirror"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.amethyst",
        "sourceIds": [
          "ffwiki-zidane-mirror",
          "cour89-zidane-mirror"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-zidane-mirror",
          "cour89-zidane-mirror"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-zidane-mirror",
          "cour89-zidane-mirror"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "ffwiki-zidane-mirror",
          "cour89-zidane-mirror"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.amethyst",
        "sourceIds": [
          "ffwiki-zidane-mirror",
          "cour89-zidane-mirror"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.amethyst",
        "sourceIds": [
          "ffwiki-zidane-mirror",
          "cour89-zidane-mirror"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "ffwiki-zidane-mirror",
          "cour89-zidane-mirror"
        ]
      }
    ]
  },
  {
    "id": "enemy.dagger-mirror",
    "name": "Dagger (Mirror)",
    "sourceIds": [
      "ffwiki-epitaph",
      "ffwiki-dagger-mirror",
      "cour89-dagger-mirror",
      "ffsky-monster-encyclopedia-e",
      "cavesofnarshe-enemies"
    ],
    "encounterIds": [
      "encounter.oeilvert.epitaph-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.soft",
        "sourceIds": [
          "ffwiki-dagger-mirror",
          "cour89-dagger-mirror"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.lapis-lazuli",
        "sourceIds": [
          "ffwiki-dagger-mirror",
          "cour89-dagger-mirror"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-dagger-mirror",
          "cour89-dagger-mirror"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "ffwiki-dagger-mirror",
          "cour89-dagger-mirror"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-dagger-mirror",
          "cour89-dagger-mirror"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.lapis-lazuli",
        "sourceIds": [
          "ffwiki-dagger-mirror",
          "cour89-dagger-mirror"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "ffwiki-dagger-mirror",
          "cour89-dagger-mirror"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "ffwiki-dagger-mirror",
          "cour89-dagger-mirror"
        ]
      }
    ]
  },
  {
    "id": "enemy.vivi-mirror",
    "name": "Vivi (Mirror)",
    "sourceIds": [
      "ffwiki-epitaph",
      "ffwiki-vivi-mirror",
      "cour89-vivi-mirror",
      "gamefaqs-enemy-list-71891",
      "cavesofnarshe-peridot",
      "ffsky-monster-encyclopedia-e",
      "cavesofnarshe-enemies"
    ],
    "encounterIds": [
      "encounter.oeilvert.epitaph-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "ffwiki-vivi-mirror",
          "cour89-vivi-mirror"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.peridot",
        "sourceIds": [
          "ffwiki-vivi-mirror",
          "cour89-vivi-mirror",
          "gamefaqs-enemy-list-71891",
          "cavesofnarshe-peridot"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "ffwiki-vivi-mirror",
          "cour89-vivi-mirror"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-vivi-mirror",
          "cour89-vivi-mirror"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "ffwiki-vivi-mirror",
          "cour89-vivi-mirror"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.peridot",
        "sourceIds": [
          "ffwiki-vivi-mirror",
          "cour89-vivi-mirror",
          "gamefaqs-enemy-list-71891",
          "cavesofnarshe-peridot"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "ffwiki-vivi-mirror",
          "cour89-vivi-mirror"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "ffwiki-vivi-mirror",
          "cour89-vivi-mirror"
        ]
      }
    ]
  },
  {
    "id": "enemy.steiner-mirror",
    "name": "Steiner (Mirror)",
    "sourceIds": [
      "ffwiki-epitaph",
      "ffwiki-steiner-mirror",
      "cour89-steiner-mirror",
      "ffsky-monster-encyclopedia-e",
      "cavesofnarshe-enemies"
    ],
    "encounterIds": [
      "encounter.oeilvert.epitaph-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.soft",
        "sourceIds": [
          "ffwiki-steiner-mirror",
          "cour89-steiner-mirror"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.lapis-lazuli",
        "sourceIds": [
          "ffwiki-steiner-mirror",
          "cour89-steiner-mirror"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-steiner-mirror",
          "cour89-steiner-mirror"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-steiner-mirror",
          "cour89-steiner-mirror"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-steiner-mirror",
          "cour89-steiner-mirror"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.lapis-lazuli",
        "sourceIds": [
          "ffwiki-steiner-mirror",
          "cour89-steiner-mirror"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "ffwiki-steiner-mirror",
          "cour89-steiner-mirror"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "ffwiki-steiner-mirror",
          "cour89-steiner-mirror"
        ]
      }
    ]
  },
  {
    "id": "enemy.freya-mirror",
    "name": "Freya (Mirror)",
    "sourceIds": [
      "ffwiki-epitaph",
      "ffwiki-freya-mirror",
      "cour89-freya-mirror",
      "ffsky-monster-encyclopedia-e",
      "cavesofnarshe-enemies"
    ],
    "encounterIds": [
      "encounter.oeilvert.epitaph-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.soft",
        "sourceIds": [
          "ffwiki-freya-mirror",
          "cour89-freya-mirror"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.opal",
        "sourceIds": [
          "ffwiki-freya-mirror",
          "cour89-freya-mirror"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "ffwiki-freya-mirror",
          "cour89-freya-mirror"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-freya-mirror",
          "cour89-freya-mirror"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "ffwiki-freya-mirror",
          "cour89-freya-mirror"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.opal",
        "sourceIds": [
          "ffwiki-freya-mirror",
          "cour89-freya-mirror"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "ffwiki-freya-mirror",
          "cour89-freya-mirror"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "ffwiki-freya-mirror",
          "cour89-freya-mirror"
        ]
      }
    ]
  },
  {
    "id": "enemy.quina-mirror",
    "name": "Quina (Mirror)",
    "sourceIds": [
      "ffwiki-epitaph",
      "ffwiki-quina-mirror",
      "cour89-quina-mirror",
      "gamefaqs-enemy-list-71891",
      "cavesofnarshe-peridot",
      "ffsky-monster-encyclopedia-e",
      "cavesofnarshe-enemies"
    ],
    "encounterIds": [
      "encounter.oeilvert.epitaph-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.soft",
        "sourceIds": [
          "ffwiki-quina-mirror",
          "cour89-quina-mirror"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.peridot",
        "sourceIds": [
          "ffwiki-quina-mirror",
          "cour89-quina-mirror",
          "gamefaqs-enemy-list-71891",
          "cavesofnarshe-peridot"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-quina-mirror",
          "cour89-quina-mirror"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-quina-mirror",
          "cour89-quina-mirror"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "ffwiki-quina-mirror",
          "cour89-quina-mirror"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.peridot",
        "sourceIds": [
          "ffwiki-quina-mirror",
          "cour89-quina-mirror",
          "gamefaqs-enemy-list-71891",
          "cavesofnarshe-peridot"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "ffwiki-quina-mirror",
          "cour89-quina-mirror"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "ffwiki-quina-mirror",
          "cour89-quina-mirror"
        ]
      }
    ]
  },
  {
    "id": "enemy.eiko-mirror",
    "name": "Eiko (Mirror)",
    "sourceIds": [
      "ffwiki-epitaph",
      "ffwiki-eiko-mirror",
      "cour89-eiko-mirror",
      "ffsky-monster-encyclopedia-e",
      "cavesofnarshe-enemies"
    ],
    "encounterIds": [
      "encounter.oeilvert.epitaph-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.soft",
        "sourceIds": [
          "ffwiki-eiko-mirror",
          "cour89-eiko-mirror"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.sapphire",
        "sourceIds": [
          "ffwiki-eiko-mirror",
          "cour89-eiko-mirror"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-eiko-mirror",
          "cour89-eiko-mirror"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "ffwiki-eiko-mirror",
          "cour89-eiko-mirror"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-eiko-mirror",
          "cour89-eiko-mirror"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.sapphire",
        "sourceIds": [
          "ffwiki-eiko-mirror",
          "cour89-eiko-mirror"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "ffwiki-eiko-mirror",
          "cour89-eiko-mirror"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "ffwiki-eiko-mirror",
          "cour89-eiko-mirror"
        ]
      }
    ]
  },
  {
    "id": "enemy.amarant-mirror",
    "name": "Amarant (Mirror)",
    "sourceIds": [
      "ffwiki-epitaph",
      "ffwiki-amarant-mirror",
      "cour89-amarant-mirror",
      "ffsky-monster-encyclopedia-e",
      "cavesofnarshe-enemies"
    ],
    "encounterIds": [
      "encounter.oeilvert.epitaph-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.soft",
        "sourceIds": [
          "ffwiki-amarant-mirror",
          "cour89-amarant-mirror"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.topaz",
        "sourceIds": [
          "ffwiki-amarant-mirror",
          "cour89-amarant-mirror"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-amarant-mirror",
          "cour89-amarant-mirror"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "ffwiki-amarant-mirror",
          "cour89-amarant-mirror"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-amarant-mirror",
          "cour89-amarant-mirror"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.topaz",
        "sourceIds": [
          "ffwiki-amarant-mirror",
          "cour89-amarant-mirror"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "ffwiki-amarant-mirror",
          "cour89-amarant-mirror"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "ffwiki-amarant-mirror",
          "cour89-amarant-mirror"
        ]
      }
    ]
  },
  {
    "id": "enemy.ragtime-mouse",
    "name": "Ragtime Mouse (Ragtimer)",
    "sourceIds": [
      "gamefaqs-ragtime-mouse-71891",
      "rpgsite-ragtime-mouse",
      "rpgclassics-ragtime-mouse",
      "cour89-ragtime-quiz",
      "ffwiki-ragtime-mouse",
      "cour89-ragtime-mouse",
      "cavesofnarshe-ragtime-mouse",
      "jinsoku-ragtime-mouse",
      "opatil-friendly-creature-stats",
      "ffsky-monster-encyclopedia-r"
    ],
    "encounterIds": [
      "encounter.ragtime-mouse.world-map-forest-quiz"
    ],
    "steals": [],
    "drops": []
  },
  {
    "id": "enemy.ragtime-true",
    "name": "True (Ragtime answer target)",
    "sourceIds": [
      "ffwiki-ragtime-mouse",
      "ffwiki-ragtime-true",
      "cour89-ragtime-true",
      "cour89-ragtime-quiz",
      "cavesofnarshe-ragtime-mouse",
      "jinsoku-ragtime-true",
      "opatil-friendly-creature-stats",
      "steam-all-achievements-guide",
      "ffsky-monster-encyclopedia-t"
    ],
    "encounterIds": [
      "encounter.ragtime-mouse.world-map-forest-quiz"
    ],
    "steals": [],
    "drops": []
  },
  {
    "id": "enemy.ragtime-false",
    "name": "False (Ragtime answer target)",
    "sourceIds": [
      "ffwiki-ragtime-mouse",
      "ffwiki-ragtime-false",
      "cour89-ragtime-false",
      "cour89-ragtime-quiz",
      "cavesofnarshe-ragtime-mouse",
      "jinsoku-ragtime-false",
      "opatil-friendly-creature-stats",
      "steam-all-achievements-guide",
      "ffsky-monster-encyclopedia-f"
    ],
    "encounterIds": [
      "encounter.ragtime-mouse.world-map-forest-quiz"
    ],
    "steals": [],
    "drops": []
  },
  {
    "id": "enemy.masked-man-opening",
    "name": "Masked Man (opening Baku)",
    "sourceIds": [
      "gamefaqs-alexandria-71891",
      "gamefaqs-alexandria-79143",
      "jegged-prima-vista",
      "rpgclassics-primavista",
      "gamefaqs-walkthrough-15690",
      "ffwiki-masked-man",
      "cour89-monster-index",
      "ffsky-monster-encyclopedia-m"
    ],
    "encounterIds": [
      "encounter.alexandria.masked-man-opening"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-alexandria-71891",
          "ffwiki-masked-man"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.wrist",
        "sourceIds": [
          "gamefaqs-alexandria-71891",
          "ffwiki-masked-man"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.mage-masher",
        "sourceIds": [
          "gamefaqs-alexandria-71891",
          "ffwiki-masked-man"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-alexandria-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-alexandria-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-alexandria-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-alexandria-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-alexandria-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.king-leo-stage",
    "name": "King Leo (Prima Vista stage)",
    "sourceIds": [
      "ffwiki-king-leo",
      "cour89-king-leo",
      "video-games-museum-king-leo-26767",
      "ffsky-monster-encyclopedia-k",
      "jegged-alexandria"
    ],
    "encounterIds": [
      "encounter.alexandria.king-leo-stage"
    ],
    "steals": [],
    "drops": []
  },
  {
    "id": "enemy.zenero-stage",
    "name": "Zenero (Prima Vista stage)",
    "sourceIds": [
      "ffwiki-zenero-stage",
      "opatil-zenero-stage",
      "jegged-alexandria",
      "cour89-zenero-stage"
    ],
    "encounterIds": [
      "encounter.alexandria.king-leo-stage"
    ],
    "steals": [],
    "drops": []
  },
  {
    "id": "enemy.benero-stage",
    "name": "Benero (Prima Vista stage)",
    "sourceIds": [
      "ffwiki-benero-stage",
      "cour89-benero-stage",
      "jegged-alexandria"
    ],
    "encounterIds": [
      "encounter.alexandria.king-leo-stage"
    ],
    "steals": [],
    "drops": []
  },
  {
    "id": "enemy.steiner-stage-rematch",
    "name": "Steiner (Prima Vista stage rematch)",
    "sourceIds": [
      "ffwiki-steiner-stage-rematch",
      "cour89-steiner-stage-rematch",
      "ffwiki-haagen-stage",
      "ffwiki-weimar-stage"
    ],
    "encounterIds": [
      "encounter.alexandria.steiner-stage-rematch"
    ],
    "steals": [],
    "drops": []
  },
  {
    "id": "enemy.haagen-stage",
    "name": "Haagen (Prima Vista stage)",
    "sourceIds": [
      "ffwiki-haagen-stage",
      "cour89-haagen-stage"
    ],
    "encounterIds": [
      "encounter.alexandria.steiner-stage-rematch"
    ],
    "steals": [],
    "drops": []
  },
  {
    "id": "enemy.weimar-stage",
    "name": "Weimar (Prima Vista stage)",
    "sourceIds": [
      "ffwiki-weimar-stage",
      "cour89-weimar-stage"
    ],
    "encounterIds": [
      "encounter.alexandria.steiner-stage-rematch"
    ],
    "steals": [],
    "drops": []
  },
  {
    "id": "enemy.steiner-pole-room",
    "name": "Steiner (Prima Vista Pole Room)",
    "sourceIds": [
      "ffwiki-steiner-stage-rematch",
      "ign-steiner-boss-faq",
      "cour89-steiner-pole-room",
      "ffsky-monster-encyclopedia-s",
      "jegged-alexandria-castle"
    ],
    "encounterIds": [
      "encounter.alexandria.steiner-pole-room"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.leather-hat",
        "sourceIds": [
          "ffwiki-steiner-stage-rematch",
          "cour89-steiner-pole-room"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.silk-shirt",
        "sourceIds": [
          "ffwiki-steiner-stage-rematch",
          "cour89-steiner-pole-room"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-steiner-stage-rematch",
          "cour89-steiner-pole-room"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-steiner-stage-rematch",
          "cour89-steiner-pole-room"
        ]
      }
    ],
    "drops": []
  },
  {
    "id": "enemy.steiner-final-stage",
    "name": "Steiner (Prima Vista final escape)",
    "sourceIds": [
      "ffwiki-steiner-stage-rematch",
      "ffwiki-bomb-ix",
      "ign-steiner-boss-faq",
      "cour89-steiner-final-stage"
    ],
    "encounterIds": [
      "encounter.alexandria.steiner-final-bomb"
    ],
    "steals": [],
    "drops": []
  },
  {
    "id": "enemy.bomb-prima-vista-stage",
    "name": "Bomb (Prima Vista stage)",
    "sourceIds": [
      "ffwiki-bomb-ix",
      "opatil-bosses-list-1",
      "cour89-steiner-final-stage",
      "cour89-prima-vista",
      "ffsky-monster-encyclopedia-b"
    ],
    "encounterIds": [
      "encounter.alexandria.steiner-final-bomb"
    ],
    "steals": [],
    "drops": []
  },
  {
    "id": "enemy.prison-cage-garnet",
    "name": "Prison Cage (Garnet)",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-evil-forest-71891",
      "jegged-evil-forest",
      "ffwiki-prison-cage",
      "steam-achievements"
    ],
    "encounterIds": [
      "encounter.evil-forest.prison-cage-garnet"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.prison-cage-vivi",
    "name": "Prison Cage (Vivi)",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-evil-forest-71891",
      "jegged-evil-forest",
      "opatil-steal-list",
      "ffwiki-prison-cage",
      "cour89-monster-index"
    ],
    "encounterIds": [
      "encounter.evil-forest.prison-cage-vivi"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.broadsword",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-evil-forest-71891",
          "jegged-evil-forest",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.leather-wrist",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-evil-forest-71891",
          "jegged-evil-forest",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.eye-drops",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-prison-cage"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-prison-cage"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.plant-brain",
    "name": "Plant Brain",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-evil-forest-71891",
      "jegged-evil-forest",
      "ffwiki-plant-brain",
      "gamefaqs-evil-forest-79143",
      "gamerguides-evil-forest",
      "vgkami-evil-forest",
      "gamefaqs-no-equipment-29826",
      "gamefaqs-perfect-game-41181",
      "cour89-monster-index",
      "ffsky-monster-encyclopedia-p",
      "cour89-plant-brain"
    ],
    "encounterIds": [
      "encounter.evil-forest.plant-brain"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.eye-drops",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-evil-forest-71891",
          "jegged-evil-forest",
          "gamerguides-evil-forest"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.iron-helm",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-evil-forest-71891",
          "gamefaqs-evil-forest-79143",
          "gamerguides-evil-forest"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-evil-forest-71891",
          "jegged-evil-forest"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-evil-forest-71891",
          "jegged-evil-forest"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-evil-forest-71891",
          "jegged-evil-forest"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-evil-forest-71891",
          "jegged-evil-forest"
        ]
      }
    ]
  },
  {
    "id": "enemy.baku-crash-site",
    "name": "Baku (Prima Vista Crash Site)",
    "sourceIds": [
      "gamefaqs-evil-forest-71891",
      "jegged-evil-forest",
      "rpgclassics-bestiary-a-c",
      "vgkami-evil-forest",
      "gamefaqs-walkthrough-15690",
      "cour89-baku-crash-site",
      "ffsky-monster-encyclopedia-b"
    ],
    "encounterIds": [
      "encounter.evil-forest.baku-crash-site"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-evil-forest-71891",
          "rpgclassics-bestiary-a-c",
          "vgkami-evil-forest"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.iron-sword",
        "sourceIds": [
          "gamefaqs-evil-forest-71891",
          "rpgclassics-bestiary-a-c",
          "vgkami-evil-forest"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-evil-forest-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-evil-forest-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-evil-forest-71891",
          "rpgclassics-bestiary-a-c"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-evil-forest-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-evil-forest-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-evil-forest-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.dendrobium",
    "name": "Dendrobium",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-evil-forest-71891",
      "jegged-evil-forest",
      "ffwiki-dendrobium",
      "cour89-monster-index",
      "ffsky-monster-encyclopedia-d",
      "jegged-bestiary-dendrobium",
      "cavesofnarshe-enemies"
    ],
    "encounterIds": [
      "encounter.evil-forest.random-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.eye-drops",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-dendrobium"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-dendrobium"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-dendrobium"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-dendrobium"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-dendrobium"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.eye-drops",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-dendrobium"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-dendrobium"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-dendrobium"
        ]
      }
    ]
  },
  {
    "id": "enemy.fang-a",
    "name": "Fang [A]",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-evil-forest-71891",
      "jegged-evil-forest",
      "ffwiki-fang-enemy",
      "cour89-monster-index",
      "ffsky-monster-encyclopedia-f",
      "ffonline-enemies-c-f"
    ],
    "encounterIds": [
      "encounter.evil-forest.random-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-fang-enemy"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-fang-enemy"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-fang-enemy"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-fang-enemy"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-fang-enemy"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.eye-drops",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-fang-enemy"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-fang-enemy"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-fang-enemy"
        ]
      }
    ]
  },
  {
    "id": "enemy.goblin",
    "name": "Goblin",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-evil-forest-71891",
      "jegged-evil-forest",
      "elitegrindlab-evil-forest",
      "ffwiki-goblin",
      "cour89-monster-index",
      "ffsky-monster-encyclopedia-g"
    ],
    "encounterIds": [
      "encounter.evil-forest.random-pool",
      "encounter.gunitas-basin.world-map-pool",
      "encounter.mist-continent-disc-1-2.gunitas-basin",
      "encounter.mist-continent-disc-1-2.melda-plains",
      "encounter.mist-continent-disc-3.gunitas-basin",
      "encounter.mist-continent-disc-3.melda-plains",
      "encounter.mist-continent-disc-4.gunitas-basin",
      "encounter.mist-continent-disc-4.melda-plains",
      "encounter.return-to-gaia.mist-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-goblin"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-goblin"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-goblin"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-goblin"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-goblin"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-goblin"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.echo-screen",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-goblin"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-goblin"
        ]
      }
    ]
  },
  {
    "id": "enemy.plant-spider",
    "name": "Plant Spider",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-evil-forest-71891",
      "jegged-evil-forest",
      "ffwiki-plant-spider",
      "ffsky-monster-encyclopedia-p"
    ],
    "encounterIds": [
      "encounter.evil-forest.escape-plant-spiders"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-plant-spider"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-plant-spider"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-plant-spider"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-plant-spider"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-plant-spider"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-plant-spider"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.eye-drops",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-plant-spider"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-plant-spider"
        ]
      }
    ]
  },
  {
    "id": "enemy.garnet-prison-cage-captive",
    "name": "Garnet (Prison Cage captive)",
    "sourceIds": [
      "ffwiki-garnet-captive",
      "cour89-garnet-captive"
    ],
    "encounterIds": [
      "encounter.evil-forest.prison-cage-garnet"
    ],
    "steals": [],
    "drops": []
  },
  {
    "id": "enemy.vivi-prison-cage-captive",
    "name": "Vivi (Prison Cage captive)",
    "sourceIds": [
      "ffwiki-vivi-captive",
      "cour89-vivi-captive"
    ],
    "encounterIds": [
      "encounter.evil-forest.prison-cage-vivi"
    ],
    "steals": [],
    "drops": []
  },
  {
    "id": "enemy.cave-imp",
    "name": "Cave Imp",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-ice-cavern-71891",
      "jegged-ice-cavern",
      "ffwiki-cave-imp",
      "ffsky-monster-encyclopedia-c"
    ],
    "encounterIds": [
      "encounter.ice-cavern.mist-jet-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-cave-imp"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-cave-imp"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-cave-imp"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-cave-imp"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-cave-imp"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-cave-imp"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-cave-imp"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-cave-imp"
        ]
      }
    ]
  },
  {
    "id": "enemy.flan-ice-cavern",
    "name": "Flan",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-ice-cavern-71891",
      "jegged-ice-cavern",
      "ffwiki-flan-ix",
      "cour89-monster-index",
      "ffsky-monster-encyclopedia-f"
    ],
    "encounterIds": [
      "encounter.ice-cavern.mist-jet-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-flan-ix"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-flan-ix"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-flan-ix"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-flan-ix"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-flan-ix"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-flan-ix"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-flan-ix"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-flan-ix"
        ]
      }
    ]
  },
  {
    "id": "enemy.wyerd",
    "name": "Wyerd",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-ice-cavern-71891",
      "jegged-ice-cavern",
      "ffwiki-wyerd",
      "ffsky-monster-encyclopedia-w"
    ],
    "encounterIds": [
      "encounter.ice-cavern.mist-jet-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-wyerd"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-wyerd"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-wyerd"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-wyerd"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-wyerd"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-wyerd"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-wyerd"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-wyerd"
        ]
      }
    ]
  },
  {
    "id": "enemy.black-waltz-1",
    "name": "Black Waltz 1",
    "sourceIds": [
      "gamefaqs-ice-cavern-71891",
      "jegged-ice-cavern",
      "rpgclassics-ice-cavern",
      "gamefaqs-ice-cavern-79143",
      "kamigame-ice-cavern-boss",
      "gamerguides-ice-cavern",
      "ffwiki-black-waltz-1",
      "ffsky-monster-encyclopedia-b"
    ],
    "encounterIds": [
      "encounter.ice-cavern.black-waltz-1-sealion"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.remedy",
        "sourceIds": [
          "gamefaqs-ice-cavern-71891",
          "jegged-ice-cavern"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.silk-shirt",
        "sourceIds": [
          "gamefaqs-ice-cavern-71891",
          "jegged-ice-cavern",
          "rpgclassics-ice-cavern"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-ice-cavern-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-ice-cavern-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-ice-cavern-71891",
          "jegged-ice-cavern"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-ice-cavern-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-ice-cavern-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-ice-cavern-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.sealion",
    "name": "Sealion",
    "sourceIds": [
      "gamefaqs-ice-cavern-71891",
      "jegged-ice-cavern",
      "rpgclassics-ice-cavern",
      "gamefaqs-ice-cavern-79143",
      "kamigame-ice-cavern-boss",
      "ffwiki-sealion",
      "cavesofnarshe-enemies",
      "ffsky-monster-encyclopedia-s"
    ],
    "encounterIds": [
      "encounter.ice-cavern.black-waltz-1-sealion"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-ice-cavern-71891",
          "jegged-ice-cavern"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.mythril-dagger",
        "sourceIds": [
          "gamefaqs-ice-cavern-71891",
          "jegged-ice-cavern",
          "rpgclassics-ice-cavern"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-ice-cavern-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-ice-cavern-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-ice-cavern-71891",
          "jegged-ice-cavern"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-ice-cavern-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-ice-cavern-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-ice-cavern-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.hornet",
    "name": "Hornet",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-journey-to-burmecia-71891",
      "jegged-gizamaluke",
      "gamefaqs-grotto-south-gate-79143",
      "rpgclassics-gizamaluke",
      "gamefaqs-abilities-71891",
      "ffwiki-hornet",
      "ffsky-monster-encyclopedia-h",
      "ffonline-enemies-g-j"
    ],
    "encounterIds": [
      "encounter.gizamaluke-grotto.random-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-hornet"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-hornet"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-hornet"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-hornet"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-hornet"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-hornet"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-hornet"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-hornet"
        ]
      }
    ]
  },
  {
    "id": "enemy.lamia",
    "name": "Lamia",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-journey-to-burmecia-71891",
      "jegged-gizamaluke",
      "gamefaqs-grotto-south-gate-79143",
      "rpgclassics-gizamaluke",
      "gamefaqs-abilities-71891",
      "ffwiki-lamia",
      "ffsky-monster-encyclopedia-l"
    ],
    "encounterIds": [
      "encounter.gizamaluke-grotto.random-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-lamia"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-lamia"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-lamia"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-lamia"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-lamia"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-lamia"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-lamia"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-lamia"
        ]
      }
    ]
  },
  {
    "id": "enemy.type-a",
    "name": "Type A",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-journey-to-burmecia-71891",
      "jegged-gizamaluke",
      "gamefaqs-grotto-south-gate-79143",
      "rpgclassics-gizamaluke",
      "gamefaqs-abilities-71891",
      "gamefaqs-burmecia-71891",
      "jegged-burmecia",
      "gamerguides-burmecia",
      "elitegrindlab-burmecia",
      "cavesofnarshe-enemies",
      "ffwiki-type-a",
      "ffsky-monster-encyclopedia-t"
    ],
    "encounterIds": [
      "encounter.gizamaluke-grotto.type-a-first-pair",
      "encounter.gizamaluke-grotto.type-a-second-pair",
      "encounter.burmecia.type-a-pair"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-type-a"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-type-a"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-type-a"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-type-a"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-type-a"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-type-a"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-type-a"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-type-a"
        ]
      }
    ]
  },
  {
    "id": "enemy.gizamaluke",
    "name": "Gizamaluke",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-journey-to-burmecia-71891",
      "jegged-gizamaluke",
      "gamefaqs-grotto-south-gate-79143",
      "rpgclassics-gizamaluke",
      "gamefaqs-abilities-71891",
      "cavesofnarshe-gizamaluke",
      "ffonline-gizamaluke-boss",
      "gamefaqs-single-character-27398",
      "vgr-no-spoiler-walkthrough",
      "gamefaqs-perfect-game-41181",
      "ffsky-monster-encyclopedia-g"
    ],
    "encounterIds": [
      "encounter.gizamaluke-grotto.gizamaluke"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-grotto-south-gate-79143",
          "jegged-gizamaluke",
          "rpgclassics-gizamaluke"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.magus-hat",
        "sourceIds": [
          "gamefaqs-grotto-south-gate-79143",
          "jegged-gizamaluke",
          "rpgclassics-gizamaluke"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.ice-staff",
        "sourceIds": [
          "gamefaqs-grotto-south-gate-79143",
          "jegged-gizamaluke",
          "rpgclassics-gizamaluke"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-grotto-south-gate-79143"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.tent",
        "sourceIds": [
          "cavesofnarshe-gizamaluke",
          "ffonline-gizamaluke-boss"
        ]
      }
    ]
  },
  {
    "id": "enemy.basilisk",
    "name": "Basilisk",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-burmecia-71891",
      "jegged-burmecia",
      "gamerguides-burmecia",
      "elitegrindlab-burmecia",
      "gamefaqs-abilities-71891",
      "ffwiki-basilisk",
      "ffsky-monster-encyclopedia-b"
    ],
    "encounterIds": [
      "encounter.burmecia.city-random-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.soft",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-basilisk"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-basilisk"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-basilisk"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-basilisk"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-basilisk"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.soft",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-basilisk"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-basilisk"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.soft",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-basilisk"
        ]
      }
    ]
  },
  {
    "id": "enemy.magic-vice",
    "name": "Magic Vice",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-burmecia-71891",
      "jegged-burmecia",
      "gamerguides-burmecia",
      "elitegrindlab-burmecia",
      "gamefaqs-abilities-71891",
      "ffwiki-magic-vice",
      "ffsky-monster-encyclopedia-m",
      "jegged-bestiary-magic-vice",
      "cavesofnarshe-enemies"
    ],
    "encounterIds": [
      "encounter.burmecia.city-random-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.echo-screen",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "jegged-burmecia",
          "ffwiki-magic-vice"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-magic-vice"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-magic-vice"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-magic-vice"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-magic-vice"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-magic-vice"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-magic-vice"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-magic-vice"
        ]
      }
    ]
  },
  {
    "id": "enemy.mimic",
    "name": "Mimic",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-burmecia-71891",
      "jegged-burmecia",
      "gamerguides-burmecia",
      "elitegrindlab-burmecia",
      "megane-kangaroo-disc4-burmecia-recovery",
      "opatil-drop-list",
      "ffwiki-mimic",
      "ffsky-monster-encyclopedia-m",
      "jegged-bestiary-mimic",
      "cavesofnarshe-enemies"
    ],
    "encounterIds": [
      "encounter.burmecia.suburb.mimic-chest-1",
      "encounter.burmecia.suburb.mimic-chest-2",
      "encounter.burmecia.uptown.mimic-chest",
      "encounter.disc4.burmecia.suburb.mimic-chest-1",
      "encounter.disc4.burmecia.suburb.mimic-chest-2",
      "encounter.disc4.burmecia.uptown.mimic-chest"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-mimic"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.antidote",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-mimic"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-mimic"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-mimic"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "opatil-drop-list",
          "ffwiki-mimic"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "opatil-drop-list",
          "ffwiki-mimic"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "opatil-drop-list",
          "ffwiki-mimic"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "opatil-drop-list",
          "ffwiki-mimic"
        ]
      }
    ]
  },
  {
    "id": "enemy.lizard-man",
    "name": "Lizard Man",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-journey-to-burmecia-71891",
      "jegged-gizamaluke",
      "cavesofnarshe-enemies",
      "elitegrindlab-burmecia",
      "gamefaqs-abilities-71891",
      "ffwiki-lizard-man",
      "ffsky-monster-encyclopedia-l",
      "ffonline-enemies-k-o"
    ],
    "encounterIds": [
      "encounter.burmecia-region.world-map-pool",
      "encounter.mist-continent-disc-1-2.daines-horse-basin",
      "encounter.mist-continent-disc-1-2.vube-desert",
      "encounter.mist-continent-disc-1-2.eesistern-coast",
      "encounter.mist-continent-disc-3.togull-beach",
      "encounter.mist-continent-disc-3.eleanor-coast",
      "encounter.mist-continent-disc-3.daines-horse-basin",
      "encounter.mist-continent-disc-3.vube-desert",
      "encounter.mist-continent-disc-3.eesistern-coast",
      "encounter.mist-continent-disc-3.alexandria-plateau",
      "encounter.mist-continent-disc-4.togull-beach",
      "encounter.mist-continent-disc-4.daines-horse-basin",
      "encounter.mist-continent-disc-4.vube-desert",
      "encounter.mist-continent-disc-4.alexandria-plateau",
      "encounter.return-to-gaia.mist-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-lizard-man"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-lizard-man"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-lizard-man"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-lizard-man"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-lizard-man"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-lizard-man"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-lizard-man"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-lizard-man"
        ]
      }
    ]
  },
  {
    "id": "enemy.nymph",
    "name": "Nymph",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-journey-to-burmecia-71891",
      "jegged-gizamaluke",
      "cavesofnarshe-enemies",
      "elitegrindlab-burmecia",
      "gamefaqs-abilities-71891",
      "ffwiki-nymph",
      "ffsky-monster-encyclopedia-n"
    ],
    "encounterIds": [
      "encounter.burmecia-region.world-map-pool",
      "encounter.mist-continent-disc-1-2.vube-desert",
      "encounter.mist-continent-disc-1-2.eesistern-coast",
      "encounter.mist-continent-disc-4.vube-desert",
      "encounter.mist-continent-disc-4.eesistern-coast"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.echo-screen",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-nymph"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-nymph"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-nymph"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-nymph"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-nymph"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-nymph"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.annoyntment",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-nymph"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-nymph"
        ]
      }
    ]
  },
  {
    "id": "enemy.sand-scorpion",
    "name": "Sand Scorpion",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-journey-to-burmecia-71891",
      "jegged-gizamaluke",
      "cavesofnarshe-enemies",
      "elitegrindlab-burmecia",
      "gamefaqs-abilities-71891",
      "gamefaqs-cleyra-71891",
      "jegged-cleyra",
      "gamerguides-cleyra",
      "elitegrindlab-cleyra",
      "cavesofnarshe-cleyra-walkthrough",
      "ffwiki-sand-scorpion",
      "ffsky-monster-encyclopedia-s",
      "ffonline-enemies-p-s"
    ],
    "encounterIds": [
      "encounter.burmecia-region.world-map-pool",
      "encounter.cleyra-trunk.quicksand.random-pool",
      "encounter.cleyra-trunk.quicksand-pit.sand-scorpion",
      "encounter.pinnacle-rocks.random-pool",
      "encounter.mist-continent-disc-1-2.vube-desert",
      "encounter.mist-continent-disc-1-2.eesistern-coast",
      "encounter.mist-continent-disc-3.vube-desert",
      "encounter.mist-continent-disc-3.eesistern-coast",
      "encounter.mist-continent-disc-4.vube-desert",
      "encounter.mist-continent-disc-4.eesistern-coast",
      "encounter.return-to-gaia.mist-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-sand-scorpion"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.antidote",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-sand-scorpion"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-sand-scorpion"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-sand-scorpion"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-sand-scorpion"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.annoyntment",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-sand-scorpion"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-sand-scorpion"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-sand-scorpion"
        ]
      }
    ]
  },
  {
    "id": "enemy.yeti",
    "name": "Yeti",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-journey-to-burmecia-71891",
      "jegged-gizamaluke",
      "cavesofnarshe-enemies",
      "elitegrindlab-burmecia",
      "gamefaqs-abilities-71891",
      "ffwiki-yeti",
      "ffsky-monster-encyclopedia-y",
      "jegged-bestiary-yeti"
    ],
    "encounterIds": [
      "encounter.burmecia-region.world-map-pool",
      "encounter.mist-continent-disc-1-2.daines-horse-basin",
      "encounter.mist-continent-disc-4.eleanor-coast",
      "encounter.mist-continent-disc-4.daines-horse-basin",
      "encounter.return-to-gaia.mist-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.eye-drops",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-yeti"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-yeti"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-yeti"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-yeti"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-yeti"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-yeti"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.eye-drops",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-yeti"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-yeti"
        ]
      }
    ]
  },
  {
    "id": "enemy.beatrix-burmecia",
    "name": "Beatrix (Burmecia)",
    "sourceIds": [
      "gamefaqs-burmecia-71891",
      "jegged-burmecia",
      "gamerguides-burmecia",
      "cavesofnarshe-enemies",
      "elitegrindlab-burmecia",
      "ffonline-bosses"
    ],
    "encounterIds": [
      "encounter.burmecia.beatrix"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-burmecia-71891",
          "jegged-burmecia",
          "gamerguides-burmecia",
          "cavesofnarshe-enemies",
          "elitegrindlab-burmecia"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.chain-plate",
        "sourceIds": [
          "gamefaqs-burmecia-71891",
          "jegged-burmecia",
          "gamerguides-burmecia",
          "cavesofnarshe-enemies",
          "elitegrindlab-burmecia"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-burmecia-71891",
          "jegged-burmecia",
          "gamerguides-burmecia",
          "cavesofnarshe-enemies",
          "elitegrindlab-burmecia"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.mythril-sword",
        "sourceIds": [
          "gamefaqs-burmecia-71891",
          "jegged-burmecia",
          "gamerguides-burmecia",
          "cavesofnarshe-enemies",
          "elitegrindlab-burmecia"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-burmecia-71891",
          "jegged-burmecia",
          "gamerguides-burmecia",
          "cavesofnarshe-enemies",
          "elitegrindlab-burmecia"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-burmecia-71891",
          "jegged-burmecia",
          "gamerguides-burmecia",
          "cavesofnarshe-enemies",
          "elitegrindlab-burmecia"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-burmecia-71891",
          "jegged-burmecia",
          "gamerguides-burmecia",
          "cavesofnarshe-enemies",
          "elitegrindlab-burmecia"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-burmecia-71891",
          "jegged-burmecia",
          "gamerguides-burmecia",
          "cavesofnarshe-enemies",
          "elitegrindlab-burmecia"
        ]
      }
    ]
  },
  {
    "id": "enemy.carrion-worm",
    "name": "Carrion Worm",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-cleyra-71891",
      "jegged-cleyra",
      "gamerguides-cleyra",
      "elitegrindlab-cleyra",
      "cavesofnarshe-enemies",
      "cavesofnarshe-cleyra-walkthrough",
      "gamefaqs-abilities-71891",
      "ffwiki-carrion-worm",
      "ffsky-monster-encyclopedia-c"
    ],
    "encounterIds": [
      "encounter.cleyra-trunk.path-to-cleyra.random-pool",
      "encounter.cleyra-trunk.sand-fork.random-pool",
      "encounter.cleyra-trunk.quicksand.random-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.annoyntment",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-carrion-worm"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-carrion-worm"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-carrion-worm"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-carrion-worm"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-carrion-worm"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.eye-drops",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-carrion-worm"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-carrion-worm"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-carrion-worm"
        ]
      }
    ]
  },
  {
    "id": "enemy.dragonfly",
    "name": "Dragonfly",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-cleyra-71891",
      "jegged-cleyra",
      "gamerguides-cleyra",
      "elitegrindlab-cleyra",
      "cavesofnarshe-enemies",
      "cavesofnarshe-cleyra-walkthrough",
      "gamefaqs-abilities-71891",
      "gamefaqs-treno-71891",
      "jegged-gargan-roo",
      "elitegrindlab-gargan-roo",
      "rpgclassics-gargan-roo",
      "gamerguides-gargan-roo",
      "ffwiki-dragonfly",
      "ffsky-monster-encyclopedia-d",
      "jegged-bestiary-dragonfly"
    ],
    "encounterIds": [
      "encounter.cleyra-trunk.bottom-sand-base.random-pool",
      "encounter.cleyra-trunk.sandfall.random-pool",
      "encounter.cleyra-trunk.path-to-cleyra.random-pool",
      "encounter.cleyra-trunk.sand-fork.random-pool",
      "encounter.cleyra-trunk.quicksand.random-pool",
      "encounter.gargan-roo.random-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.eye-drops",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-dragonfly"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-dragonfly"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-dragonfly"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-dragonfly"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-dragonfly"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-dragonfly"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.echo-screen",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-dragonfly"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-dragonfly"
        ]
      }
    ]
  },
  {
    "id": "enemy.sand-golem",
    "name": "Sand Golem",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-cleyra-71891",
      "jegged-cleyra",
      "gamerguides-cleyra",
      "elitegrindlab-cleyra",
      "cavesofnarshe-enemies",
      "cavesofnarshe-cleyra-walkthrough",
      "ffwiki-sand-golem",
      "cour89-sand-golem",
      "ffwiki-core-ix",
      "ffsky-monster-encyclopedia-s"
    ],
    "encounterIds": [
      "encounter.cleyra-trunk.bottom-sand-base.random-pool",
      "encounter.cleyra-trunk.sandfall.random-pool",
      "encounter.cleyra-trunk.sand-fork.random-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "ffwiki-sand-golem",
          "cour89-sand-golem"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.eye-drops",
        "sourceIds": [
          "ffwiki-sand-golem",
          "cour89-sand-golem"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-sand-golem",
          "cour89-sand-golem"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "ffwiki-sand-golem",
          "cour89-sand-golem"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.potion",
        "sourceIds": [
          "ffwiki-sand-golem",
          "cour89-sand-golem"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "ffwiki-sand-golem",
          "cour89-sand-golem"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.annoyntment",
        "sourceIds": [
          "ffwiki-sand-golem",
          "cour89-sand-golem"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "ffwiki-sand-golem",
          "cour89-sand-golem"
        ]
      }
    ]
  },
  {
    "id": "enemy.sand-golem-core",
    "name": "Core (Sand Golem)",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-cleyra-71891",
      "jegged-cleyra",
      "gamerguides-cleyra",
      "elitegrindlab-cleyra",
      "cavesofnarshe-enemies",
      "cavesofnarshe-cleyra-walkthrough",
      "gamefaqs-abilities-71891",
      "ffwiki-core-ix",
      "ffwiki-sand-golem",
      "cour89-monster-index",
      "ffsky-monster-encyclopedia-s"
    ],
    "encounterIds": [
      "encounter.cleyra-trunk.bottom-sand-base.random-pool",
      "encounter.cleyra-trunk.sandfall.random-pool",
      "encounter.cleyra-trunk.sand-fork.random-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-core-ix"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-core-ix"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-core-ix"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-core-ix"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-core-ix"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-core-ix"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-core-ix"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-core-ix"
        ]
      }
    ]
  },
  {
    "id": "enemy.zuu",
    "name": "Zuu",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-cleyra-71891",
      "jegged-cleyra",
      "gamerguides-cleyra",
      "elitegrindlab-cleyra",
      "cavesofnarshe-enemies",
      "cavesofnarshe-cleyra-walkthrough",
      "gamefaqs-abilities-71891",
      "ffwiki-zuu",
      "ffsky-monster-encyclopedia-z"
    ],
    "encounterIds": [
      "encounter.cleyra-trunk.bottom-sand-base.random-pool",
      "encounter.cleyra-trunk.quicksand.random-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-zuu"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-zuu"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-zuu"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-zuu"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-zuu"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-zuu"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-zuu"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-zuu"
        ]
      }
    ]
  },
  {
    "id": "enemy.soldier-a",
    "name": "Soldier [A]",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-cleyra-71891",
      "jegged-cleyra",
      "gamerguides-cleyra",
      "elitegrindlab-cleyra",
      "cavesofnarshe-enemies",
      "cavesofnarshe-cleyra-walkthrough",
      "gamefaqs-abilities-71891",
      "ffwiki-soldier-ix",
      "ffsky-monster-encyclopedia-s"
    ],
    "encounterIds": [
      "encounter.cleyra-trunk.return.whirlpool-soldiers",
      "encounter.cleyra-trunk.return.sand-pit-soldiers",
      "encounter.cleyra-trunk.return.bridge-cave-soldiers",
      "encounter.cleyra-assault.first-soldiers",
      "encounter.cleyra-assault.soldiers-and-type-b",
      "encounter.cleyra-assault.final-soldiers"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ],
        "note": "GameFAQs lists Hi-Potion; Final Fantasy Wiki lists Potion in this Common slot. Both source identities remain visible."
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-soldier-ix"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.echo-screen",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-soldier-ix"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-soldier-ix"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-soldier-ix"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-soldier-ix"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-soldier-ix"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-soldier-ix"
        ]
      }
    ]
  },
  {
    "id": "enemy.soldier-b",
    "name": "Soldier [B]",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "ffwiki-soldier-ix",
      "gamefaqs-return-to-alexandria-71891"
    ],
    "encounterIds": [
      "encounter.return-to-alexandria.soldier-b-patrol"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-soldier-ix"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-soldier-ix"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-soldier-ix"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-soldier-ix"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-soldier-ix"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-soldier-ix"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.type-b",
    "name": "Type B",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-cleyra-71891",
      "jegged-cleyra",
      "gamerguides-cleyra",
      "elitegrindlab-cleyra",
      "cavesofnarshe-enemies",
      "cavesofnarshe-cleyra-walkthrough",
      "gamefaqs-abilities-71891",
      "ffwiki-type-b",
      "ffsky-monster-encyclopedia-t"
    ],
    "encounterIds": [
      "encounter.cleyra-assault.entrance-type-b",
      "encounter.cleyra-assault.first-type-b-pair",
      "encounter.cleyra-assault.soldiers-and-type-b"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-type-b"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-type-b"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-type-b"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-type-b"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-type-b"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-type-b"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.remedy",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-type-b"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-type-b"
        ]
      }
    ]
  },
  {
    "id": "enemy.antlion-cleyra",
    "name": "Antlion (Cleyra)",
    "sourceIds": [
      "gamefaqs-cleyra-71891",
      "jegged-cleyra",
      "gamerguides-cleyra",
      "elitegrindlab-cleyra",
      "cavesofnarshe-enemies",
      "gamefaqs-boss-guide-31490",
      "kamigame-antlion",
      "gamefaqs-perfect-game-41181",
      "ffwiki-antlion-ix"
    ],
    "encounterIds": [
      "encounter.cleyra.antlion"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.annoyntment",
        "sourceIds": [
          "gamefaqs-cleyra-71891",
          "jegged-cleyra",
          "gamerguides-cleyra",
          "elitegrindlab-cleyra",
          "cavesofnarshe-enemies"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.mythril-vest",
        "sourceIds": [
          "gamefaqs-cleyra-71891",
          "jegged-cleyra",
          "gamerguides-cleyra",
          "elitegrindlab-cleyra",
          "cavesofnarshe-enemies"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.gold-helm",
        "sourceIds": [
          "gamefaqs-cleyra-71891",
          "jegged-cleyra",
          "gamerguides-cleyra",
          "elitegrindlab-cleyra",
          "cavesofnarshe-enemies"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-cleyra-71891",
          "jegged-cleyra",
          "gamerguides-cleyra",
          "elitegrindlab-cleyra",
          "cavesofnarshe-enemies"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.annoyntment",
        "sourceIds": [
          "gamefaqs-cleyra-71891",
          "jegged-cleyra",
          "gamerguides-cleyra",
          "elitegrindlab-cleyra",
          "cavesofnarshe-enemies"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-cleyra-71891",
          "jegged-cleyra",
          "gamerguides-cleyra",
          "elitegrindlab-cleyra",
          "cavesofnarshe-enemies"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-cleyra-71891",
          "jegged-cleyra",
          "gamerguides-cleyra",
          "elitegrindlab-cleyra",
          "cavesofnarshe-enemies"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-cleyra-71891",
          "jegged-cleyra",
          "gamerguides-cleyra",
          "elitegrindlab-cleyra",
          "cavesofnarshe-enemies"
        ]
      }
    ]
  },
  {
    "id": "enemy.beatrix-cleyra",
    "name": "Beatrix (Cleyra)",
    "sourceIds": [
      "gamefaqs-cleyra-71891",
      "jegged-cleyra",
      "gamerguides-cleyra",
      "elitegrindlab-cleyra",
      "cavesofnarshe-enemies",
      "gamefaqs-boss-guide-31490",
      "ffsky-monster-encyclopedia-b"
    ],
    "encounterIds": [
      "encounter.cleyra.beatrix"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-cleyra-71891",
          "jegged-cleyra",
          "gamerguides-cleyra",
          "elitegrindlab-cleyra",
          "cavesofnarshe-enemies"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.thunder-gloves",
        "sourceIds": [
          "gamefaqs-cleyra-71891",
          "jegged-cleyra",
          "gamerguides-cleyra",
          "elitegrindlab-cleyra",
          "cavesofnarshe-enemies"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.ice-brand",
        "sourceIds": [
          "gamefaqs-cleyra-71891",
          "jegged-cleyra",
          "gamerguides-cleyra",
          "elitegrindlab-cleyra",
          "cavesofnarshe-enemies"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-cleyra-71891",
          "jegged-cleyra",
          "gamerguides-cleyra",
          "elitegrindlab-cleyra",
          "cavesofnarshe-enemies"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-cleyra-71891",
          "jegged-cleyra",
          "gamerguides-cleyra",
          "elitegrindlab-cleyra",
          "cavesofnarshe-enemies"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-cleyra-71891",
          "jegged-cleyra",
          "gamerguides-cleyra",
          "elitegrindlab-cleyra",
          "cavesofnarshe-enemies"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-cleyra-71891",
          "jegged-cleyra",
          "gamerguides-cleyra",
          "elitegrindlab-cleyra",
          "cavesofnarshe-enemies"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-cleyra-71891",
          "jegged-cleyra",
          "gamerguides-cleyra",
          "elitegrindlab-cleyra",
          "cavesofnarshe-enemies"
        ]
      }
    ]
  },
  {
    "id": "enemy.crawler",
    "name": "Crawler",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-treno-71891",
      "jegged-gargan-roo",
      "elitegrindlab-gargan-roo",
      "rpgclassics-gargan-roo",
      "gamerguides-gargan-roo",
      "ffwiki-crawler-ix",
      "ffsky-monster-encyclopedia-c"
    ],
    "encounterIds": [
      "encounter.gargan-roo.random-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.antidote",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-crawler-ix"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-crawler-ix"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-crawler-ix"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-crawler-ix"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-crawler-ix"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-crawler-ix"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-crawler-ix"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-crawler-ix"
        ]
      }
    ]
  },
  {
    "id": "enemy.ralvurahva",
    "name": "Ralvurahva",
    "sourceIds": [
      "gamefaqs-treno-71891",
      "jegged-gargan-roo",
      "elitegrindlab-gargan-roo",
      "rpgclassics-gargan-roo",
      "gamerguides-gargan-roo",
      "ffwiki-ralvurahva",
      "ffsky-monster-encyclopedia-r"
    ],
    "encounterIds": [
      "encounter.gargan-roo.ralvurahva"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.bone-wrist",
        "sourceIds": [
          "gamefaqs-treno-71891",
          "jegged-gargan-roo",
          "elitegrindlab-gargan-roo",
          "rpgclassics-gargan-roo",
          "gamerguides-gargan-roo"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.mythril-fork",
        "sourceIds": [
          "gamefaqs-treno-71891",
          "jegged-gargan-roo",
          "elitegrindlab-gargan-roo",
          "rpgclassics-gargan-roo",
          "gamerguides-gargan-roo"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-treno-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-treno-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-treno-71891",
          "jegged-gargan-roo",
          "elitegrindlab-gargan-roo",
          "rpgclassics-gargan-roo",
          "gamerguides-gargan-roo"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-treno-71891",
          "jegged-gargan-roo",
          "elitegrindlab-gargan-roo",
          "rpgclassics-gargan-roo",
          "gamerguides-gargan-roo"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-treno-71891",
          "jegged-gargan-roo",
          "elitegrindlab-gargan-roo",
          "rpgclassics-gargan-roo",
          "gamerguides-gargan-roo"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-treno-71891",
          "jegged-gargan-roo",
          "elitegrindlab-gargan-roo",
          "rpgclassics-gargan-roo",
          "gamerguides-gargan-roo"
        ]
      }
    ]
  },
  {
    "id": "enemy.zorn",
    "name": "Zorn",
    "sourceIds": [
      "gamefaqs-return-to-alexandria-71891",
      "jegged-return-to-alexandria-castle",
      "gamerguides-alexandria-castle-2",
      "gamefaqs-boss-guide-31490",
      "ffwiki-zorn-boss",
      "ffsky-monster-encyclopedia-z"
    ],
    "encounterIds": [
      "encounter.return-to-alexandria.zorn-thorn"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.partisan",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891",
          "jegged-return-to-alexandria-castle",
          "gamerguides-alexandria-castle-2"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.stardust-rod",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891",
          "jegged-return-to-alexandria-castle",
          "gamerguides-alexandria-castle-2"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.thorn",
    "name": "Thorn",
    "sourceIds": [
      "gamefaqs-return-to-alexandria-71891",
      "jegged-return-to-alexandria-castle",
      "gamerguides-alexandria-castle-2",
      "gamefaqs-boss-guide-31490",
      "ffwiki-thorn-boss",
      "ffsky-monster-encyclopedia-t"
    ],
    "encounterIds": [
      "encounter.return-to-alexandria.zorn-thorn"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.mythril-armor",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891",
          "jegged-return-to-alexandria-castle",
          "gamerguides-alexandria-castle-2"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.mythril-armlet",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891",
          "jegged-return-to-alexandria-castle",
          "gamerguides-alexandria-castle-2"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.beatrix-alexandria",
    "name": "Beatrix (Alexandria)",
    "sourceIds": [
      "gamefaqs-return-to-alexandria-71891",
      "jegged-return-to-alexandria-castle",
      "gamerguides-alexandria-castle-2",
      "elitegrindlab-missables",
      "gamefaqs-boss-guide-31490",
      "ffwiki-beatrix-boss",
      "ffsky-monster-encyclopedia-b"
    ],
    "encounterIds": [
      "encounter.return-to-alexandria.beatrix"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891",
          "jegged-return-to-alexandria-castle",
          "gamerguides-alexandria-castle-2",
          "elitegrindlab-missables"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ice-brand",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891",
          "jegged-return-to-alexandria-castle",
          "gamerguides-alexandria-castle-2",
          "elitegrindlab-missables"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.survival-vest",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891",
          "jegged-return-to-alexandria-castle",
          "gamerguides-alexandria-castle-2",
          "elitegrindlab-missables"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891",
          "jegged-return-to-alexandria-castle",
          "gamerguides-alexandria-castle-2",
          "elitegrindlab-missables"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891",
          "jegged-return-to-alexandria-castle",
          "gamerguides-alexandria-castle-2",
          "elitegrindlab-missables"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891",
          "jegged-return-to-alexandria-castle",
          "gamerguides-alexandria-castle-2",
          "elitegrindlab-missables"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891",
          "jegged-return-to-alexandria-castle",
          "gamerguides-alexandria-castle-2",
          "elitegrindlab-missables"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891",
          "jegged-return-to-alexandria-castle",
          "gamerguides-alexandria-castle-2",
          "elitegrindlab-missables"
        ]
      }
    ]
  },
  {
    "id": "enemy.ralvuimago",
    "name": "Ralvuimago",
    "sourceIds": [
      "gamefaqs-return-to-alexandria-71891",
      "jegged-return-to-alexandria-castle",
      "gamerguides-alexandria-castle-2",
      "elitegrindlab-gargan-roo",
      "cavesofnarshe-enemies",
      "rpgclassics-bestiary-n-s",
      "gamefaqs-boss-guide-31490",
      "kamigame-ralvuimago",
      "gamefaqs-treno-71891",
      "ffwiki-ralvuimago",
      "ffsky-monster-encyclopedia-r"
    ],
    "encounterIds": [
      "encounter.return-to-alexandria.ralvuimago"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891",
          "jegged-return-to-alexandria-castle",
          "gamerguides-alexandria-castle-2",
          "elitegrindlab-gargan-roo",
          "cavesofnarshe-enemies",
          "rpgclassics-bestiary-n-s"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.adaman-vest",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891",
          "jegged-return-to-alexandria-castle",
          "gamerguides-alexandria-castle-2",
          "elitegrindlab-gargan-roo",
          "cavesofnarshe-enemies",
          "rpgclassics-bestiary-n-s"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.oak-staff",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891",
          "ffwiki-ralvuimago"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891",
          "cavesofnarshe-enemies",
          "ffwiki-ralvuimago"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891",
          "elitegrindlab-gargan-roo",
          "ffwiki-ralvuimago"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.tantarian",
    "name": "Tantarian",
    "sourceIds": [
      "gamefaqs-return-to-alexandria-71891",
      "gamefaqs-trouble-on-home-front-71891",
      "jegged-return-to-alexandria-castle",
      "jegged-trouble-on-home-front",
      "gamerguides-alexandria-castle-2",
      "rpgclassics-bestiary-t-z",
      "cavesofnarshe-tantarian",
      "gamefaqs-boss-guide-31490",
      "neoseeker-ffix-walkthrough-1816852",
      "squareenix-tantarian",
      "ffsky-monster-encyclopedia-t"
    ],
    "encounterIds": [
      "encounter.tantarian.disc-2-library",
      "encounter.tantarian.disc-3-library"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891",
          "gamefaqs-trouble-on-home-front-71891",
          "jegged-return-to-alexandria-castle",
          "jegged-trouble-on-home-front",
          "gamerguides-alexandria-castle-2",
          "rpgclassics-bestiary-t-z",
          "cavesofnarshe-tantarian"
        ],
        "note": "Jegged lists a 70% chance per connected steal attempt."
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891",
          "gamefaqs-trouble-on-home-front-71891",
          "jegged-return-to-alexandria-castle",
          "jegged-trouble-on-home-front",
          "gamerguides-alexandria-castle-2",
          "rpgclassics-bestiary-t-z",
          "cavesofnarshe-tantarian"
        ],
        "note": "Jegged lists a 23% chance per connected steal attempt."
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.silver-fork",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891",
          "gamefaqs-trouble-on-home-front-71891",
          "jegged-return-to-alexandria-castle",
          "jegged-trouble-on-home-front",
          "gamerguides-alexandria-castle-2",
          "rpgclassics-bestiary-t-z",
          "cavesofnarshe-tantarian"
        ],
        "note": "Jegged lists a 6% chance per connected steal attempt."
      },
      {
        "slot": "rare",
        "itemId": "game-item.demons-mail",
        "sourceIds": [
          "gamefaqs-return-to-alexandria-71891",
          "gamefaqs-trouble-on-home-front-71891",
          "jegged-return-to-alexandria-castle",
          "jegged-trouble-on-home-front",
          "gamerguides-alexandria-castle-2",
          "rpgclassics-bestiary-t-z",
          "cavesofnarshe-tantarian"
        ],
        "note": "Jegged lists a 0.4% chance per connected attempt; Master Thief raises this slot to 12.5%."
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.running-shoes",
        "sourceIds": [
          "gamefaqs-trouble-on-home-front-71891",
          "rpgclassics-bestiary-t-z",
          "cavesofnarshe-tantarian"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-trouble-on-home-front-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-trouble-on-home-front-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-trouble-on-home-front-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.carve-spider",
    "name": "Carve Spider",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-ice-cavern-71891",
      "jegged-ice-cavern",
      "gamefaqs-abilities-71891",
      "ffwiki-carve-spider",
      "ffsky-monster-encyclopedia-c"
    ],
    "encounterIds": [
      "encounter.nolrich-heights.world-map-pool",
      "encounter.lindblum-plateau.mountain-pool",
      "encounter.lindblum-plateau.forest-pool",
      "encounter.bentini-heights.world-map-pool",
      "encounter.mist-continent-disc-1-2.nolrich-heights",
      "encounter.mist-continent-disc-1-2.lindblum-plateau",
      "encounter.mist-continent-disc-1-2.bentini-heights",
      "encounter.mist-continent-disc-3.nolrich-heights",
      "encounter.mist-continent-disc-3.byan-heights",
      "encounter.mist-continent-disc-3.lindblum-plateau",
      "encounter.mist-continent-disc-3.bentini-heights",
      "encounter.mist-continent-disc-3.bohden-heights",
      "encounter.mist-continent-disc-4.nolrich-heights",
      "encounter.mist-continent-disc-4.byan-heights",
      "encounter.mist-continent-disc-4.lindblum-plateau",
      "encounter.mist-continent-disc-4.bentini-heights",
      "encounter.mist-continent-disc-4.bohden-heights",
      "encounter.return-to-gaia.mist-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-carve-spider"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-carve-spider"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-carve-spider"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-carve-spider"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-carve-spider"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-carve-spider"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.eye-drops",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-carve-spider"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-carve-spider"
        ]
      }
    ]
  },
  {
    "id": "enemy.mu",
    "name": "Mu",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-ice-cavern-71891",
      "jegged-ice-cavern",
      "gamefaqs-abilities-71891",
      "gamefaqs-evil-forest-71891",
      "jegged-evil-forest",
      "ffwiki-mu",
      "ffsky-monster-encyclopedia-m"
    ],
    "encounterIds": [
      "encounter.nolrich-heights.world-map-pool",
      "encounter.gunitas-basin.world-map-pool",
      "encounter.bentini-heights.world-map-pool",
      "encounter.mist-continent-disc-1-2.gunitas-basin",
      "encounter.mist-continent-disc-1-2.melda-plains",
      "encounter.mist-continent-disc-4.gunitas-basin",
      "encounter.mist-continent-disc-4.melda-plains",
      "encounter.mist-continent-disc-4.nolrich-heights",
      "encounter.mist-continent-disc-4.byan-heights",
      "encounter.return-to-gaia.mist-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-mu"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-mu"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-mu"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-mu"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-mu"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-mu"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.echo-screen",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-mu"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-mu"
        ]
      }
    ]
  },
  {
    "id": "enemy.python",
    "name": "Python",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-ice-cavern-71891",
      "jegged-ice-cavern",
      "gamefaqs-abilities-71891",
      "gamefaqs-evil-forest-71891",
      "jegged-evil-forest",
      "ffwiki-python",
      "ffsky-monster-encyclopedia-p"
    ],
    "encounterIds": [
      "encounter.nolrich-heights.world-map-pool",
      "encounter.gunitas-basin.world-map-pool",
      "encounter.mist-continent-disc-1-2.gunitas-basin",
      "encounter.mist-continent-disc-1-2.melda-plains",
      "encounter.mist-continent-disc-1-2.nolrich-heights",
      "encounter.mist-continent-disc-3.gunitas-basin",
      "encounter.mist-continent-disc-3.melda-plains",
      "encounter.mist-continent-disc-3.nolrich-heights",
      "encounter.mist-continent-disc-3.byan-heights",
      "encounter.mist-continent-disc-4.gunitas-basin",
      "encounter.mist-continent-disc-4.melda-plains",
      "encounter.mist-continent-disc-4.nolrich-heights",
      "encounter.mist-continent-disc-4.byan-heights",
      "encounter.return-to-gaia.mist-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-python"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-python"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-python"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-python"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-python"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-python"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-python"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-python"
        ]
      }
    ]
  },
  {
    "id": "enemy.ghost",
    "name": "Ghost",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-dali-71891",
      "jegged-dali",
      "gamerguides-dali",
      "cavesofnarshe-dali-walkthrough",
      "elitegrindlab-dali",
      "gamefaqs-abilities-71891",
      "ffwiki-ghost",
      "ffsky-monster-encyclopedia-g"
    ],
    "encounterIds": [
      "encounter.dali-underground.random-pool",
      "encounter.mist-continent-disc-1-2.bentini-heights",
      "encounter.mist-continent-disc-4.bentini-heights",
      "encounter.mist-continent-disc-4.bohden-heights",
      "encounter.return-to-gaia.mist-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ghost"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ghost"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ghost"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ghost"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ghost"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ghost"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.echo-screen",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ghost"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ghost"
        ]
      }
    ]
  },
  {
    "id": "enemy.vice",
    "name": "Vice",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-dali-71891",
      "jegged-dali",
      "gamerguides-dali",
      "cavesofnarshe-dali-walkthrough",
      "elitegrindlab-dali",
      "gamefaqs-abilities-71891",
      "ffwiki-vice",
      "ffsky-monster-encyclopedia-v",
      "ffonline-enemies-t-z"
    ],
    "encounterIds": [
      "encounter.dali-underground.random-pool",
      "encounter.lindblum-area.lowlands-pool",
      "encounter.mist-continent-disc-1-2.eunorus-plains",
      "encounter.mist-continent-disc-1-2.tuhandra-shores",
      "encounter.mist-continent-disc-1-2.nomarania-beach",
      "encounter.mist-continent-disc-1-2.king-ed-plains",
      "encounter.mist-continent-disc-1-2.metalark-shores",
      "encounter.mist-continent-disc-1-2.makiki-beach",
      "encounter.mist-continent-disc-1-2.derek-beach",
      "encounter.mist-continent-disc-1-2.lanshake-island",
      "encounter.mist-continent-disc-3.eunorus-plains",
      "encounter.mist-continent-disc-3.tuhandra-shores",
      "encounter.mist-continent-disc-3.nomarania-beach",
      "encounter.mist-continent-disc-3.king-ed-plains",
      "encounter.mist-continent-disc-3.metalark-shores",
      "encounter.mist-continent-disc-3.makiki-beach",
      "encounter.mist-continent-disc-3.derek-beach",
      "encounter.mist-continent-disc-3.lanshake-island",
      "encounter.mist-continent-disc-3.suma-archipelago",
      "encounter.mist-continent-disc-3.deadly-cape",
      "encounter.mist-continent-disc-3.vube-desert",
      "encounter.mist-continent-disc-3.eesistern-coast",
      "encounter.mist-continent-disc-3.zamo-basin",
      "encounter.mist-continent-disc-4.tuhandra-shores",
      "encounter.mist-continent-disc-4.nomarania-beach",
      "encounter.mist-continent-disc-4.king-ed-plains",
      "encounter.mist-continent-disc-4.derek-beach",
      "encounter.mist-continent-disc-4.deadly-cape",
      "encounter.return-to-gaia.mist-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.echo-screen",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-vice"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-vice"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-vice"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-vice"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-vice"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-vice"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.echo-screen",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-vice"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-vice"
        ]
      }
    ]
  },
  {
    "id": "enemy.skeleton",
    "name": "Skeleton",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-dali-71891",
      "jegged-dali",
      "gamerguides-dali",
      "cavesofnarshe-dali-walkthrough",
      "elitegrindlab-dali",
      "gamefaqs-abilities-71891",
      "ffwiki-skeleton",
      "gamefaqs-journey-to-burmecia-71891",
      "jegged-gizamaluke",
      "gamefaqs-grotto-south-gate-79143",
      "rpgclassics-gizamaluke",
      "cavesofnarshe-enemies",
      "elitegrindlab-burmecia",
      "ffsky-monster-encyclopedia-s"
    ],
    "encounterIds": [
      "encounter.dali-underground.random-pool",
      "encounter.gizamaluke-grotto.random-pool",
      "encounter.burmecia-region.world-map-pool",
      "encounter.mist-continent-disc-1-2.daines-horse-basin",
      "encounter.mist-continent-disc-1-2.vube-desert",
      "encounter.mist-continent-disc-1-2.eesistern-coast",
      "encounter.mist-continent-disc-4.togull-beach",
      "encounter.mist-continent-disc-4.daines-horse-basin",
      "encounter.mist-continent-disc-4.vube-desert",
      "encounter.mist-continent-disc-4.eesistern-coast",
      "encounter.mist-continent-disc-4.alexandria-plateau",
      "encounter.return-to-gaia.mist-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-skeleton"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-skeleton"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-skeleton"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-skeleton"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-skeleton"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-skeleton"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-skeleton"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-skeleton"
        ]
      }
    ]
  },
  {
    "id": "enemy.black-waltz-2",
    "name": "Black Waltz 2",
    "sourceIds": [
      "gamefaqs-dali-71891",
      "gamefaqs-dali-79143",
      "jegged-dali",
      "gamerguides-dali",
      "elitegrindlab-dali",
      "cavesofnarshe-dali-enemies",
      "ffwiki-black-waltz-2",
      "opatil-steal-list",
      "kamigame-dali-black-waltz-2",
      "ffsky-monster-encyclopedia-b"
    ],
    "encounterIds": [
      "encounter.dali.black-waltz-2"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.steepled-hat",
        "sourceIds": [
          "gamefaqs-dali-71891",
          "gamefaqs-dali-79143",
          "jegged-dali",
          "cavesofnarshe-dali-enemies",
          "elitegrindlab-dali",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.leather-plate",
        "sourceIds": [
          "gamefaqs-dali-71891",
          "gamefaqs-dali-79143",
          "jegged-dali",
          "cavesofnarshe-dali-enemies",
          "elitegrindlab-dali",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-dali-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-dali-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-dali-71891",
          "jegged-dali",
          "cavesofnarshe-dali-enemies"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-dali-71891",
          "cavesofnarshe-dali-enemies",
          "elitegrindlab-dali"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-dali-71891",
          "cavesofnarshe-dali-enemies",
          "elitegrindlab-dali"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-dali-71891",
          "cavesofnarshe-dali-enemies",
          "elitegrindlab-dali"
        ]
      }
    ]
  },
  {
    "id": "enemy.black-waltz-3-cargo-ship",
    "name": "Black Waltz 3 (Cargo Ship)",
    "sourceIds": [
      "gamefaqs-cargo-ship-71891",
      "jegged-cargo-ship",
      "rpgclassics-bestiary-a-c",
      "rpgclassics-cargo-ship-walkthrough",
      "cavesofnarshe-cargo-ship",
      "elitegrindlab-cargo-ship",
      "ffsky-monster-encyclopedia-b",
      "ffonline-bosses",
      "ffwiki-black-waltz-3"
    ],
    "encounterIds": [
      "encounter.cargo-ship.black-waltz-3"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.steepled-hat",
        "sourceIds": [
          "gamefaqs-cargo-ship-71891",
          "jegged-cargo-ship",
          "rpgclassics-bestiary-a-c",
          "elitegrindlab-cargo-ship"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.linen-cuirass",
        "sourceIds": [
          "gamefaqs-cargo-ship-71891",
          "jegged-cargo-ship",
          "rpgclassics-bestiary-a-c",
          "elitegrindlab-cargo-ship"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.silver-gloves",
        "sourceIds": [
          "gamefaqs-cargo-ship-71891",
          "jegged-cargo-ship",
          "rpgclassics-bestiary-a-c",
          "elitegrindlab-cargo-ship"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-cargo-ship-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-cargo-ship-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-cargo-ship-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-cargo-ship-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-cargo-ship-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.griffin-treno-arena",
    "name": "Griffin (Treno arena)",
    "sourceIds": [
      "gamefaqs-treno-71891",
      "gamefaqs-weapon-shop-monsters-71891",
      "jegged-treno",
      "elitegrindlab-treno",
      "rpgclassics-treno-monsters",
      "gamefaqs-enemy-list-71891",
      "ffwiki-griffin",
      "cour89-griffin"
    ],
    "encounterIds": [
      "encounter.treno.griffin-challenge"
    ],
    "steals": [],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-weapon-shop-monsters-71891",
          "ffwiki-griffin"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-weapon-shop-monsters-71891",
          "ffwiki-griffin"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-weapon-shop-monsters-71891",
          "ffwiki-griffin"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-weapon-shop-monsters-71891",
          "ffwiki-griffin"
        ]
      }
    ]
  },
  {
    "id": "enemy.amdusias-treno-arena",
    "name": "Amdusias (Treno arena)",
    "sourceIds": [
      "gamefaqs-weapon-shop-monsters-71891",
      "gamefaqs-aerial-exploration-71891",
      "gamefaqs-shops-71891",
      "rpgclassics-synthesis",
      "gamefaqs-preparing-to-leave-71891",
      "elitegrindlab-treno",
      "ffwiki-amdusias",
      "cour89-amdusias-treno-arena"
    ],
    "encounterIds": [
      "encounter.treno.amdusias-challenge"
    ],
    "steals": [],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-weapon-shop-monsters-71891",
          "ffwiki-amdusias"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-weapon-shop-monsters-71891",
          "ffwiki-amdusias"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-weapon-shop-monsters-71891",
          "ffwiki-amdusias"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-weapon-shop-monsters-71891",
          "ffwiki-amdusias"
        ]
      }
    ]
  },
  {
    "id": "enemy.catoblepas-treno-arena",
    "name": "Catoblepas (Treno arena)",
    "sourceIds": [
      "gamefaqs-card-tournament-71891",
      "gamefaqs-weapon-shop-monsters-71891",
      "elitegrindlab-treno-tournament",
      "elitegrindlab-treno",
      "flactem-disc-3-treno",
      "rpgclassics-treno-monsters",
      "gamefaqs-enemy-list-71891",
      "ffwiki-catoblepas",
      "cour89-catoblepas",
      "ffsky-monster-encyclopedia-c"
    ],
    "encounterIds": [
      "encounter.treno.catoblepas-challenge"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.soft",
        "sourceIds": [
          "flactem-disc-3-treno",
          "gamefaqs-enemy-list-71891",
          "ffwiki-catoblepas"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "flactem-disc-3-treno",
          "gamefaqs-enemy-list-71891",
          "ffwiki-catoblepas"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "flactem-disc-3-treno",
          "gamefaqs-enemy-list-71891",
          "ffwiki-catoblepas"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "flactem-disc-3-treno",
          "gamefaqs-enemy-list-71891",
          "ffwiki-catoblepas"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-weapon-shop-monsters-71891",
          "ffwiki-catoblepas"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-weapon-shop-monsters-71891",
          "ffwiki-catoblepas"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-weapon-shop-monsters-71891",
          "ffwiki-catoblepas"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-weapon-shop-monsters-71891",
          "ffwiki-catoblepas"
        ]
      }
    ]
  },
  {
    "id": "enemy.behemoth-treno-arena",
    "name": "Behemoth (Treno arena)",
    "sourceIds": [
      "gamefaqs-return-to-gaia-71891",
      "gamefaqs-weapon-shop-monsters-71891",
      "rpgclassics-treno-monsters",
      "elitegrindlab-treno",
      "ffwiki-behemoth",
      "cour89-behemoth-treno-arena"
    ],
    "encounterIds": [
      "encounter.treno.behemoth-challenge"
    ],
    "steals": [],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-weapon-shop-monsters-71891",
          "ffwiki-behemoth"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-weapon-shop-monsters-71891",
          "ffwiki-behemoth"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-weapon-shop-monsters-71891",
          "ffwiki-behemoth"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-weapon-shop-monsters-71891",
          "ffwiki-behemoth"
        ]
      }
    ]
  },
  {
    "id": "enemy.black-waltz-3-rematch",
    "name": "Black Waltz 3 (Summit Station rematch)",
    "sourceIds": [
      "gamefaqs-journey-to-treno-71891",
      "jegged-summit-station",
      "gamerguides-summit-station",
      "strategywiki-summit-station",
      "elitegrindlab-south-gate",
      "ffwiki-black-waltz-3",
      "ffsky-monster-encyclopedia-b"
    ],
    "encounterIds": [
      "encounter.summit-station.black-waltz-3-rematch"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.steepled-hat",
        "sourceIds": [
          "gamefaqs-journey-to-treno-71891",
          "jegged-summit-station",
          "gamerguides-summit-station"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.lightning-staff",
        "sourceIds": [
          "gamefaqs-journey-to-treno-71891",
          "jegged-summit-station",
          "gamerguides-summit-station"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.flame-staff",
        "sourceIds": [
          "gamefaqs-journey-to-treno-71891",
          "jegged-summit-station",
          "gamerguides-summit-station"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-journey-to-treno-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-journey-to-treno-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-journey-to-treno-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-journey-to-treno-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-journey-to-treno-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.trick-sparrow",
    "name": "Trick Sparrow",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-journey-to-treno-71891",
      "jegged-summit-station",
      "gamerguides-summit-station",
      "gamefaqs-monster-list-20490",
      "ffwiki-trick-sparrow",
      "ffsky-monster-encyclopedia-t"
    ],
    "encounterIds": [
      "encounter.bentini-heights.world-map-pool",
      "encounter.mist-continent-disc-1-2.bentini-heights",
      "encounter.mist-continent-disc-3.bentini-heights",
      "encounter.mist-continent-disc-3.bohden-heights",
      "encounter.mist-continent-disc-4.bentini-heights",
      "encounter.mist-continent-disc-4.bohden-heights",
      "encounter.return-to-gaia.mist-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-trick-sparrow"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-trick-sparrow"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-trick-sparrow"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-trick-sparrow"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-trick-sparrow"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-trick-sparrow"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.echo-screen",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-trick-sparrow"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-trick-sparrow"
        ]
      }
    ]
  },
  {
    "id": "enemy.axe-beak",
    "name": "Axe Beak",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-exploring-lindblum-71891",
      "cavesofnarshe-lindblum-walkthrough",
      "ffwiki-lindblum",
      "ffwiki-axe-beak",
      "ffsky-monster-encyclopedia-a"
    ],
    "encounterIds": [
      "encounter.lindblum-plateau.mountain-pool",
      "encounter.lindblum-plateau.forest-pool",
      "encounter.mist-continent-disc-1-2.lindblum-plateau",
      "encounter.mist-continent-disc-3.lindblum-plateau",
      "encounter.mist-continent-disc-3.togull-beach",
      "encounter.mist-continent-disc-3.eleanor-coast",
      "encounter.mist-continent-disc-3.daines-horse-basin",
      "encounter.mist-continent-disc-3.vube-desert",
      "encounter.mist-continent-disc-3.eesistern-coast",
      "encounter.mist-continent-disc-3.alexandria-plateau",
      "encounter.mist-continent-disc-4.lindblum-plateau",
      "encounter.return-to-gaia.mist-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-axe-beak"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-axe-beak"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-axe-beak"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-axe-beak"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-axe-beak"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-axe-beak"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.echo-screen",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-axe-beak"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-axe-beak"
        ]
      }
    ]
  },
  {
    "id": "enemy.bomb",
    "name": "Bomb",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-exploring-lindblum-71891",
      "cavesofnarshe-lindblum-walkthrough",
      "ffwiki-lindblum",
      "ffwiki-bomb-ix",
      "ffsky-monster-encyclopedia-b"
    ],
    "encounterIds": [
      "encounter.lindblum-plateau.forest-pool",
      "encounter.mist-continent-disc-1-2.lindblum-plateau",
      "encounter.mist-continent-disc-3.lindblum-plateau",
      "encounter.mist-continent-disc-3.alexandria-plateau",
      "encounter.mist-continent-disc-4.lindblum-plateau",
      "encounter.mist-continent-disc-4.alexandria-plateau",
      "encounter.return-to-gaia.mist-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-bomb-ix"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-bomb-ix"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-bomb-ix"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-bomb-ix"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-bomb-ix"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-bomb-ix"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-bomb-ix"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-bomb-ix"
        ]
      }
    ]
  },
  {
    "id": "enemy.fang-b",
    "name": "Fang [B] (Festival of the Hunt)",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-hunt-minigame-71891",
      "cavesofnarshe-hunt-enemies",
      "cavesofnarshe-hunt-walkthrough",
      "ffsky-monster-encyclopedia-f"
    ],
    "encounterIds": [
      "encounter.lindblum.festival-random-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "cavesofnarshe-hunt-enemies"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "cavesofnarshe-hunt-enemies"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "cavesofnarshe-hunt-enemies"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "cavesofnarshe-hunt-enemies"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "cavesofnarshe-hunt-enemies"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "cavesofnarshe-hunt-enemies"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "cavesofnarshe-hunt-enemies"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "cavesofnarshe-hunt-enemies"
        ]
      }
    ]
  },
  {
    "id": "enemy.mu-b",
    "name": "Mu [B] (Festival of the Hunt)",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-hunt-minigame-71891",
      "cavesofnarshe-hunt-enemies",
      "cavesofnarshe-hunt-walkthrough",
      "ffsky-monster-encyclopedia-m",
      "opatil-enemies-list-2"
    ],
    "encounterIds": [
      "encounter.lindblum.festival-random-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "cavesofnarshe-hunt-enemies"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "cavesofnarshe-hunt-enemies"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "cavesofnarshe-hunt-enemies"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "cavesofnarshe-hunt-enemies"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "cavesofnarshe-hunt-enemies"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "cavesofnarshe-hunt-enemies"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "cavesofnarshe-hunt-enemies"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "cavesofnarshe-hunt-enemies"
        ]
      }
    ]
  },
  {
    "id": "enemy.trick-sparrow-hunt",
    "name": "Trick Sparrow (Festival of the Hunt)",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-hunt-minigame-71891",
      "cavesofnarshe-hunt-enemies",
      "cavesofnarshe-hunt-walkthrough",
      "elitegrindlab-lindblum"
    ],
    "encounterIds": [
      "encounter.lindblum.festival-random-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-hunt-minigame-71891",
          "cavesofnarshe-hunt-enemies",
          "elitegrindlab-lindblum"
        ],
        "note": "GameFAQs' Enemy List carries over the ordinary Ore slot and EliteGrindLab reports one Ore steal; the GameFAQs Festival text says Hunt battles give no item rewards and Caves of Narshe lists no steals."
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "cavesofnarshe-hunt-enemies"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "cavesofnarshe-hunt-enemies"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "cavesofnarshe-hunt-enemies"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "cavesofnarshe-hunt-enemies"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "cavesofnarshe-hunt-enemies"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "cavesofnarshe-hunt-enemies"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "cavesofnarshe-hunt-enemies"
        ]
      }
    ]
  },
  {
    "id": "enemy.zaghnol-hunt",
    "name": "Zaghnol (Festival of the Hunt)",
    "sourceIds": [
      "gamefaqs-hunt-minigame-71891",
      "gamefaqs-lindblum-71891",
      "jegged-lindblum",
      "gamerguides-lindblum",
      "cavesofnarshe-hunt-enemies",
      "cavesofnarshe-hunt-walkthrough",
      "ffsky-monster-encyclopedia-z"
    ],
    "encounterIds": [
      "encounter.lindblum.festival-zaghnol"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.mythril-gloves",
        "sourceIds": [
          "gamefaqs-hunt-minigame-71891",
          "jegged-lindblum",
          "gamerguides-lindblum"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.needle-fork",
        "sourceIds": [
          "gamefaqs-hunt-minigame-71891",
          "jegged-lindblum",
          "gamerguides-lindblum"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-hunt-minigame-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-hunt-minigame-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-hunt-minigame-71891",
          "cavesofnarshe-hunt-enemies"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-hunt-minigame-71891",
          "cavesofnarshe-hunt-enemies"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-hunt-minigame-71891",
          "cavesofnarshe-hunt-enemies"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-hunt-minigame-71891",
          "cavesofnarshe-hunt-enemies"
        ]
      }
    ]
  },
  {
    "id": "enemy.clipper",
    "name": "Clipper",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "cavesofnarshe-enemies",
      "cavesofnarshe-lindblum-walkthrough",
      "gamefaqs-exploring-lindblum-71891",
      "gamefaqs-abilities-71891",
      "ffwiki-clipper",
      "ffsky-monster-encyclopedia-c"
    ],
    "encounterIds": [
      "encounter.lindblum-area.lowlands-pool",
      "encounter.mist-continent-disc-1-2.lachenta-wetlands",
      "encounter.mist-continent-disc-3.lachenta-wetlands",
      "encounter.mist-continent-disc-3.zamo-basin",
      "encounter.mist-continent-disc-4.lachenta-wetlands",
      "encounter.mist-continent-disc-4.zamo-basin",
      "encounter.return-to-gaia.mist-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-clipper"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-clipper"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-clipper"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-clipper"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-clipper"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-clipper"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.echo-screen",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-clipper"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-clipper"
        ]
      }
    ]
  },
  {
    "id": "enemy.hedgehog-pie",
    "name": "Hedgehog Pie",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "cavesofnarshe-enemies",
      "cavesofnarshe-lindblum-walkthrough",
      "gamefaqs-exploring-lindblum-71891",
      "gamefaqs-abilities-71891",
      "ffwiki-hedgehog-pie",
      "ffsky-monster-encyclopedia-h",
      "ffonline-enemies-g-j"
    ],
    "encounterIds": [
      "encounter.lindblum-area.lowlands-pool",
      "encounter.mist-continent-disc-1-2.eunorus-plains",
      "encounter.mist-continent-disc-1-2.tuhandra-shores",
      "encounter.mist-continent-disc-1-2.nomarania-beach",
      "encounter.mist-continent-disc-3.eunorus-plains",
      "encounter.mist-continent-disc-3.tuhandra-shores",
      "encounter.mist-continent-disc-3.nomarania-beach",
      "encounter.mist-continent-disc-3.vube-desert",
      "encounter.mist-continent-disc-3.eesistern-coast",
      "encounter.mist-continent-disc-3.zamo-basin",
      "encounter.mist-continent-disc-4.tuhandra-shores",
      "encounter.mist-continent-disc-4.nomarania-beach",
      "encounter.mist-continent-disc-4.zamo-basin",
      "encounter.return-to-gaia.mist-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-hedgehog-pie"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-hedgehog-pie"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-hedgehog-pie"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-hedgehog-pie"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-hedgehog-pie"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-hedgehog-pie"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-hedgehog-pie"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-hedgehog-pie"
        ]
      }
    ]
  },
  {
    "id": "enemy.ironite",
    "name": "Ironite",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "cavesofnarshe-enemies",
      "cavesofnarshe-lindblum-walkthrough",
      "gamefaqs-exploring-lindblum-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-burmecia-71891",
      "jegged-burmecia",
      "gamerguides-burmecia",
      "elitegrindlab-burmecia",
      "ffwiki-ironite",
      "ffsky-monster-encyclopedia-ij"
    ],
    "encounterIds": [
      "encounter.lindblum-area.lowlands-pool",
      "encounter.burmecia.city-random-pool",
      "encounter.mist-continent-disc-1-2.king-ed-plains",
      "encounter.mist-continent-disc-1-2.metalark-shores",
      "encounter.mist-continent-disc-1-2.makiki-beach",
      "encounter.mist-continent-disc-1-2.derek-beach",
      "encounter.mist-continent-disc-1-2.lanshake-island",
      "encounter.mist-continent-disc-3.king-ed-plains",
      "encounter.mist-continent-disc-3.metalark-shores",
      "encounter.mist-continent-disc-3.makiki-beach",
      "encounter.mist-continent-disc-3.derek-beach",
      "encounter.mist-continent-disc-3.lanshake-island",
      "encounter.mist-continent-disc-3.suma-archipelago",
      "encounter.mist-continent-disc-3.deadly-cape",
      "encounter.mist-continent-disc-3.edgecry-coast",
      "encounter.mist-continent-disc-3.togull-beach",
      "encounter.mist-continent-disc-3.zamo-basin",
      "encounter.mist-continent-disc-4.king-ed-plains",
      "encounter.mist-continent-disc-4.metalark-shores",
      "encounter.mist-continent-disc-4.makiki-beach",
      "encounter.mist-continent-disc-4.derek-beach",
      "encounter.mist-continent-disc-4.lanshake-island",
      "encounter.mist-continent-disc-4.suma-archipelago",
      "encounter.mist-continent-disc-4.deadly-cape",
      "encounter.return-to-gaia.mist-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ironite"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.soft",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ironite"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ironite"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ironite"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ironite"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ironite"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.soft",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ironite"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ironite"
        ]
      }
    ]
  },
  {
    "id": "enemy.ladybird",
    "name": "Ladybird (Ladybug in non-PAL versions)",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "cavesofnarshe-enemies",
      "cavesofnarshe-lindblum-walkthrough",
      "gamefaqs-exploring-lindblum-71891",
      "gamefaqs-abilities-71891",
      "ffwiki-ladybug",
      "ffsky-monster-encyclopedia-l",
      "ffonline-enemies-k-o"
    ],
    "encounterIds": [
      "encounter.lindblum-area.lowlands-pool",
      "encounter.bentini-heights.world-map-pool",
      "encounter.mist-continent-disc-1-2.eunorus-plains",
      "encounter.mist-continent-disc-1-2.tuhandra-shores",
      "encounter.mist-continent-disc-1-2.nomarania-beach",
      "encounter.mist-continent-disc-4.eunorus-plains",
      "encounter.mist-continent-disc-4.tuhandra-shores",
      "encounter.mist-continent-disc-4.nomarania-beach",
      "encounter.return-to-gaia.mist-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.eye-drops",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ladybug"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ladybug"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ladybug"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ladybug"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ladybug"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ladybug"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ladybug"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ladybug"
        ]
      }
    ]
  },
  {
    "id": "enemy.mandragora",
    "name": "Mandragora",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "cavesofnarshe-enemies",
      "cavesofnarshe-lindblum-walkthrough",
      "gamefaqs-exploring-lindblum-71891",
      "gamefaqs-abilities-71891",
      "ffwiki-mandragora",
      "ffsky-monster-encyclopedia-m"
    ],
    "encounterIds": [
      "encounter.lindblum-area.lowlands-pool",
      "encounter.bentini-heights.world-map-pool",
      "encounter.mist-continent-disc-1-2.king-ed-plains",
      "encounter.mist-continent-disc-1-2.bentini-heights",
      "encounter.mist-continent-disc-3.king-ed-plains",
      "encounter.mist-continent-disc-3.deadly-cape",
      "encounter.mist-continent-disc-3.edgecry-coast",
      "encounter.mist-continent-disc-3.togull-beach",
      "encounter.mist-continent-disc-3.bentini-heights",
      "encounter.mist-continent-disc-3.bohden-heights",
      "encounter.mist-continent-disc-3.zamo-basin",
      "encounter.mist-continent-disc-3.alexandria-plateau",
      "encounter.mist-continent-disc-4.bentini-heights",
      "encounter.mist-continent-disc-4.bohden-heights",
      "encounter.mist-continent-disc-4.alexandria-plateau",
      "encounter.return-to-gaia.mist-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.echo-screen",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-mandragora"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-mandragora"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-mandragora"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-mandragora"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-mandragora"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-mandragora"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-mandragora"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-mandragora"
        ]
      }
    ]
  },
  {
    "id": "enemy.serpion",
    "name": "Serpion",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "cavesofnarshe-enemies",
      "cavesofnarshe-lindblum-walkthrough",
      "gamefaqs-exploring-lindblum-71891",
      "gamefaqs-abilities-71891",
      "ffwiki-serpion",
      "ffsky-monster-encyclopedia-s"
    ],
    "encounterIds": [
      "encounter.lindblum-area.lowlands-pool",
      "encounter.mist-continent-disc-1-2.eunorus-plains",
      "encounter.mist-continent-disc-1-2.tuhandra-shores",
      "encounter.mist-continent-disc-1-2.lachenta-wetlands",
      "encounter.mist-continent-disc-1-2.nomarania-beach",
      "encounter.mist-continent-disc-1-2.king-ed-plains",
      "encounter.mist-continent-disc-1-2.metalark-shores",
      "encounter.mist-continent-disc-1-2.makiki-beach",
      "encounter.mist-continent-disc-1-2.derek-beach",
      "encounter.mist-continent-disc-1-2.lanshake-island",
      "encounter.mist-continent-disc-3.eunorus-plains",
      "encounter.mist-continent-disc-3.tuhandra-shores",
      "encounter.mist-continent-disc-3.lachenta-wetlands",
      "encounter.mist-continent-disc-3.nomarania-beach",
      "encounter.mist-continent-disc-3.king-ed-plains",
      "encounter.mist-continent-disc-3.metalark-shores",
      "encounter.mist-continent-disc-3.makiki-beach",
      "encounter.mist-continent-disc-3.derek-beach",
      "encounter.mist-continent-disc-3.lanshake-island",
      "encounter.mist-continent-disc-3.suma-archipelago",
      "encounter.mist-continent-disc-3.deadly-cape",
      "encounter.mist-continent-disc-3.edgecry-coast",
      "encounter.mist-continent-disc-3.togull-beach",
      "encounter.mist-continent-disc-3.zamo-basin",
      "encounter.mist-continent-disc-4.eunorus-plains",
      "encounter.mist-continent-disc-4.tuhandra-shores",
      "encounter.mist-continent-disc-4.lachenta-wetlands",
      "encounter.mist-continent-disc-4.nomarania-beach",
      "encounter.mist-continent-disc-4.king-ed-plains",
      "encounter.mist-continent-disc-4.metalark-shores",
      "encounter.mist-continent-disc-4.makiki-beach",
      "encounter.mist-continent-disc-4.derek-beach",
      "encounter.mist-continent-disc-4.lanshake-island",
      "encounter.mist-continent-disc-4.deadly-cape",
      "encounter.mist-continent-disc-4.edgecry-coast",
      "encounter.mist-continent-disc-4.togull-beach",
      "encounter.mist-continent-disc-4.zamo-basin",
      "encounter.return-to-gaia.mist-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.antidote",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-serpion"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-serpion"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-serpion"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ],
        "note": "GameFAQs lists Ether; Final Fantasy Wiki lists Nothing in this Rare slot. Both published claims remain visible without merging them."
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-serpion"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.eye-drops",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-serpion"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-serpion"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-serpion"
        ]
      }
    ]
  },
  {
    "id": "enemy.axolotl",
    "name": "Axolotl",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "cavesofnarshe-enemies",
      "cavesofnarshe-lindblum-walkthrough",
      "gamefaqs-exploring-lindblum-71891",
      "elitegrindlab-qus-marsh",
      "gamefaqs-abilities-71891",
      "ffwiki-axolotl",
      "ffsky-monster-encyclopedia-a"
    ],
    "encounterIds": [
      "encounter.qus-marsh.disc-1-interior-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-axolotl"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-axolotl"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-axolotl"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-axolotl"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-axolotl"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-axolotl"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-axolotl"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-axolotl"
        ]
      }
    ]
  },
  {
    "id": "enemy.gigan-toad-a",
    "name": "Gigan Toad [A]",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "cavesofnarshe-enemies",
      "cavesofnarshe-lindblum-walkthrough",
      "gamefaqs-exploring-lindblum-71891",
      "elitegrindlab-qus-marsh",
      "gamefaqs-abilities-71891",
      "ffwiki-gigan-toad",
      "ffsky-monster-encyclopedia-g"
    ],
    "encounterIds": [
      "encounter.qus-marsh.disc-1-interior-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-gigan-toad"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-gigan-toad"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-gigan-toad"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-gigan-toad"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-gigan-toad"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-gigan-toad"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-gigan-toad"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-gigan-toad"
        ]
      }
    ]
  },
  {
    "id": "enemy.sahagin",
    "name": "Sahagin",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-journey-to-outer-continent-71891",
      "gamefaqs-outer-continent-71891",
      "elitegrindlab-qus-marsh",
      "flactem-disc-2-fossil-roo-outer-continent",
      "gamefaqs-abilities-71891",
      "opatil-steal-list",
      "opatil-drop-list",
      "ffwiki-sahagin-ix",
      "ffsky-monster-encyclopedia-s"
    ],
    "encounterIds": [
      "encounter.qus-marsh.outer-continent-disc-ii-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "opatil-steal-list"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "opatil-drop-list"
        ]
      }
    ]
  },
  {
    "id": "enemy.gigan-toad-b",
    "name": "Gigan Toad [B]",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-journey-to-outer-continent-71891",
      "gamefaqs-outer-continent-71891",
      "elitegrindlab-qus-marsh",
      "flactem-disc-2-fossil-roo-outer-continent",
      "gamefaqs-abilities-71891",
      "rpgclassics-bestiary-c-g",
      "ffwiki-gigan-toad",
      "ffsky-monster-encyclopedia-g"
    ],
    "encounterIds": [
      "encounter.qus-marsh.outer-continent-disc-ii-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.echo-screen",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.quale",
    "name": "Quale",
    "sourceIds": [
      "gamefaqs-frog-catching-71891",
      "elitegrindlab-qus-marsh",
      "rpgclassics-bestiary-n-s",
      "ffsky-monster-encyclopedia-q"
    ],
    "encounterIds": [
      "encounter.qus-marsh.quale-99-frogs"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-frog-catching-71891",
          "elitegrindlab-qus-marsh",
          "rpgclassics-bestiary-n-s"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ninja-gear",
        "sourceIds": [
          "gamefaqs-frog-catching-71891",
          "elitegrindlab-qus-marsh",
          "rpgclassics-bestiary-n-s"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.gluttons-robe",
        "sourceIds": [
          "gamefaqs-frog-catching-71891",
          "elitegrindlab-qus-marsh",
          "rpgclassics-bestiary-n-s"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.robe-of-lords",
        "sourceIds": [
          "gamefaqs-frog-catching-71891",
          "elitegrindlab-qus-marsh",
          "rpgclassics-bestiary-n-s"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-frog-catching-71891",
          "elitegrindlab-qus-marsh",
          "rpgclassics-bestiary-n-s"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-frog-catching-71891",
          "elitegrindlab-qus-marsh",
          "rpgclassics-bestiary-n-s"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-frog-catching-71891",
          "elitegrindlab-qus-marsh",
          "rpgclassics-bestiary-n-s"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-frog-catching-71891",
          "elitegrindlab-qus-marsh",
          "rpgclassics-bestiary-n-s"
        ]
      }
    ]
  },
  {
    "id": "enemy.anemone",
    "name": "Anemone",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-item-locations-54996",
      "gamefaqs-on-the-high-seas-71891",
      "jegged-blue-narciss",
      "gamerguides-side-questing-2",
      "elitegrindlab-qus-marsh",
      "gamefaqs-abilities-71891",
      "gamefaqs-forgotten-continent-71891",
      "gamefaqs-qus-marsh-60521",
      "gamefaqs-frog-catching-71891",
      "rpgclassics-disc-3-walkthrough",
      "ffsky-monster-encyclopedia-a"
    ],
    "encounterIds": [
      "encounter.lanar-island.qus-marsh.anemone-opportunity",
      "encounter.blairsurpass.qus-marsh.anemone-opportunity"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-item-locations-54996"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-item-locations-54996"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-item-locations-54996"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.eye-drops",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-item-locations-54996"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-item-locations-54996"
        ]
      }
    ]
  },
  {
    "id": "enemy.cactuar",
    "name": "Cactuar",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-monster-list-20490",
      "gamefaqs-outer-continent-71891",
      "jegged-conde-petie",
      "rpgclassics-outer-continent",
      "gamefaqs-abilities-71891",
      "jegged-world-map-cactuar",
      "ffsky-monster-encyclopedia-c"
    ],
    "encounterIds": [
      "encounter.outer-continent.dirt-pool",
      "encounter.forgotten-continent.blairsurpass-dirt-pool",
      "encounter.forgotten-continent.pilkiras-island-dirt-pool",
      "encounter.forgotten-continent.seaways-dirt-pool",
      "encounter.forgotten-continent.seaways-sunrise-dirt-pool",
      "encounter.forgotten-continent.gusty-valley-sunrise-dirt-pool",
      "encounter.return-to-gaia.outer-continent-world-map",
      "encounter.return-to-gaia.forgotten-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "jegged-world-map-cactuar"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "jegged-world-map-cactuar"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "jegged-world-map-cactuar"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "jegged-world-map-cactuar"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "jegged-world-map-cactuar"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "jegged-world-map-cactuar"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "jegged-world-map-cactuar"
        ]
      }
    ]
  },
  {
    "id": "enemy.goblin-mage",
    "name": "Goblin Mage",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-monster-list-20490",
      "gamefaqs-outer-continent-71891",
      "jegged-conde-petie",
      "rpgclassics-outer-continent",
      "gamefaqs-abilities-71891",
      "jegged-world-map-goblin-mage",
      "ffsky-monster-encyclopedia-g"
    ],
    "encounterIds": [
      "encounter.outer-continent.dirt-pool",
      "encounter.outer-continent.grass-pool",
      "encounter.conde-petie-mountain-path.lucid-plains-pool",
      "encounter.journey-to-iifa-tree.pualei-plains-pool",
      "encounter.return-to-gaia.outer-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "jegged-world-map-goblin-mage"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "jegged-world-map-goblin-mage"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.echo-screen",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "jegged-world-map-goblin-mage"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.griffin",
    "name": "Griffin",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-monster-list-20490",
      "gamefaqs-outer-continent-71891",
      "jegged-conde-petie",
      "rpgclassics-outer-continent",
      "gamefaqs-abilities-71891",
      "jegged-world-map-griffin",
      "gamefaqs-magdalene-forest-71891",
      "gamefaqs-cleyra-71891",
      "jegged-cleyra",
      "jegged-fossil-roo",
      "rpgclassics-fossil-roo",
      "opatil-steal-list",
      "opatil-drop-list",
      "ffsky-monster-encyclopedia-g"
    ],
    "encounterIds": [
      "encounter.outer-continent.dirt-pool",
      "encounter.outer-continent.grass-pool",
      "encounter.outer-continent.marsh-pool",
      "encounter.outer-continent.forest-pool",
      "encounter.outer-continent.beach-pool",
      "encounter.magdalene-forest.outer-forest-pool",
      "encounter.magdalene-forest.dead-forest-pool",
      "encounter.fossil-roo.random-pool",
      "encounter.return-to-gaia.outer-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "jegged-world-map-griffin",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.peridot",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "jegged-world-map-griffin",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "jegged-world-map-griffin",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "jegged-world-map-griffin",
          "opatil-drop-list"
        ]
      }
    ]
  },
  {
    "id": "enemy.myconid",
    "name": "Myconid",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-magdalene-forest-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-iifa-tree-71891",
      "jegged-iifa-tree",
      "rpgclassics-kraken-bestiary",
      "opatil-steal-list",
      "opatil-drop-list",
      "ffwiki-myconid",
      "ffsky-monster-encyclopedia-m"
    ],
    "encounterIds": [
      "encounter.magdalene-forest.dead-forest-pool",
      "encounter.iifa-tree.tree-roots-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.eye-drops",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-kraken-bestiary",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-kraken-bestiary",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.echo-screen",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-kraken-bestiary",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-kraken-bestiary",
          "opatil-drop-list"
        ]
      }
    ]
  },
  {
    "id": "enemy.zemzelett",
    "name": "Zemzelett",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-magdalene-forest-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-bestiary-t-z",
      "ffwiki-zemzelett",
      "ffsky-monster-encyclopedia-z"
    ],
    "encounterIds": [
      "encounter.magdalene-forest.dead-forest-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.eye-drops",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.zaghnol-b",
    "name": "Zaghnol [B] (regular world-map form)",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-monster-list-20490",
      "gamefaqs-outer-continent-71891",
      "jegged-conde-petie",
      "rpgclassics-outer-continent",
      "gamefaqs-abilities-71891",
      "jegged-world-map-zaghnol",
      "gamefaqs-cleyra-71891",
      "jegged-cleyra",
      "opatil-steal-list",
      "opatil-drop-list",
      "ffsky-monster-encyclopedia-z"
    ],
    "encounterIds": [
      "encounter.outer-continent.dirt-pool",
      "encounter.outer-continent.grass-pool",
      "encounter.outer-continent.marsh-pool",
      "encounter.outer-continent.forest-pool",
      "encounter.outer-continent.beach-pool",
      "encounter.magdalene-forest.outer-forest-pool",
      "encounter.pinnacle-rocks.random-pool",
      "encounter.forgotten-continent.gusty-valley-forest-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "jegged-world-map-zaghnol",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "jegged-world-map-zaghnol",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "jegged-world-map-zaghnol",
          "opatil-steal-list"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.eye-drops",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "jegged-world-map-zaghnol",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "jegged-world-map-zaghnol",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.friendly-ladybird",
    "name": "Friendly Ladybird (Ladybug)",
    "sourceIds": [
      "gamefaqs-monster-list-20490",
      "gamefaqs-friendly-creatures-71891",
      "gamefaqs-outer-continent-71891",
      "gamefaqs-magdalene-forest-71891",
      "flactem-friendly-monsters",
      "jegged-friendly-monsters",
      "rpgclassics-friendly-monsters",
      "ffwiki-ladybug",
      "drslice-friendly-ladybug",
      "opatil-friendly-creature-stats"
    ],
    "encounterIds": [
      "encounter.outer-continent.grass-pool",
      "encounter.outer-continent.forest-pool",
      "encounter.magdalene-forest.outer-forest-pool",
      "encounter.mist-continent-disc-3.eunorus-plains",
      "encounter.mist-continent-disc-3.tuhandra-shores",
      "encounter.mist-continent-disc-3.nomarania-beach",
      "encounter.mist-continent-disc-4.eunorus-plains",
      "encounter.mist-continent-disc-4.tuhandra-shores",
      "encounter.mist-continent-disc-4.nomarania-beach",
      "encounter.return-to-gaia.mist-continent-friendly-creatures"
    ],
    "steals": [],
    "drops": []
  },
  {
    "id": "enemy.ark",
    "name": "Ark",
    "sourceIds": [
      "gamefaqs-forgotten-continent-71891",
      "jegged-oeilvert",
      "gamefaqs-enemy-list-71891"
    ],
    "encounterIds": [
      "encounter.oeilvert.ark"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-forgotten-continent-71891",
          "jegged-oeilvert",
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.power-vest",
        "sourceIds": [
          "gamefaqs-forgotten-continent-71891",
          "jegged-oeilvert",
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.holy-lance",
        "sourceIds": [
          "gamefaqs-forgotten-continent-71891",
          "jegged-oeilvert",
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-forgotten-continent-71891",
          "jegged-oeilvert",
          "gamefaqs-enemy-list-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.pumice-piece",
        "sourceIds": [
          "gamefaqs-forgotten-continent-71891",
          "jegged-oeilvert",
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-forgotten-continent-71891",
          "jegged-oeilvert",
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-forgotten-continent-71891",
          "jegged-oeilvert",
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-forgotten-continent-71891",
          "jegged-oeilvert",
          "gamefaqs-enemy-list-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.adamantoise",
    "name": "Adamantoise",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-monster-list-20490",
      "gamefaqs-forgotten-continent-71891",
      "jegged-desert-palace",
      "gamefaqs-abilities-71891",
      "ffsky-monster-encyclopedia-a"
    ],
    "encounterIds": [
      "encounter.forgotten-continent.blairsurpass-marsh-pool",
      "encounter.forgotten-continent.seaways-sunrise-dirt-pool",
      "encounter.return-to-gaia.mist-continent-world-map",
      "encounter.return-to-gaia.forgotten-continent-world-map",
      "encounter.mist-continent-disc-3.zamo-basin",
      "encounter.mist-continent-disc-4.lachenta-wetlands",
      "encounter.mist-continent-disc-4.zamo-basin"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-monster-list-20490"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-monster-list-20490"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-monster-list-20490"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-monster-list-20490"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-monster-list-20490"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-monster-list-20490"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.echo-screen",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-monster-list-20490"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-monster-list-20490"
        ]
      }
    ]
  },
  {
    "id": "enemy.armstrong",
    "name": "Armstrong",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-monster-list-20490",
      "gamefaqs-forgotten-continent-71891",
      "jegged-desert-palace",
      "gamefaqs-abilities-71891",
      "ffwiki-armstrong",
      "ffsky-monster-encyclopedia-a"
    ],
    "encounterIds": [
      "encounter.forgotten-continent.yuanshao-peninsula-dirt-pool",
      "encounter.forgotten-continent.yuanshao-peninsula-mountain-pool",
      "encounter.forgotten-continent.yuanshao-peninsula-grass-pool",
      "encounter.forgotten-continent.yuanshao-peninsula-forest-pool",
      "encounter.forgotten-continent.hadris-basin-dirt-pool",
      "encounter.forgotten-continent.hadris-basin-grass-pool",
      "encounter.forgotten-continent.blairsurpass-dirt-pool",
      "encounter.forgotten-continent.blairsurpass-mountain-pool",
      "encounter.forgotten-continent.pilkiras-island-dirt-pool",
      "encounter.forgotten-continent.pilkiras-island-mountain-pool",
      "encounter.forgotten-continent.pilkiras-island-forest-pool",
      "encounter.forgotten-continent.blairsurpass-grass-pool",
      "encounter.forgotten-continent.blairsurpass-forest-pool",
      "encounter.forgotten-continent.seaways-dirt-pool",
      "encounter.forgotten-continent.seaways-sunrise-dirt-pool",
      "encounter.forgotten-continent.seaways-mountain-pool",
      "encounter.forgotten-continent.seaways-grass-pool",
      "encounter.forgotten-continent.seaways-sunrise-grass-pool",
      "encounter.forgotten-continent.seaways-forest-pool",
      "encounter.forgotten-continent.gusty-valley-dirt-pool",
      "encounter.forgotten-continent.gusty-valley-sunrise-dirt-pool",
      "encounter.forgotten-continent.gusty-valley-mountain-pool",
      "encounter.forgotten-continent.gusty-valley-grass-pool",
      "encounter.forgotten-continent.gusty-valley-forest-pool",
      "encounter.return-to-gaia.forgotten-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-armstrong"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-armstrong"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-armstrong"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-armstrong"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-armstrong"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-armstrong"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.soft",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-armstrong"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-armstrong"
        ]
      }
    ]
  },
  {
    "id": "enemy.catoblepas",
    "name": "Catoblepas",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-monster-list-20490",
      "gamefaqs-forgotten-continent-71891",
      "jegged-desert-palace",
      "gamefaqs-abilities-71891",
      "ffwiki-catoblepas",
      "ffsky-monster-encyclopedia-c"
    ],
    "encounterIds": [
      "encounter.forgotten-continent.yuanshao-peninsula-dirt-pool",
      "encounter.forgotten-continent.yuanshao-peninsula-mountain-pool",
      "encounter.forgotten-continent.hadris-basin-dirt-pool",
      "encounter.forgotten-continent.blairsurpass-dirt-pool",
      "encounter.forgotten-continent.blairsurpass-mountain-pool",
      "encounter.forgotten-continent.pilkiras-island-dirt-pool",
      "encounter.forgotten-continent.pilkiras-island-mountain-pool",
      "encounter.forgotten-continent.seaways-dirt-pool",
      "encounter.forgotten-continent.seaways-sunrise-dirt-pool",
      "encounter.forgotten-continent.seaways-mountain-pool",
      "encounter.forgotten-continent.gusty-valley-dirt-pool",
      "encounter.forgotten-continent.gusty-valley-sunrise-dirt-pool",
      "encounter.forgotten-continent.gusty-valley-mountain-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.soft",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-catoblepas"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-catoblepas"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-catoblepas"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-catoblepas"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-catoblepas"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.soft",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-catoblepas"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-catoblepas"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-catoblepas"
        ]
      }
    ]
  },
  {
    "id": "enemy.jabberwock",
    "name": "Jabberwock",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-monster-list-20490",
      "gamefaqs-forgotten-continent-71891",
      "jegged-desert-palace",
      "gamefaqs-abilities-71891",
      "ffwiki-jabberwock",
      "ffsky-monster-encyclopedia-ij"
    ],
    "encounterIds": [
      "encounter.forgotten-continent.yuanshao-peninsula-dirt-pool",
      "encounter.forgotten-continent.hadris-basin-dirt-pool",
      "encounter.forgotten-continent.blairsurpass-dirt-pool",
      "encounter.forgotten-continent.pilkiras-island-dirt-pool",
      "encounter.forgotten-continent.seaways-dirt-pool",
      "encounter.return-to-gaia.forgotten-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.echo-screen",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ],
        "note": "Final Fantasy Wiki instead lists Ore in this Common slot; both identities remain source-scoped."
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-jabberwock"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-jabberwock"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-jabberwock"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-jabberwock"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-jabberwock"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-jabberwock"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.echo-screen",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-jabberwock"
        ]
      }
    ]
  },
  {
    "id": "enemy.friendly-jabberwock",
    "name": "Friendly Jabberwock",
    "sourceIds": [
      "gamefaqs-monster-list-20490",
      "gamefaqs-friendly-creatures-71891",
      "gamefaqs-forgotten-continent-71891",
      "jegged-friendly-monsters",
      "ffwiki-jabberwock",
      "drslice-friendly-jabberwock",
      "cour89-friendly-jabberwock",
      "jinsoku-friendly-jabberwock",
      "opatil-friendly-creature-stats"
    ],
    "encounterIds": [
      "encounter.forgotten-continent.blairsurpass-forest-pool",
      "encounter.forgotten-continent.pilkiras-island-forest-pool",
      "encounter.forgotten-continent.seaways-sunrise-grass-pool",
      "encounter.forgotten-continent.seaways-forest-pool"
    ],
    "steals": [],
    "drops": []
  },
  {
    "id": "enemy.gnoll",
    "name": "Gnoll",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-conde-petie-mountain-path-71891",
      "jegged-conde-petie-mountain-path",
      "gamefaqs-abilities-71891",
      "elitegrindlab-conde-petie-mountain-path",
      "ffwiki-gnoll",
      "ffsky-monster-encyclopedia-g"
    ],
    "encounterIds": [
      "encounter.conde-petie-mountain-path.random-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-gnoll"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-gnoll"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-gnoll"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-gnoll"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-gnoll"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.sapphire",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "elitegrindlab-conde-petie-mountain-path",
          "ffwiki-gnoll"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-gnoll"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-gnoll"
        ]
      }
    ]
  },
  {
    "id": "enemy.ochu",
    "name": "Ochu",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-conde-petie-mountain-path-71891",
      "jegged-conde-petie-mountain-path",
      "gamefaqs-abilities-71891",
      "ffwiki-ochu-ix",
      "ffsky-monster-encyclopedia-o"
    ],
    "encounterIds": [
      "encounter.conde-petie-mountain-path.random-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ochu-ix"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ochu-ix"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ochu-ix"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ochu-ix"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ochu-ix"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ochu-ix"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ochu-ix"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ochu-ix"
        ]
      }
    ]
  },
  {
    "id": "enemy.troll",
    "name": "Troll",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-conde-petie-mountain-path-71891",
      "jegged-conde-petie-mountain-path",
      "gamefaqs-abilities-71891",
      "ffwiki-troll-ix",
      "ffsky-monster-encyclopedia-t"
    ],
    "encounterIds": [
      "encounter.conde-petie-mountain-path.random-pool",
      "encounter.conde-petie-mountain-path.lucid-plains-pool",
      "encounter.journey-to-iifa-tree.pualei-plains-pool",
      "encounter.return-to-gaia.outer-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-troll-ix"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-troll-ix"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-troll-ix"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-troll-ix"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-troll-ix"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-troll-ix"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-troll-ix"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-troll-ix"
        ]
      }
    ]
  },
  {
    "id": "enemy.blazer-beetle",
    "name": "Blazer Beetle",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-conde-petie-mountain-path-71891",
      "jegged-conde-petie-mountain-path",
      "gamefaqs-abilities-71891",
      "gamefaqs-monster-list-20490",
      "rpgclassics-bestiary-a-c",
      "ffsky-monster-encyclopedia-b"
    ],
    "encounterIds": [
      "encounter.conde-petie-mountain-path.lucid-plains-pool",
      "encounter.journey-to-iifa-tree.pualei-plains-pool",
      "encounter.madain-sari.banyano-shores-pool",
      "encounter.return-to-gaia.outer-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-a-c"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-a-c"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-a-c"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-a-c"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-a-c"
        ]
      }
    ]
  },
  {
    "id": "enemy.hilgigars",
    "name": "Hilgigars",
    "sourceIds": [
      "gamefaqs-conde-petie-mountain-path-71891",
      "jegged-conde-petie-mountain-path",
      "gamefaqs-boss-guide-31490",
      "kamigame-hilgigars",
      "gamerguides-conde-petie-mountain-path",
      "ffwiki-hilgigars",
      "ffsky-monster-encyclopedia-h"
    ],
    "encounterIds": [
      "encounter.conde-petie-mountain-path.hilgigars"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-conde-petie-mountain-path-71891",
          "jegged-conde-petie-mountain-path"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.mythril-fork",
        "sourceIds": [
          "gamefaqs-conde-petie-mountain-path-71891",
          "jegged-conde-petie-mountain-path"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-conde-petie-mountain-path-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.fairy-flute",
        "sourceIds": [
          "gamefaqs-conde-petie-mountain-path-71891",
          "jegged-conde-petie-mountain-path"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-conde-petie-mountain-path-71891",
          "ffwiki-hilgigars"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-conde-petie-mountain-path-71891",
          "ffwiki-hilgigars"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-conde-petie-mountain-path-71891",
          "ffwiki-hilgigars"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-conde-petie-mountain-path-71891",
          "ffwiki-hilgigars"
        ]
      }
    ]
  },
  {
    "id": "enemy.friendly-yeti",
    "name": "Friendly Yeti",
    "sourceIds": [
      "gamefaqs-monster-list-20490",
      "gamefaqs-conde-petie-mountain-path-71891",
      "jegged-conde-petie-mountain-path",
      "gamefaqs-friendly-creatures-71891",
      "jegged-friendly-monsters",
      "rpgclassics-friendly-monsters",
      "ffwiki-yeti",
      "drslice-friendly-yeti",
      "opatil-friendly-creature-stats"
    ],
    "encounterIds": [
      "encounter.conde-petie-mountain-path.friendly-yeti",
      "encounter.mist-continent-disc-3.eleanor-coast",
      "encounter.mist-continent-disc-3.daines-horse-basin",
      "encounter.mist-continent-disc-4.eleanor-coast",
      "encounter.mist-continent-disc-4.daines-horse-basin",
      "encounter.return-to-gaia.mist-continent-friendly-creatures"
    ],
    "steals": [],
    "drops": []
  },
  {
    "id": "enemy.friendly-nymph",
    "name": "Friendly Nymph",
    "sourceIds": [
      "gamefaqs-journey-to-iifa-tree-71891",
      "gamefaqs-friendly-creatures-71891",
      "jegged-friendly-monsters",
      "cour89-friendly-nymph",
      "ffwiki-nymph",
      "drslice-friendly-nymph",
      "opatil-friendly-creature-stats"
    ],
    "encounterIds": [
      "encounter.journey-to-iifa-tree.friendly-nymph",
      "encounter.mist-continent-disc-3.vube-desert",
      "encounter.mist-continent-disc-3.eesistern-coast",
      "encounter.mist-continent-disc-4.vube-desert",
      "encounter.mist-continent-disc-4.eesistern-coast",
      "encounter.return-to-gaia.mist-continent-friendly-creatures"
    ],
    "steals": [],
    "drops": []
  },
  {
    "id": "enemy.gimme-cat",
    "name": "Gimme Cat",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-on-the-high-seas-71891",
      "rpgclassics-bestiary-c-g",
      "gamefaqs-abilities-71891",
      "opatil-steal-list",
      "opatil-drop-list",
      "ffwiki-gimme-cat",
      "ffsky-monster-encyclopedia-g",
      "cour89-gimme-cat",
      "jegged-blue-narciss"
    ],
    "encounterIds": [
      "encounter.on-the-high-seas.gimme-cat-island-grass",
      "encounter.return-to-gaia.sacrobless-gimme-cat",
      "encounter.return-to-gaia.forgotten-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.echo-screen",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g",
          "opatil-steal-list"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "opatil-drop-list"
        ]
      }
    ]
  },
  {
    "id": "enemy.antlion-kiera-desert",
    "name": "Antlion [B]",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-picking-up-trail-71891",
      "gamefaqs-monster-list-20490",
      "rpgclassics-bestiary-a-c",
      "gamefaqs-abilities-71891",
      "cour89-monster-index",
      "ffsky-monster-encyclopedia-a"
    ],
    "encounterIds": [
      "encounter.picking-up-trail.kiera-desert-sand-pool",
      "encounter.picking-up-trail.antlion-wrong-sandpit"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.annoyntment",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-a-c"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-a-c"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-a-c"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.sapphire",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-a-c"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-a-c"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.drakan",
    "name": "Drakan",
    "sourceIds": [
      "gamefaqs-desert-palace-71891",
      "jegged-returning-desert-palace",
      "gamefaqs-enemy-list-71891",
      "gamefaqs-monster-list-20490",
      "gamefaqs-abilities-71891",
      "rpgclassics-bestiary-c-g",
      "ffwiki-drakan",
      "ffsky-monster-encyclopedia-d"
    ],
    "encounterIds": [
      "encounter.desert-palace.random-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.antidote",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.sapphire",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g"
        ]
      }
    ]
  },
  {
    "id": "enemy.grimlock",
    "name": "Grimlock",
    "sourceIds": [
      "gamefaqs-desert-palace-71891",
      "jegged-returning-desert-palace",
      "gamefaqs-enemy-list-71891",
      "gamefaqs-monster-list-20490",
      "gamefaqs-abilities-71891",
      "ffwiki-grimlock",
      "cour89-monster-index",
      "ffsky-monster-encyclopedia-g"
    ],
    "encounterIds": [
      "encounter.desert-palace.random-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ],
        "note": "Physical red-top form; the magical blue-top form lists Hi-Potion."
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ],
        "note": "Physical red-top form; the magical blue-top form lists Nothing."
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ],
        "note": "Physical red-top form; the magical blue-top form lists Nothing."
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ],
        "note": "Physical red-top form; the magical blue-top form lists Ether."
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ],
        "note": "Physical red-top form; the magical blue-top form lists Topaz."
      },
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ],
        "note": "Physical red-top form; the magical blue-top form lists Nothing."
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ],
        "note": "Physical red-top form; the magical blue-top form lists Nothing."
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ],
        "note": "The source lists Nothing for both forms."
      }
    ]
  },
  {
    "id": "enemy.ogre",
    "name": "Ogre",
    "sourceIds": [
      "gamefaqs-desert-palace-71891",
      "jegged-returning-desert-palace",
      "gamefaqs-enemy-list-71891",
      "gamefaqs-monster-list-20490",
      "gamefaqs-abilities-71891",
      "jegged-bestiary-ogre",
      "ffwiki-ogre-ix",
      "ffsky-monster-encyclopedia-o"
    ],
    "encounterIds": [
      "encounter.desert-palace.random-pool",
      "encounter.return-to-gaia.outer-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.annoyntment",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "jegged-bestiary-ogre"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "jegged-bestiary-ogre"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "jegged-bestiary-ogre"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "jegged-bestiary-ogre"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "jegged-bestiary-ogre"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.torama",
    "name": "Torama",
    "sourceIds": [
      "gamefaqs-desert-palace-71891",
      "jegged-returning-desert-palace",
      "gamefaqs-enemy-list-71891",
      "gamefaqs-monster-list-20490",
      "gamefaqs-abilities-71891",
      "rpgclassics-bestiary-t-z",
      "ffwiki-torama-ix",
      "ffsky-monster-encyclopedia-t"
    ],
    "encounterIds": [
      "encounter.desert-palace.random-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.antidote",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.amethyst",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.valia-pira",
    "name": "Valia Pira",
    "sourceIds": [
      "gamefaqs-desert-palace-71891",
      "jegged-returning-desert-palace",
      "flactem-desert-palace",
      "elitegrindlab-desert-palace",
      "gamefaqs-monster-list-20490",
      "gamefaqs-boss-guide-31490",
      "ffsky-monster-encyclopedia-v"
    ],
    "encounterIds": [
      "encounter.desert-palace.valia-pira"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-desert-palace-71891",
          "gamefaqs-monster-list-20490"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-desert-palace-71891",
          "gamefaqs-monster-list-20490"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-desert-palace-71891",
          "gamefaqs-monster-list-20490"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-desert-palace-71891",
          "gamefaqs-monster-list-20490"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-desert-palace-71891",
          "gamefaqs-monster-list-20490"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-desert-palace-71891",
          "gamefaqs-monster-list-20490"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-desert-palace-71891",
          "gamefaqs-monster-list-20490"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-desert-palace-71891",
          "gamefaqs-monster-list-20490"
        ]
      }
    ]
  },
  {
    "id": "enemy.agares",
    "name": "Agares",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-ipsens-castle-71891",
      "jegged-ipsens-castle",
      "flactem-ipsens-castle",
      "elitegrindlab-ipsens-castle",
      "gamefaqs-abilities-71891",
      "rpgclassics-bestiary-a-c",
      "ffwiki-agares",
      "jegged-bestiary-agares",
      "ffsky-monster-encyclopedia-a"
    ],
    "encounterIds": [
      "encounter.ipsens-castle.initial-area-pool",
      "encounter.ipsens-castle.stairwell-lift-pool",
      "encounter.ipsens-castle.mural-room-pool",
      "encounter.ipsens-castle.treasure-hunting-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-a-c"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.soft",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-a-c"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-a-c"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.amethyst",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-a-c"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-a-c"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-a-c"
        ]
      }
    ]
  },
  {
    "id": "enemy.cerberus",
    "name": "Cerberus",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-ipsens-castle-71891",
      "jegged-ipsens-castle",
      "flactem-ipsens-castle",
      "elitegrindlab-ipsens-castle",
      "gamefaqs-abilities-71891",
      "rpgclassics-bestiary-c-g",
      "ffwiki-cerberus-ix",
      "ffsky-monster-encyclopedia-c"
    ],
    "encounterIds": [
      "encounter.ipsens-castle.initial-area-pool",
      "encounter.ipsens-castle.stairwell-lift-pool",
      "encounter.ipsens-castle.treasure-hunting-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.opal",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.opal",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g"
        ]
      }
    ]
  },
  {
    "id": "enemy.gargoyle",
    "name": "Gargoyle",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-ipsens-castle-71891",
      "jegged-ipsens-castle",
      "flactem-ipsens-castle",
      "elitegrindlab-ipsens-castle",
      "gamefaqs-abilities-71891",
      "rpgclassics-bestiary-c-g",
      "ffwiki-gargoyle-ix",
      "ffsky-monster-encyclopedia-g",
      "ffonline-enemies-g-j"
    ],
    "encounterIds": [
      "encounter.ipsens-castle.initial-area-pool",
      "encounter.ipsens-castle.stairwell-lift-pool",
      "encounter.ipsens-castle.mural-room-pool",
      "encounter.ipsens-castle.treasure-hunting-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.sapphire",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.tonberry",
    "name": "Tonberry",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-ipsens-castle-71891",
      "jegged-ipsens-castle",
      "flactem-ipsens-castle",
      "elitegrindlab-ipsens-castle",
      "gamefaqs-abilities-71891",
      "rpgclassics-bestiary-t-z",
      "cour89-monster-index",
      "ffsky-monster-encyclopedia-t"
    ],
    "encounterIds": [
      "encounter.ipsens-castle.stairwell-lift-pool",
      "encounter.ipsens-castle.mural-room-pool",
      "encounter.ipsens-castle.treasure-hunting-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.peridot",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z"
        ]
      }
    ]
  },
  {
    "id": "enemy.veteran",
    "name": "Veteran",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-ipsens-castle-71891",
      "jegged-ipsens-castle",
      "flactem-ipsens-castle",
      "elitegrindlab-ipsens-castle",
      "gamefaqs-abilities-71891",
      "rpgclassics-bestiary-t-z",
      "gamefaqs-memoria-71891",
      "ffsky-monster-encyclopedia-v",
      "jegged-bestiary-veteran",
      "cavesofnarshe-enemies"
    ],
    "encounterIds": [
      "encounter.ipsens-castle.initial-area-pool",
      "encounter.ipsens-castle.stairwell-lift-pool",
      "encounter.ipsens-castle.mural-room-pool",
      "encounter.ipsens-castle.treasure-hunting-pool",
      "encounter.memoria.main-and-late-enemy-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.topaz",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.taharka",
    "name": "Taharka",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-ipsens-castle-71891",
      "jegged-ipsens-castle",
      "flactem-ipsens-castle",
      "elitegrindlab-ipsens-castle",
      "gamefaqs-abilities-71891",
      "rpgclassics-bestiary-t-z",
      "ffwiki-taharka",
      "ffsky-monster-encyclopedia-t"
    ],
    "encounterIds": [
      "encounter.ipsens-castle.taharka"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-ipsens-castle-71891",
          "rpgclassics-bestiary-t-z"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.mythril-claws",
        "sourceIds": [
          "gamefaqs-ipsens-castle-71891",
          "rpgclassics-bestiary-t-z"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.orichalcon",
        "sourceIds": [
          "gamefaqs-ipsens-castle-71891",
          "rpgclassics-bestiary-t-z"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-ipsens-castle-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-ipsens-castle-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-ipsens-castle-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-ipsens-castle-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-ipsens-castle-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.earth-guardian",
    "name": "Earth Guardian",
    "sourceIds": [
      "gamefaqs-breaking-the-seal-71891",
      "jegged-four-shrines-terra",
      "cavesofnarshe-earth-guardian",
      "ffsky-monster-encyclopedia-e",
      "ffwiki-earth-guardian"
    ],
    "encounterIds": [
      "encounter.breaking-the-seal.earth-guardian"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.avenger",
        "sourceIds": [
          "gamefaqs-breaking-the-seal-71891",
          "jegged-four-shrines-terra",
          "cavesofnarshe-earth-guardian"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.rubber-suit",
        "sourceIds": [
          "gamefaqs-breaking-the-seal-71891",
          "jegged-four-shrines-terra",
          "cavesofnarshe-earth-guardian"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-breaking-the-seal-71891",
          "jegged-four-shrines-terra",
          "cavesofnarshe-earth-guardian"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-breaking-the-seal-71891",
          "jegged-four-shrines-terra",
          "cavesofnarshe-earth-guardian"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-breaking-the-seal-71891",
          "jegged-four-shrines-terra",
          "cavesofnarshe-earth-guardian"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-breaking-the-seal-71891",
          "jegged-four-shrines-terra",
          "cavesofnarshe-earth-guardian"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-breaking-the-seal-71891",
          "jegged-four-shrines-terra",
          "cavesofnarshe-earth-guardian"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-breaking-the-seal-71891",
          "jegged-four-shrines-terra",
          "cavesofnarshe-earth-guardian"
        ]
      }
    ]
  },
  {
    "id": "enemy.seeker-bat",
    "name": "Seeker Bat",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-pinnacle-rocks-71891",
      "jegged-pinnacle-rocks",
      "cavesofnarshe-pinnacle-rocks",
      "cavesofnarshe-enemies",
      "gamefaqs-item-locations-54996",
      "elitegrindlab-pinnacle-rocks",
      "gamefaqs-abilities-71891",
      "rpgclassics-bestiary-n-s",
      "opatil-steal-list",
      "opatil-drop-list",
      "ffsky-monster-encyclopedia-s"
    ],
    "encounterIds": [
      "encounter.pinnacle-rocks.random-pool",
      "encounter.fossil-roo.random-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.eye-drops",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-item-locations-54996",
          "rpgclassics-bestiary-n-s",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-item-locations-54996",
          "rpgclassics-bestiary-n-s",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.echo-screen",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-item-locations-54996",
          "rpgclassics-bestiary-n-s",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-item-locations-54996",
          "rpgclassics-bestiary-n-s",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-item-locations-54996",
          "rpgclassics-bestiary-n-s",
          "opatil-drop-list"
        ]
      }
    ]
  },
  {
    "id": "enemy.lani",
    "name": "Lani",
    "sourceIds": [
      "gamefaqs-journey-to-outer-continent-71891",
      "jegged-fossil-roo",
      "gamerguides-fossil-roo",
      "rpgclassics-fossil-roo",
      "elitegrindlab-fossil-roo",
      "gamefaqs-boss-guide-31490",
      "ffwiki-lani-boss",
      "ffsky-monster-encyclopedia-l"
    ],
    "encounterIds": [
      "encounter.fossil-roo.lani"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-journey-to-outer-continent-71891",
          "jegged-fossil-roo",
          "gamerguides-fossil-roo",
          "rpgclassics-fossil-roo",
          "elitegrindlab-fossil-roo",
          "gamefaqs-boss-guide-31490"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.gladius",
        "sourceIds": [
          "gamefaqs-journey-to-outer-continent-71891",
          "jegged-fossil-roo",
          "gamerguides-fossil-roo",
          "rpgclassics-fossil-roo",
          "elitegrindlab-fossil-roo",
          "gamefaqs-boss-guide-31490"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.coral-sword",
        "sourceIds": [
          "gamefaqs-journey-to-outer-continent-71891",
          "jegged-fossil-roo",
          "gamerguides-fossil-roo",
          "rpgclassics-fossil-roo",
          "elitegrindlab-fossil-roo",
          "gamefaqs-boss-guide-31490"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-journey-to-outer-continent-71891",
          "jegged-fossil-roo",
          "gamerguides-fossil-roo",
          "rpgclassics-fossil-roo",
          "elitegrindlab-fossil-roo",
          "gamefaqs-boss-guide-31490"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-journey-to-outer-continent-71891",
          "jegged-fossil-roo",
          "gamerguides-fossil-roo",
          "rpgclassics-fossil-roo",
          "elitegrindlab-fossil-roo",
          "gamefaqs-boss-guide-31490"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-journey-to-outer-continent-71891",
          "jegged-fossil-roo",
          "gamerguides-fossil-roo",
          "rpgclassics-fossil-roo",
          "elitegrindlab-fossil-roo",
          "gamefaqs-boss-guide-31490"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-journey-to-outer-continent-71891",
          "jegged-fossil-roo",
          "gamerguides-fossil-roo",
          "rpgclassics-fossil-roo",
          "elitegrindlab-fossil-roo",
          "gamefaqs-boss-guide-31490"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-journey-to-outer-continent-71891",
          "jegged-fossil-roo",
          "gamerguides-fossil-roo",
          "rpgclassics-fossil-roo",
          "elitegrindlab-fossil-roo",
          "gamefaqs-boss-guide-31490"
        ]
      }
    ]
  },
  {
    "id": "enemy.abomination",
    "name": "Abomination",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-journey-to-outer-continent-71891",
      "jegged-fossil-roo",
      "gamerguides-fossil-roo",
      "rpgclassics-fossil-roo",
      "elitegrindlab-fossil-roo",
      "gamefaqs-abilities-71891",
      "ffwiki-abomination",
      "ffsky-monster-encyclopedia-a"
    ],
    "encounterIds": [
      "encounter.fossil-roo.random-pool",
      "encounter.mist-continent-disc-4.zamo-basin"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-abomination"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-abomination"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-abomination"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-abomination"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-abomination"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.annoyntment",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-abomination"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-abomination"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-abomination"
        ]
      }
    ]
  },
  {
    "id": "enemy.feather-circle",
    "name": "Feather Circle (ordinary)",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-journey-to-outer-continent-71891",
      "jegged-fossil-roo",
      "gamerguides-fossil-roo",
      "rpgclassics-fossil-roo",
      "elitegrindlab-fossil-roo",
      "gamefaqs-abilities-71891",
      "cavesofnarshe-enemies",
      "rpgclassics-lost-continent",
      "rpgclassics-bestiary-c-g",
      "ffwiki-feather-circle",
      "ffsky-monster-encyclopedia-f",
      "jegged-bestiary-feather-circle"
    ],
    "encounterIds": [
      "encounter.fossil-roo.random-pool",
      "encounter.lost-continent.feather-circle-teacher",
      "encounter.return-to-gaia.lost-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.annoyntment",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.friendly-feather-circle",
    "name": "Friendly Feather Circle",
    "sourceIds": [
      "gamefaqs-friendly-creatures-71891",
      "jegged-friendly-monsters",
      "cavesofnarshe-friendly-creatures",
      "gamefaqs-lost-continent-71891",
      "gamerguides-mount-gulug",
      "ffwiki-feather-circle",
      "drslice-friendly-feather-circle",
      "cour89-friendly-feather-circle",
      "jinsoku-friendly-feather-circle",
      "opatil-friendly-creature-stats"
    ],
    "encounterIds": [
      "encounter.lost-continent.friendly-feather-circle"
    ],
    "steals": [],
    "drops": []
  },
  {
    "id": "enemy.dracozombie",
    "name": "Dracozombie",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-iifa-tree-71891",
      "jegged-iifa-tree",
      "elitegrindlab-iifa-tree",
      "cavesofnarshe-enemies",
      "gamefaqs-abilities-71891",
      "ffwiki-dracozombie",
      "ffsky-monster-encyclopedia-d",
      "ffonline-enemies-c-f"
    ],
    "encounterIds": [
      "encounter.iifa-tree.tree-roots-pool",
      "encounter.iifa-tree.inner-roots-pool",
      "encounter.iifa-tree.fixed-dracozombie",
      "encounter.mist-continent-disc-4.gunitas-basin",
      "encounter.mist-continent-disc-4.melda-plains",
      "encounter.mist-continent-disc-4.nolrich-heights",
      "encounter.mist-continent-disc-4.byan-heights",
      "encounter.mist-continent-disc-4.lindblum-plateau",
      "encounter.mist-continent-disc-4.eunorus-plains",
      "encounter.mist-continent-disc-4.lachenta-wetlands",
      "encounter.mist-continent-disc-4.king-ed-plains",
      "encounter.mist-continent-disc-4.deadly-cape",
      "encounter.mist-continent-disc-4.edgecry-coast",
      "encounter.mist-continent-disc-4.togull-beach",
      "encounter.mist-continent-disc-4.eleanor-coast",
      "encounter.mist-continent-disc-4.daines-horse-basin",
      "encounter.mist-continent-disc-4.bentini-heights",
      "encounter.mist-continent-disc-4.bohden-heights",
      "encounter.mist-continent-disc-4.zamo-basin",
      "encounter.return-to-gaia.mist-continent-world-map",
      "encounter.return-to-gaia.outer-continent-world-map",
      "encounter.return-to-gaia.lost-continent-world-map",
      "encounter.return-to-gaia.forgotten-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.magic-tag",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-dracozombie"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-dracozombie"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-dracozombie"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-dracozombie"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-dracozombie"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-dracozombie"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-dracozombie"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-dracozombie"
        ]
      }
    ]
  },
  {
    "id": "enemy.stroper",
    "name": "Stroper",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-iifa-tree-71891",
      "jegged-iifa-tree",
      "elitegrindlab-iifa-tree",
      "gamefaqs-abilities-71891",
      "ffwiki-stroper-ix",
      "ffsky-monster-encyclopedia-s"
    ],
    "encounterIds": [
      "encounter.iifa-tree.tree-roots-pool",
      "encounter.iifa-tree.inner-roots-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.soft",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-stroper-ix"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.peridot",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-stroper-ix"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-stroper-ix"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.peridot",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ],
        "note": "GameFAQs lists Peridot; Final Fantasy Wiki lists Phoenix Pinion in this Rare slot. Both source identities remain visible."
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-stroper-ix"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.peridot",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-stroper-ix"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-stroper-ix"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.peridot",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ],
        "note": "GameFAQs lists Peridot; Final Fantasy Wiki lists Ether in this Rare slot. Both source identities remain visible."
      }
    ]
  },
  {
    "id": "enemy.zombie",
    "name": "Zombie",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-iifa-tree-71891",
      "jegged-iifa-tree",
      "elitegrindlab-iifa-tree",
      "cavesofnarshe-enemies",
      "gamefaqs-abilities-71891",
      "rpgclassics-bestiary-t-z",
      "opatil-steal-list",
      "opatil-drop-list",
      "ffwiki-zombie-ix",
      "ffsky-monster-encyclopedia-z"
    ],
    "encounterIds": [
      "encounter.iifa-tree.tree-roots-pool",
      "encounter.iifa-tree.inner-roots-pool",
      "encounter.iifa-tree.fixed-zombie-trio",
      "encounter.mist-continent-disc-4.gunitas-basin",
      "encounter.mist-continent-disc-4.edgecry-coast",
      "encounter.mist-continent-disc-4.togull-beach",
      "encounter.mist-continent-disc-4.eleanor-coast",
      "encounter.mist-continent-disc-4.zamo-basin"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.magic-tag",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z",
          "opatil-steal-list"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.magic-tag",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.soft",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "opatil-drop-list"
        ]
      }
    ]
  },
  {
    "id": "enemy.soulcage",
    "name": "Soulcage",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-iifa-tree-71891",
      "jegged-iifa-tree",
      "elitegrindlab-iifa-tree",
      "gamefaqs-boss-guide-31490",
      "kamigame-soulcage",
      "ffwiki-soulcage",
      "opatil-drop-list"
    ],
    "encounterIds": [
      "encounter.iifa-tree.soulcage"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.oak-staff",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-iifa-tree-71891",
          "jegged-iifa-tree",
          "elitegrindlab-iifa-tree"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.magician-cloak",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-iifa-tree-71891",
          "jegged-iifa-tree",
          "elitegrindlab-iifa-tree"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.brigandine",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-iifa-tree-71891",
          "jegged-iifa-tree",
          "elitegrindlab-iifa-tree"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-iifa-tree-71891",
          "jegged-iifa-tree",
          "elitegrindlab-iifa-tree"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-iifa-tree-71891",
          "jegged-iifa-tree",
          "elitegrindlab-iifa-tree",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-iifa-tree-71891",
          "jegged-iifa-tree",
          "elitegrindlab-iifa-tree",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-iifa-tree-71891",
          "jegged-iifa-tree",
          "elitegrindlab-iifa-tree"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-iifa-tree-71891",
          "jegged-iifa-tree",
          "elitegrindlab-iifa-tree"
        ]
      }
    ]
  },
  {
    "id": "enemy.scarlet-hair",
    "name": "Scarlet Hair",
    "sourceIds": [
      "gamefaqs-return-to-madain-sari-71891",
      "jegged-return-to-madain-sari",
      "gamerguides-revisiting-madain-sari",
      "rpgclassics-bounty-hunters",
      "rpgclassics-bestiary-n-s",
      "elitegrindlab-madain-sari-eidolon-wall",
      "ffsky-monster-encyclopedia-s",
      "ffwiki-scarlet-hair"
    ],
    "encounterIds": [
      "encounter.return-madain-sari.scarlet-hair"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-return-to-madain-sari-71891",
          "jegged-return-to-madain-sari",
          "gamerguides-revisiting-madain-sari",
          "rpgclassics-bounty-hunters",
          "rpgclassics-bestiary-n-s",
          "elitegrindlab-madain-sari-eidolon-wall"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.poison-knuckles",
        "sourceIds": [
          "gamefaqs-return-to-madain-sari-71891",
          "jegged-return-to-madain-sari",
          "gamerguides-revisiting-madain-sari",
          "rpgclassics-bounty-hunters",
          "rpgclassics-bestiary-n-s",
          "elitegrindlab-madain-sari-eidolon-wall"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-return-to-madain-sari-71891",
          "jegged-return-to-madain-sari",
          "gamerguides-revisiting-madain-sari",
          "rpgclassics-bounty-hunters",
          "rpgclassics-bestiary-n-s",
          "elitegrindlab-madain-sari-eidolon-wall"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-return-to-madain-sari-71891",
          "jegged-return-to-madain-sari",
          "gamerguides-revisiting-madain-sari",
          "rpgclassics-bounty-hunters",
          "rpgclassics-bestiary-n-s",
          "elitegrindlab-madain-sari-eidolon-wall"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-return-to-madain-sari-71891",
          "jegged-return-to-madain-sari",
          "gamerguides-revisiting-madain-sari",
          "rpgclassics-bounty-hunters",
          "rpgclassics-bestiary-n-s",
          "elitegrindlab-madain-sari-eidolon-wall"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-return-to-madain-sari-71891",
          "jegged-return-to-madain-sari",
          "gamerguides-revisiting-madain-sari",
          "rpgclassics-bounty-hunters",
          "rpgclassics-bestiary-n-s",
          "elitegrindlab-madain-sari-eidolon-wall"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-return-to-madain-sari-71891",
          "jegged-return-to-madain-sari",
          "gamerguides-revisiting-madain-sari",
          "rpgclassics-bounty-hunters",
          "rpgclassics-bestiary-n-s",
          "elitegrindlab-madain-sari-eidolon-wall"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-return-to-madain-sari-71891",
          "jegged-return-to-madain-sari",
          "gamerguides-revisiting-madain-sari",
          "rpgclassics-bounty-hunters",
          "rpgclassics-bestiary-n-s",
          "elitegrindlab-madain-sari-eidolon-wall"
        ]
      }
    ]
  },
  {
    "id": "enemy.mistodon-a",
    "name": "Mistodon [A] (Disc II)",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-battle-iifa-tree-71891",
      "gamefaqs-wrapping-up-disc-2-79143",
      "jegged-iifa-tree-revisited",
      "gamerguides-iifa-tree-2",
      "elitegrindlab-iifa-tree-revisited",
      "gamefaqs-abilities-71891",
      "gamefaqs-monster-list-20490",
      "cour89-mistodon-disc-2-3",
      "ffsky-monster-encyclopedia-m"
    ],
    "encounterIds": [
      "encounter.iifa-tree-return.mistodon-upper-pair",
      "encounter.iifa-tree-return.mistodon-after-dagger",
      "encounter.iifa-tree-return.mistodon-kouryaku-midpoint",
      "encounter.iifa-tree-return.mistodon-kouryaku-before-summoning-mound",
      "encounter.iifa-tree-return.mistodon-reported-downhill-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-monster-list-20490",
          "cour89-mistodon-disc-2-3"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-monster-list-20490",
          "cour89-mistodon-disc-2-3"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.peridot",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-monster-list-20490",
          "cour89-mistodon-disc-2-3"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-monster-list-20490",
          "cour89-mistodon-disc-2-3"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.peridot",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "gamefaqs-monster-list-20490",
          "cour89-mistodon-disc-2-3"
        ]
      }
    ]
  },
  {
    "id": "enemy.red-dragon",
    "name": "Red Dragon",
    "sourceIds": [
      "gamefaqs-lost-continent-71891",
      "jegged-mount-gulug",
      "gamerguides-mount-gulug",
      "elitegrindlab-mount-gulug",
      "gamefaqs-enemy-list-71891",
      "rpgclassics-bestiary-n-s",
      "gamefaqs-abilities-71891",
      "gamefaqs-memoria-71891",
      "ffwiki-red-dragon-ix",
      "ffsky-monster-encyclopedia-r"
    ],
    "encounterIds": [
      "encounter.mount-gulug.red-dragon-return-pair",
      "encounter.mount-gulug.red-dragon-mineshaft",
      "encounter.mount-gulug.red-dragon-lower-pair"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-lost-continent-71891",
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-n-s"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-lost-continent-71891",
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-n-s"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-lost-continent-71891",
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-n-s"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-lost-continent-71891",
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-n-s"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-lost-continent-71891",
          "rpgclassics-bestiary-n-s"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.sapphire",
        "sourceIds": [
          "gamefaqs-lost-continent-71891",
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-n-s"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.sapphire",
        "sourceIds": [
          "gamefaqs-lost-continent-71891",
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-n-s"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.sapphire",
        "sourceIds": [
          "gamefaqs-lost-continent-71891",
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-n-s"
        ]
      }
    ]
  },
  {
    "id": "enemy.meltigemini",
    "name": "Meltigemini",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-lost-continent-71891",
      "jegged-mount-gulug",
      "gamerguides-mount-gulug",
      "elitegrindlab-mount-gulug",
      "gamefaqs-boss-guide-31490",
      "gamefaqs-walkthrough-gbness-26505",
      "kamigame-meltigemini",
      "ffwiki-meltigemini",
      "ffsky-monster-encyclopedia-m"
    ],
    "encounterIds": [
      "encounter.mount-gulug.meltigemini"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.vaccine",
        "sourceIds": [
          "gamefaqs-lost-continent-71891",
          "jegged-mount-gulug"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.golden-hairpin",
        "sourceIds": [
          "gamefaqs-lost-continent-71891",
          "jegged-mount-gulug"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.demons-vest",
        "sourceIds": [
          "gamefaqs-lost-continent-71891",
          "jegged-mount-gulug",
          "gamerguides-mount-gulug"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-lost-continent-71891"
        ],
        "note": "The listed rare steal result is nothing."
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.vaccine",
        "sourceIds": [
          "gamefaqs-lost-continent-71891",
          "gamefaqs-enemy-list-71891"
        ],
        "note": "One Vaccine is guaranteed."
      },
      {
        "slot": "common",
        "itemId": "game-item.vaccine",
        "sourceIds": [
          "gamefaqs-lost-continent-71891",
          "gamefaqs-enemy-list-71891"
        ],
        "note": "Chance-based additional copy."
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.vaccine",
        "sourceIds": [
          "gamefaqs-lost-continent-71891",
          "gamefaqs-enemy-list-71891"
        ],
        "note": "Chance-based additional copy."
      },
      {
        "slot": "rare",
        "itemId": "game-item.vaccine",
        "sourceIds": [
          "gamefaqs-lost-continent-71891",
          "gamefaqs-enemy-list-71891"
        ],
        "note": "Chance-based additional copy."
      }
    ]
  },
  {
    "id": "enemy.grenade",
    "name": "Grenade",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-lost-continent-71891",
      "jegged-mount-gulug",
      "gamefaqs-abilities-71891",
      "ffwiki-grenade-ix",
      "ffsky-monster-encyclopedia-g"
    ],
    "encounterIds": [
      "encounter.mount-gulug.common-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-grenade-ix"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-grenade-ix"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-grenade-ix"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-grenade-ix"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-grenade-ix"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.peridot",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-grenade-ix"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-grenade-ix"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-grenade-ix"
        ]
      }
    ]
  },
  {
    "id": "enemy.vepal-red",
    "name": "Vepal (Red)",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-lost-continent-71891",
      "jegged-mount-gulug",
      "gamefaqs-abilities-71891",
      "ffwiki-vepal",
      "ffsky-monster-encyclopedia-v"
    ],
    "encounterIds": [
      "encounter.mount-gulug.common-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-vepal"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-vepal"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-vepal"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-vepal"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-vepal"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.topaz",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-vepal"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-vepal"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-vepal"
        ]
      }
    ]
  },
  {
    "id": "enemy.worm-hydra",
    "name": "Worm Hydra",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-lost-continent-71891",
      "jegged-mount-gulug",
      "gamefaqs-abilities-71891",
      "ffwiki-worm-hydra",
      "ffsky-monster-encyclopedia-w"
    ],
    "encounterIds": [
      "encounter.mount-gulug.building-pool",
      "encounter.mist-continent-disc-4.gunitas-basin",
      "encounter.mist-continent-disc-4.nolrich-heights",
      "encounter.mist-continent-disc-4.byan-heights",
      "encounter.mist-continent-disc-4.lindblum-plateau",
      "encounter.mist-continent-disc-4.eunorus-plains",
      "encounter.mist-continent-disc-4.king-ed-plains",
      "encounter.mist-continent-disc-4.deadly-cape",
      "encounter.mist-continent-disc-4.edgecry-coast",
      "encounter.mist-continent-disc-4.togull-beach",
      "encounter.mist-continent-disc-4.eleanor-coast",
      "encounter.mist-continent-disc-4.zamo-basin",
      "encounter.return-to-gaia.mist-continent-world-map",
      "encounter.return-to-gaia.forgotten-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-worm-hydra"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.antidote",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-worm-hydra"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-worm-hydra"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-worm-hydra"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-worm-hydra"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-worm-hydra"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-worm-hydra"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-worm-hydra"
        ]
      }
    ]
  },
  {
    "id": "enemy.wraith-blue",
    "name": "Wraith (Blue)",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-lost-continent-71891",
      "jegged-mount-gulug",
      "gamefaqs-abilities-71891",
      "ffwiki-wraith-ix",
      "ffsky-monster-encyclopedia-w"
    ],
    "encounterIds": [
      "encounter.mount-gulug.outside-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-wraith-ix"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-wraith-ix"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-wraith-ix"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-wraith-ix"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.opal",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-wraith-ix"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-wraith-ix"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.echo-screen",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-wraith-ix"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-wraith-ix"
        ]
      }
    ]
  },
  {
    "id": "enemy.wraith-red",
    "name": "Wraith (Red)",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-lost-continent-71891",
      "jegged-mount-gulug",
      "gamefaqs-abilities-71891",
      "ffwiki-wraith-ix",
      "ffsky-monster-encyclopedia-w"
    ],
    "encounterIds": [
      "encounter.mount-gulug.outside-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.topaz",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-wraith-ix"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-wraith-ix"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-wraith-ix"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-wraith-ix"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-wraith-ix"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.topaz",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-wraith-ix"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-wraith-ix"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-wraith-ix"
        ]
      }
    ]
  },
  {
    "id": "enemy.garuda",
    "name": "Garuda",
    "sourceIds": [
      "gamefaqs-monster-list-20490",
      "rpgclassics-bestiary-c-g",
      "gamefaqs-abilities-71891"
    ],
    "encounterIds": [
      "encounter.mist-continent-disc-1-2.popos-heights",
      "encounter.mist-continent-disc-3.popos-heights",
      "encounter.mist-continent-disc-4.popos-heights",
      "encounter.return-to-gaia.mist-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-monster-list-20490",
          "rpgclassics-bestiary-c-g"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-monster-list-20490",
          "rpgclassics-bestiary-c-g"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-monster-list-20490",
          "rpgclassics-bestiary-c-g"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-monster-list-20490",
          "rpgclassics-bestiary-c-g"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-monster-list-20490",
          "rpgclassics-bestiary-c-g"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-monster-list-20490",
          "rpgclassics-bestiary-c-g"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-monster-list-20490",
          "rpgclassics-bestiary-c-g"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-monster-list-20490",
          "rpgclassics-bestiary-c-g"
        ]
      }
    ]
  },
  {
    "id": "enemy.friendly-mu",
    "name": "Friendly Mu",
    "sourceIds": [
      "gamefaqs-monster-list-20490",
      "gamefaqs-friendly-creatures-71891",
      "gamefaqs-walkthrough-71891",
      "flactem-friendly-monsters",
      "jegged-friendly-monsters",
      "rpgclassics-friendly-monsters",
      "cour89-friendly-mu",
      "jinsoku-friendly-mu",
      "opatil-friendly-creature-stats",
      "drslice-friendly-mu",
      "ffwiki-mu"
    ],
    "encounterIds": [
      "encounter.nolrich-heights.friendly-mu",
      "encounter.mist-continent-disc-1-2.nolrich-heights",
      "encounter.mist-continent-disc-3.gunitas-basin",
      "encounter.mist-continent-disc-3.melda-plains",
      "encounter.mist-continent-disc-3.nolrich-heights",
      "encounter.mist-continent-disc-3.byan-heights",
      "encounter.mist-continent-disc-4.gunitas-basin",
      "encounter.mist-continent-disc-4.melda-plains",
      "encounter.mist-continent-disc-4.nolrich-heights",
      "encounter.mist-continent-disc-4.byan-heights",
      "encounter.return-to-gaia.mist-continent-friendly-creatures"
    ],
    "steals": [],
    "drops": []
  },
  {
    "id": "enemy.friendly-ghost",
    "name": "Friendly Ghost",
    "sourceIds": [
      "gamefaqs-monster-list-20490",
      "gamefaqs-friendly-creatures-71891",
      "gamefaqs-journey-to-treno-71891",
      "gamerguides-summit-station",
      "flactem-friendly-monsters",
      "jegged-friendly-monsters",
      "rpgclassics-friendly-monsters",
      "opatil-friendly-creature-stats",
      "ffwiki-ghost",
      "drslice-friendly-ghost"
    ],
    "encounterIds": [
      "encounter.bentini-heights.friendly-ghost",
      "encounter.mist-continent-disc-1-2.bentini-heights",
      "encounter.mist-continent-disc-3.bentini-heights",
      "encounter.mist-continent-disc-3.bohden-heights",
      "encounter.mist-continent-disc-4.bentini-heights",
      "encounter.mist-continent-disc-4.bohden-heights",
      "encounter.return-to-gaia.mist-continent-friendly-creatures"
    ],
    "steals": [],
    "drops": []
  },
  {
    "id": "enemy.friendly-garuda",
    "name": "Friendly Garuda",
    "sourceIds": [
      "gamefaqs-monster-list-20490",
      "gamefaqs-friendly-creatures-71891",
      "gamefaqs-aerial-exploration-71891",
      "rpgclassics-bestiary-c-g",
      "flactem-friendly-monsters",
      "jegged-friendly-monsters",
      "rpgclassics-friendly-monsters",
      "ffwiki-garuda-ix",
      "opatil-friendly-creature-stats",
      "drslice-friendly-garuda"
    ],
    "encounterIds": [
      "encounter.mist-continent-disc-1-2.popos-heights",
      "encounter.mist-continent-disc-3.popos-heights",
      "encounter.mist-continent-disc-4.popos-heights",
      "encounter.return-to-gaia.mist-continent-friendly-creatures"
    ],
    "steals": [],
    "drops": []
  },
  {
    "id": "enemy.bandersnatch",
    "name": "Bandersnatch",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-bestiary-a-c",
      "opatil-steal-list",
      "opatil-drop-list",
      "cour89-monster-index",
      "ffsky-monster-encyclopedia-b",
      "ffonline-enemies-a-b"
    ],
    "encounterIds": [
      "encounter.mist-continent-disc-3.edgecry-coast",
      "encounter.mist-continent-disc-3.togull-beach",
      "encounter.mist-continent-disc-3.zamo-basin",
      "encounter.mist-continent-disc-3.alexandria-plateau",
      "encounter.mist-continent-disc-4.togull-beach",
      "encounter.mist-continent-disc-4.alexandria-plateau",
      "encounter.return-to-gaia.mist-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-a-c",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-a-c",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-a-c",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-a-c",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.gigan-octopus",
    "name": "Gigan Octopus",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-bestiary-c-g",
      "ffwiki-gigan-octopus",
      "ffsky-monster-encyclopedia-g",
      "ffonline-enemies-g-j"
    ],
    "encounterIds": [
      "encounter.outer-continent.disc-2-3-beach-pool",
      "encounter.lost-continent.disc-3.beach-pool",
      "encounter.return-to-gaia.lost-continent-beach-pool",
      "encounter.mist-continent-disc-3.togull-beach",
      "encounter.mist-continent-disc-4.tuhandra-shores",
      "encounter.mist-continent-disc-4.nomarania-beach",
      "encounter.mist-continent-disc-4.metalark-shores",
      "encounter.mist-continent-disc-4.makiki-beach",
      "encounter.mist-continent-disc-4.derek-beach",
      "encounter.mist-continent-disc-4.lanshake-island",
      "encounter.mist-continent-disc-4.togull-beach",
      "encounter.mist-continent-disc-4.eesistern-coast",
      "encounter.return-to-gaia.mist-continent-world-map",
      "encounter.return-to-gaia.outer-continent-world-map",
      "encounter.return-to-gaia.lost-continent-world-map",
      "encounter.return-to-gaia.forgotten-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.eye-drops",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g",
          "ffwiki-gigan-octopus"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g",
          "ffwiki-gigan-octopus"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g",
          "ffwiki-gigan-octopus"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g",
          "ffwiki-gigan-octopus"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-gigan-octopus"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.grand-dragon",
    "name": "Grand Dragon",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-bestiary-c-g",
      "cour89-monster-index",
      "ffsky-monster-encyclopedia-g",
      "ffwiki-grand-dragon",
      "jegged-bestiary-grand-dragon",
      "cour89-grand-dragon"
    ],
    "encounterIds": [
      "encounter.mist-continent-disc-1-2.popos-heights",
      "encounter.mist-continent-disc-3.popos-heights",
      "encounter.mist-continent-disc-4.popos-heights",
      "encounter.return-to-gaia.mist-continent-world-map",
      "encounter.return-to-gaia.outer-continent-world-map",
      "encounter.return-to-gaia.forgotten-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.rising-sun",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-c-g"
        ]
      }
    ]
  },
  {
    "id": "enemy.whale-zombie",
    "name": "Whale Zombie",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-bestiary-t-z",
      "cour89-monster-index",
      "ffsky-monster-encyclopedia-w",
      "ffonline-enemies-t-z"
    ],
    "encounterIds": [
      "encounter.outer-continent.disc-2-3-beach-pool",
      "encounter.lost-continent.disc-3.beach-pool",
      "encounter.return-to-gaia.lost-continent-beach-pool",
      "encounter.mist-continent-disc-3.togull-beach",
      "encounter.mist-continent-disc-4.tuhandra-shores",
      "encounter.mist-continent-disc-4.nomarania-beach",
      "encounter.mist-continent-disc-4.metalark-shores",
      "encounter.mist-continent-disc-4.makiki-beach",
      "encounter.mist-continent-disc-4.derek-beach",
      "encounter.mist-continent-disc-4.lanshake-island",
      "encounter.mist-continent-disc-4.togull-beach",
      "encounter.mist-continent-disc-4.eesistern-coast",
      "encounter.return-to-gaia.mist-continent-world-map",
      "encounter.return-to-gaia.outer-continent-world-map",
      "encounter.return-to-gaia.lost-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.antidote",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.magic-tag",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z"
        ]
      }
    ]
  },
  {
    "id": "enemy.hecteyes",
    "name": "Hecteyes",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-kraken-bestiary",
      "cour89-monster-index",
      "ffsky-monster-encyclopedia-h",
      "ffonline-enemies-g-j"
    ],
    "encounterIds": [
      "encounter.return-to-gaia.outer-continent-world-map",
      "encounter.return-to-gaia.lost-continent-world-map",
      "encounter.return-to-gaia.forgotten-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-kraken-bestiary"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.vaccine",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-kraken-bestiary"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-kraken-bestiary"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-kraken-bestiary"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.vaccine",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-kraken-bestiary"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-kraken-bestiary"
        ]
      }
    ]
  },
  {
    "id": "enemy.land-worm",
    "name": "Land Worm",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-kraken-bestiary",
      "gamefaqs-monster-list-20490",
      "cour89-monster-index",
      "ffsky-monster-encyclopedia-l",
      "ffonline-enemies-k-o"
    ],
    "encounterIds": [
      "encounter.picking-up-trail.kiera-desert-sand-pool",
      "encounter.return-to-gaia.outer-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-kraken-bestiary"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-kraken-bestiary"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-kraken-bestiary"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-kraken-bestiary"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-kraken-bestiary"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-kraken-bestiary"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-kraken-bestiary"
        ]
      }
    ]
  },
  {
    "id": "enemy.vepal-green",
    "name": "Vepal [Green]",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-bestiary-t-z",
      "ffsky-monster-encyclopedia-v"
    ],
    "encounterIds": [
      "encounter.return-to-gaia.lost-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.echo-screen",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-t-z"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.mistodon-b",
    "name": "Mistodon [B]",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-kraken-bestiary",
      "ffsky-monster-encyclopedia-m",
      "ffonline-enemies-k-o"
    ],
    "encounterIds": [
      "encounter.mist-continent-disc-4.gunitas-basin",
      "encounter.mist-continent-disc-4.melda-plains",
      "encounter.mist-continent-disc-4.eunorus-plains",
      "encounter.mist-continent-disc-4.tuhandra-shores",
      "encounter.mist-continent-disc-4.nomarania-beach",
      "encounter.mist-continent-disc-4.king-ed-plains",
      "encounter.mist-continent-disc-4.metalark-shores",
      "encounter.mist-continent-disc-4.makiki-beach",
      "encounter.mist-continent-disc-4.derek-beach",
      "encounter.mist-continent-disc-4.lanshake-island",
      "encounter.mist-continent-disc-4.suma-archipelago",
      "encounter.mist-continent-disc-4.deadly-cape",
      "encounter.mist-continent-disc-4.edgecry-coast",
      "encounter.mist-continent-disc-4.togull-beach",
      "encounter.mist-continent-disc-4.eleanor-coast",
      "encounter.mist-continent-disc-4.daines-horse-basin",
      "encounter.mist-continent-disc-4.vube-desert",
      "encounter.mist-continent-disc-4.eesistern-coast",
      "encounter.mist-continent-disc-4.zamo-basin",
      "encounter.return-to-gaia.mist-continent-world-map",
      "encounter.return-to-gaia.outer-continent-world-map",
      "encounter.return-to-gaia.lost-continent-world-map",
      "encounter.return-to-gaia.forgotten-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-kraken-bestiary"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-kraken-bestiary"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.peridot",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-kraken-bestiary"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-kraken-bestiary"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.abadon-b",
    "name": "Abadon [B]",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-portal-to-another-world-71891",
      "gamefaqs-pandemonium-79143",
      "jegged-pandemonium",
      "elitegrindlab-pandemonium",
      "flactem-pandemonium",
      "rpgclassics-bestiary-a-c",
      "ffwiki-abadon",
      "ffsky-monster-encyclopedia-a"
    ],
    "encounterIds": [
      "encounter.pandemonium.random-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.garnet",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-a-c"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.vaccine",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-a-c"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-a-c"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-a-c"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.garnet",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-a-c"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.vaccine",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-bestiary-a-c"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.malboro-pandemonium",
    "name": "Malboro",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-portal-to-another-world-71891",
      "gamefaqs-pandemonium-79143",
      "jegged-pandemonium",
      "elitegrindlab-pandemonium",
      "flactem-pandemonium",
      "rpgclassics-kraken-bestiary",
      "ffwiki-malboro-ix",
      "ffsky-monster-encyclopedia-m",
      "ffonline-enemies-k-o"
    ],
    "encounterIds": [
      "encounter.pandemonium.random-pool",
      "encounter.mist-continent-disc-4.gunitas-basin",
      "encounter.mist-continent-disc-4.melda-plains",
      "encounter.mist-continent-disc-4.eunorus-plains",
      "encounter.mist-continent-disc-4.tuhandra-shores",
      "encounter.mist-continent-disc-4.nomarania-beach",
      "encounter.mist-continent-disc-4.king-ed-plains",
      "encounter.mist-continent-disc-4.metalark-shores",
      "encounter.mist-continent-disc-4.makiki-beach",
      "encounter.mist-continent-disc-4.derek-beach",
      "encounter.mist-continent-disc-4.lanshake-island",
      "encounter.mist-continent-disc-4.suma-archipelago",
      "encounter.mist-continent-disc-4.deadly-cape",
      "encounter.mist-continent-disc-4.edgecry-coast",
      "encounter.mist-continent-disc-4.togull-beach",
      "encounter.mist-continent-disc-4.eleanor-coast",
      "encounter.mist-continent-disc-4.daines-horse-basin",
      "encounter.mist-continent-disc-4.vube-desert",
      "encounter.mist-continent-disc-4.eesistern-coast",
      "encounter.mist-continent-disc-4.zamo-basin",
      "encounter.return-to-gaia.mist-continent-world-map",
      "encounter.return-to-gaia.outer-continent-world-map",
      "encounter.return-to-gaia.lost-continent-world-map",
      "encounter.return-to-gaia.forgotten-continent-world-map"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-kraken-bestiary"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.vaccine",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-kraken-bestiary"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-kraken-bestiary"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "rpgclassics-kraken-bestiary"
        ]
      }
    ]
  },
  {
    "id": "enemy.shell-dragon-b",
    "name": "Shell Dragon [B]",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-portal-to-another-world-71891",
      "gamefaqs-pandemonium-79143",
      "jegged-pandemonium",
      "elitegrindlab-pandemonium",
      "flactem-pandemonium",
      "ffwiki-shell-dragon",
      "ffsky-monster-encyclopedia-s",
      "ffonline-enemies-p-s"
    ],
    "encounterIds": [
      "encounter.pandemonium.random-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.vaccine",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.topaz",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.mover-left",
    "name": "Mover [Left]",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-portal-to-another-world-71891",
      "gamefaqs-pandemonium-79143",
      "jegged-pandemonium",
      "elitegrindlab-pandemonium",
      "flactem-pandemonium",
      "ffwiki-mover-ix",
      "ffsky-monster-encyclopedia-m",
      "jegged-bestiary-mover",
      "cavesofnarshe-enemies"
    ],
    "encounterIds": [
      "encounter.pandemonium.mover-trio"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.opal",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.vaccine",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.opal",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.vaccine",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.mover-middle",
    "name": "Mover [Middle]",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-portal-to-another-world-71891",
      "gamefaqs-pandemonium-79143",
      "jegged-pandemonium",
      "elitegrindlab-pandemonium",
      "flactem-pandemonium",
      "ffwiki-mover-ix",
      "ffsky-monster-encyclopedia-m",
      "jegged-bestiary-mover",
      "cavesofnarshe-enemies"
    ],
    "encounterIds": [
      "encounter.pandemonium.mover-trio"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.opal",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-mover-ix"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.vaccine",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-mover-ix"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-mover-ix"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-mover-ix"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.opal",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-mover-ix"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-mover-ix"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.vaccine",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-mover-ix"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-mover-ix"
        ]
      }
    ]
  },
  {
    "id": "enemy.mover-right",
    "name": "Mover [Right]",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-portal-to-another-world-71891",
      "gamefaqs-pandemonium-79143",
      "jegged-pandemonium",
      "elitegrindlab-pandemonium",
      "flactem-pandemonium",
      "ffwiki-mover-ix",
      "ffsky-monster-encyclopedia-m",
      "jegged-bestiary-mover",
      "cavesofnarshe-enemies"
    ],
    "encounterIds": [
      "encounter.pandemonium.mover-trio"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.opal",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.vaccine",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.opal",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.vaccine",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.amdusias-fixed",
    "name": "Amdusias",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-portal-to-another-world-71891",
      "gamefaqs-pandemonium-79143",
      "jegged-pandemonium",
      "elitegrindlab-pandemonium",
      "flactem-pandemonium",
      "ffwiki-amdusias",
      "ffsky-monster-encyclopedia-a"
    ],
    "encounterIds": [
      "encounter.pandemonium.fixed-amdusias"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-amdusias"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-amdusias"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-amdusias"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-amdusias"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-amdusias"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-amdusias"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-amdusias"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-amdusias"
        ]
      }
    ]
  },
  {
    "id": "enemy.abadon-fixed",
    "name": "Abadon (fixed fight)",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-portal-to-another-world-71891",
      "gamefaqs-pandemonium-79143",
      "jegged-pandemonium",
      "elitegrindlab-pandemonium",
      "flactem-pandemonium",
      "ffwiki-abadon",
      "ffsky-monster-encyclopedia-a"
    ],
    "encounterIds": [
      "encounter.pandemonium.fixed-abadon"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.vaccine",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-abadon"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-abadon"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-abadon"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-abadon"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-abadon"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-abadon"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-abadon"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-abadon"
        ]
      }
    ]
  },
  {
    "id": "enemy.shell-dragon-fixed",
    "name": "Shell Dragon (fixed fight)",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-portal-to-another-world-71891",
      "gamefaqs-pandemonium-79143",
      "jegged-pandemonium",
      "elitegrindlab-pandemonium",
      "flactem-pandemonium",
      "gamefaqs-pandemonium-29957",
      "rpgclassics-bestiary-n-s",
      "ffwiki-shell-dragon",
      "ffsky-monster-encyclopedia-s"
    ],
    "encounterIds": [
      "encounter.pandemonium.fixed-shell-dragon"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "rpgclassics-bestiary-n-s",
          "ffwiki-shell-dragon"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "rpgclassics-bestiary-n-s",
          "ffwiki-shell-dragon"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-shell-dragon"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-shell-dragon"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-shell-dragon"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-shell-dragon"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.vaccine",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "rpgclassics-bestiary-n-s",
          "ffwiki-shell-dragon"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-shell-dragon"
        ]
      }
    ]
  },
  {
    "id": "enemy.silver-dragon",
    "name": "Silver Dragon",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-portal-to-another-world-71891",
      "gamefaqs-pandemonium-79143",
      "jegged-pandemonium",
      "elitegrindlab-pandemonium",
      "flactem-pandemonium",
      "ffwiki-silver-dragon",
      "ffsky-monster-encyclopedia-s"
    ],
    "encounterIds": [
      "encounter.pandemonium.silver-dragon"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-silver-dragon"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.dragon-mail",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-silver-dragon"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.kaiser-knuckles",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-silver-dragon"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-silver-dragon"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.wing-edge",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-silver-dragon"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-silver-dragon"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-silver-dragon"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-silver-dragon"
        ]
      }
    ]
  },
  {
    "id": "enemy.garland",
    "name": "Garland",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-portal-to-another-world-71891",
      "gamefaqs-pandemonium-79143",
      "jegged-pandemonium",
      "elitegrindlab-pandemonium",
      "flactem-pandemonium",
      "ffwiki-garland-boss",
      "ffsky-monster-encyclopedia-g"
    ],
    "encounterIds": [
      "encounter.pandemonium.garland"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.battle-boots",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-garland-boss"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ninja-gear",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-garland-boss"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.dark-gear",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-garland-boss"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-garland-boss"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-garland-boss"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-garland-boss"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-garland-boss"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-garland-boss"
        ]
      }
    ]
  },
  {
    "id": "enemy.kuja",
    "name": "Kuja",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-portal-to-another-world-71891",
      "gamefaqs-pandemonium-79143",
      "jegged-pandemonium",
      "elitegrindlab-pandemonium",
      "flactem-pandemonium",
      "opatil-steal-list",
      "ffwiki-kuja-boss",
      "ffsky-monster-encyclopedia-k"
    ],
    "encounterIds": [
      "encounter.pandemonium.kuja"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-kuja-boss"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.carabini-mail",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-kuja-boss"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-kuja-boss"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.light-robe",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-kuja-boss",
          "opatil-steal-list"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-kuja-boss"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-kuja-boss"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-kuja-boss"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-portal-to-another-world-71891",
          "ffwiki-kuja-boss"
        ]
      }
    ]
  },
  {
    "id": "enemy.nova-dragon",
    "name": "Nova Dragon",
    "sourceIds": [
      "gamefaqs-second-battle-iifa-tree-71891",
      "jegged-memoria-nova-dragon",
      "ffwiki-nova-dragon",
      "ffsky-monster-encyclopedia-n"
    ],
    "encounterIds": [
      "encounter.iifa-tree.nova-dragon"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.remedy",
        "sourceIds": [
          "gamefaqs-second-battle-iifa-tree-71891",
          "jegged-memoria-nova-dragon"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.dragon-wrist",
        "sourceIds": [
          "gamefaqs-second-battle-iifa-tree-71891",
          "jegged-memoria-nova-dragon"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-second-battle-iifa-tree-71891",
          "jegged-memoria-nova-dragon"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.grand-armor",
        "sourceIds": [
          "gamefaqs-second-battle-iifa-tree-71891",
          "jegged-memoria-nova-dragon"
        ],
        "note": "GameFAQs lists Grand Armor in the Rare slot; Jegged describes it as Very Rare. This display follows the GameFAQs table and keeps the wording conflict visible."
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.wing-edge",
        "sourceIds": [
          "gamefaqs-second-battle-iifa-tree-71891",
          "jegged-memoria-nova-dragon"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-second-battle-iifa-tree-71891",
          "jegged-memoria-nova-dragon"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-second-battle-iifa-tree-71891",
          "jegged-memoria-nova-dragon"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-second-battle-iifa-tree-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.tiamat-crystal-world",
    "name": "Tiamat [B]",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-memoria-71891",
      "gamefaqs-abilities-71891",
      "ffwiki-tiamat",
      "ffsky-monster-encyclopedia-t"
    ],
    "encounterIds": [
      "encounter.memoria.tiamat-crystal-world",
      "encounter.memoria.guardian-reanimation-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-tiamat"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-tiamat"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.wing-edge",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-tiamat"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.wing-edge",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-tiamat"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.remedy",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-tiamat"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.peridot",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-tiamat"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-tiamat"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.echo-screen",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-tiamat"
        ]
      }
    ]
  },
  {
    "id": "enemy.memoria-ash",
    "name": "Ash",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-memoria-71891",
      "ffwiki-ash",
      "ffsky-monster-encyclopedia-a"
    ],
    "encounterIds": [
      "encounter.memoria.main-and-late-enemy-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ash"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ash"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ash"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ash"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.hi-potion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ash"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.lapis-lazuli",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ash"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.vaccine",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ash"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-ash"
        ]
      }
    ]
  },
  {
    "id": "enemy.memoria-behemoth-b",
    "name": "Behemoth [B]",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-memoria-71891",
      "ffwiki-behemoth",
      "ffsky-monster-encyclopedia-b"
    ],
    "encounterIds": [
      "encounter.memoria.main-and-late-enemy-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-behemoth"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.lapis-lazuli",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.echo-screen",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.memoria-chimera",
    "name": "Chimera",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-memoria-71891",
      "ffwiki-chimera",
      "ffsky-monster-encyclopedia-c"
    ],
    "encounterIds": [
      "encounter.memoria.main-and-late-enemy-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.vaccine",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-chimera"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.garnet",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-chimera"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.remedy",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-chimera"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.remedy",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-chimera"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-chimera"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.antidote",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-chimera"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.vaccine",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-chimera"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-chimera"
        ]
      }
    ]
  },
  {
    "id": "enemy.memoria-iron-man",
    "name": "Iron Man",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-memoria-71891",
      "ffwiki-iron-man",
      "ffsky-monster-encyclopedia-ij"
    ],
    "encounterIds": [
      "encounter.memoria.main-and-late-enemy-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-iron-man"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-iron-man"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-iron-man"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-iron-man"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-iron-man"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.sapphire",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-iron-man"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-iron-man"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-enemy-list-71891"
        ],
        "note": "GameFAQs lists Nothing; Final Fantasy Wiki lists Ether in this Rare slot. The guide preserves the disagreement without inventing a second simultaneous slot."
      }
    ]
  },
  {
    "id": "enemy.memoria-stilva",
    "name": "Stilva",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-memoria-71891",
      "ffwiki-stilva",
      "ffsky-monster-encyclopedia-s"
    ],
    "encounterIds": [
      "encounter.memoria.main-and-late-enemy-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-stilva"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-stilva"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-stilva"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-stilva"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-stilva"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.garnet",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-stilva"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.antidote",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-stilva"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-stilva"
        ]
      }
    ]
  },
  {
    "id": "enemy.memoria-kraken-b",
    "name": "Kraken [B]",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-memoria-71891",
      "gamefaqs-abilities-71891",
      "ffwiki-kraken",
      "ffsky-monster-encyclopedia-k"
    ],
    "encounterIds": [
      "encounter.memoria.guardian-reanimation-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.annoyntment",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-kraken"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.annoyntment",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-kraken"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.eye-drops",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-kraken"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.annoyntment",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-kraken"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.remedy",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-kraken"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.annoyntment",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-kraken"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.amethyst",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-kraken"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-kraken"
        ]
      }
    ]
  },
  {
    "id": "enemy.memoria-lich-b",
    "name": "Lich [B]",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-memoria-71891",
      "gamefaqs-abilities-71891",
      "ffwiki-lich",
      "ffsky-monster-encyclopedia-l",
      "cavesofnarshe-enemies"
    ],
    "encounterIds": [
      "encounter.memoria.guardian-reanimation-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-lich"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-lich"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-lich"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.ore",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-lich"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.tent",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-lich"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.topaz",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-lich"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-lich"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-lich"
        ]
      }
    ]
  },
  {
    "id": "enemy.memoria-maliris-b",
    "name": "Maliris [B]",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-memoria-71891",
      "gamefaqs-abilities-71891",
      "ffwiki-maliris",
      "cour89-maliris-crystal",
      "ffsky-monster-encyclopedia-m"
    ],
    "encounterIds": [
      "encounter.memoria.guardian-reanimation-pool"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-maliris",
          "cour89-maliris-crystal"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-maliris",
          "cour89-maliris-crystal"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-maliris",
          "cour89-maliris-crystal"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-maliris",
          "cour89-maliris-crystal"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-maliris",
          "cour89-maliris-crystal"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.opal",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-maliris",
          "cour89-maliris-crystal"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-maliris",
          "cour89-maliris-crystal"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-enemy-list-71891",
          "ffwiki-maliris",
          "cour89-maliris-crystal"
        ]
      }
    ]
  },
  {
    "id": "enemy.hades",
    "name": "Hades",
    "sourceIds": [
      "gamefaqs-master-synthesist-71891",
      "rpgclassics-memoria",
      "gamefaqs-final-preparations-71891",
      "cavesofnarshe-hades",
      "ffonline-hades-optional-boss",
      "ffwiki-hades",
      "opatil-steal-list",
      "ffsky-monster-encyclopedia-h",
      "cavesofnarshe-hades-guide"
    ],
    "encounterIds": [
      "encounter.memoria.hades"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.reflect-ring",
        "sourceIds": [
          "gamefaqs-master-synthesist-71891",
          "cavesofnarshe-hades",
          "ffwiki-hades",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.running-shoes",
        "sourceIds": [
          "gamefaqs-master-synthesist-71891",
          "cavesofnarshe-hades",
          "ffwiki-hades",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.battle-boots",
        "sourceIds": [
          "gamefaqs-master-synthesist-71891",
          "cavesofnarshe-hades",
          "ffwiki-hades",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.robe-of-lords",
        "sourceIds": [
          "gamefaqs-master-synthesist-71891",
          "cavesofnarshe-hades",
          "ffwiki-hades",
          "opatil-steal-list"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.wing-edge",
        "sourceIds": [
          "gamefaqs-master-synthesist-71891",
          "cavesofnarshe-hades",
          "ffwiki-hades"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-master-synthesist-71891",
          "cavesofnarshe-hades",
          "ffwiki-hades"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-master-synthesist-71891",
          "cavesofnarshe-hades",
          "ffwiki-hades"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-master-synthesist-71891",
          "cavesofnarshe-hades",
          "ffwiki-hades"
        ]
      }
    ]
  },
  {
    "id": "enemy.maliris",
    "name": "Maliris",
    "sourceIds": [
      "gamefaqs-memoria-71891",
      "jegged-memoria-nova-dragon",
      "rpgclassics-bestiary-t-z",
      "ffwiki-maliris",
      "opatil-steal-list",
      "opatil-drop-list"
    ],
    "encounterIds": [
      "encounter.memoria.maliris"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.genji-armor",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "rpgclassics-bestiary-t-z",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ultima-sword",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "rpgclassics-bestiary-t-z",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.masamune",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "rpgclassics-bestiary-t-z",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-memoria-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "rpgclassics-bestiary-t-z",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "rpgclassics-bestiary-t-z",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "rpgclassics-bestiary-t-z",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "rpgclassics-bestiary-t-z",
          "opatil-drop-list"
        ]
      }
    ]
  },
  {
    "id": "enemy.tiamat-memoria",
    "name": "Tiamat",
    "sourceIds": [
      "gamefaqs-memoria-71891",
      "jegged-memoria-nova-dragon",
      "rpgclassics-bestiary-t-z",
      "ffwiki-tiamat",
      "opatil-steal-list",
      "opatil-drop-list"
    ],
    "encounterIds": [
      "encounter.memoria.tiamat"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.blood-sword",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "rpgclassics-bestiary-t-z",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.feather-boots",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "rpgclassics-bestiary-t-z",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-memoria-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.grand-helm",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "rpgclassics-bestiary-t-z",
          "opatil-steal-list"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.wing-edge",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "rpgclassics-bestiary-t-z",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "rpgclassics-bestiary-t-z",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "rpgclassics-bestiary-t-z",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "rpgclassics-bestiary-t-z",
          "opatil-drop-list"
        ]
      }
    ]
  },
  {
    "id": "enemy.kraken-memoria",
    "name": "Kraken",
    "sourceIds": [
      "gamefaqs-memoria-71891",
      "jegged-memoria-nova-dragon",
      "ffwiki-kraken",
      "gamerguides-memoria-kraken",
      "gamefaqs-monster-list-20490",
      "rpgclassics-kraken-bestiary",
      "opatil-steal-list",
      "opatil-drop-list"
    ],
    "encounterIds": [
      "encounter.memoria.kraken"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.genji-helmet",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "rpgclassics-kraken-bestiary",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.wizard-rod",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "rpgclassics-kraken-bestiary",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-memoria-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.gluttons-robe",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "rpgclassics-kraken-bestiary",
          "opatil-steal-list"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "rpgclassics-kraken-bestiary",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "rpgclassics-kraken-bestiary",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "rpgclassics-kraken-bestiary",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "rpgclassics-kraken-bestiary",
          "opatil-drop-list"
        ]
      }
    ]
  },
  {
    "id": "enemy.kraken-left-tentacle",
    "name": "Kraken — Left Tentacle",
    "sourceIds": [
      "gamefaqs-memoria-71891",
      "jegged-memoria-nova-dragon",
      "gamerguides-memoria-kraken",
      "gamefaqs-monster-list-20490",
      "rpgclassics-kraken-bestiary",
      "opatil-steal-list",
      "ffwiki-kraken-left-tentacle",
      "cour89-monster-index",
      "ffsky-monster-encyclopedia-k"
    ],
    "encounterIds": [
      "encounter.memoria.kraken"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "gamefaqs-monster-list-20490",
          "rpgclassics-kraken-bestiary",
          "opatil-steal-list"
        ],
        "note": "The older GameFAQs Monster List calls this Very Common; the newer Memoria walkthrough calls the shared tentacle steal Common. The profile normalizes the slot to Common."
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-monster-list-20490"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-monster-list-20490"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-monster-list-20490"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-monster-list-20490"
        ]
      }
    ]
  },
  {
    "id": "enemy.kraken-right-tentacle",
    "name": "Kraken — Right Tentacle",
    "sourceIds": [
      "gamefaqs-memoria-71891",
      "jegged-memoria-nova-dragon",
      "gamerguides-memoria-kraken",
      "gamefaqs-monster-list-20490",
      "rpgclassics-kraken-bestiary",
      "opatil-steal-list",
      "ffwiki-kraken-right-tentacle",
      "cour89-monster-index",
      "ffsky-monster-encyclopedia-k"
    ],
    "encounterIds": [
      "encounter.memoria.kraken"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "gamefaqs-monster-list-20490",
          "rpgclassics-kraken-bestiary",
          "opatil-steal-list"
        ],
        "note": "Disputed Common-slot claim: the newer GameFAQs walkthrough reports Elixir with shared tentacle details but does not assign a side; the older GameFAQs Monster List calls Right Tentacle Wing Edge Very Common, while RPGClassics and Opa-Til also list Wing Edge for Right. The profile normalizes the old label to Common; Opa-Til reports 100%."
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-monster-list-20490"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-monster-list-20490"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-monster-list-20490"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-monster-list-20490"
        ]
      }
    ]
  },
  {
    "id": "enemy.lich-memoria",
    "name": "Lich",
    "sourceIds": [
      "gamefaqs-memoria-71891",
      "jegged-memoria-nova-dragon",
      "ffwiki-lich",
      "opatil-steal-list",
      "opatil-drop-list"
    ],
    "encounterIds": [
      "encounter.memoria.lich"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.genji-gloves",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.sirens-flute",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.black-robe",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-memoria-71891"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.phoenix-pinion",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "opatil-drop-list"
        ]
      }
    ]
  },
  {
    "id": "enemy.deathguise",
    "name": "Deathguise",
    "sourceIds": [
      "gamefaqs-memoria-71891",
      "jegged-crystal-world",
      "ffwiki-deathguise",
      "opatil-steal-list",
      "opatil-drop-list",
      "cour89-monster-index"
    ],
    "encounterIds": [
      "encounter.memoria.deathguise"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.black-belt",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-memoria-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.duel-claws",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "opatil-steal-list"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.wing-edge",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.phoenix-down",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "opatil-drop-list"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-memoria-71891",
          "opatil-drop-list"
        ]
      }
    ]
  },
  {
    "id": "enemy.trance-kuja",
    "name": "Trance Kuja",
    "sourceIds": [
      "gamefaqs-the-final-battle-71891",
      "jegged-kuja-necron-final-showdown",
      "rpgclassics-memoria",
      "ffwiki-trance-kuja",
      "opatil-steal-list",
      "ffsky-monster-encyclopedia-t",
      "cavesofnarshe-enemies",
      "ffonline-final-battle"
    ],
    "encounterIds": [
      "encounter.final-battle.trance-kuja"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.ether",
        "sourceIds": [
          "gamefaqs-the-final-battle-71891",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.white-robe",
        "sourceIds": [
          "gamefaqs-the-final-battle-71891",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-the-final-battle-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.rebirth-ring",
        "sourceIds": [
          "gamefaqs-the-final-battle-71891",
          "opatil-steal-list"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-the-final-battle-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-the-final-battle-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-the-final-battle-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-the-final-battle-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.necron",
    "name": "Necron",
    "sourceIds": [
      "gamefaqs-the-final-battle-71891",
      "jegged-kuja-necron-final-showdown",
      "rpgclassics-memoria",
      "ffwiki-necron-boss",
      "opatil-steal-list",
      "ffsky-monster-encyclopedia-n"
    ],
    "encounterIds": [
      "encounter.final-battle.necron"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-the-final-battle-71891",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-the-final-battle-71891",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-the-final-battle-71891",
          "opatil-steal-list"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-the-final-battle-71891",
          "opatil-steal-list"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-the-final-battle-71891"
        ]
      },
      {
        "slot": "common",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-the-final-battle-71891"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-the-final-battle-71891"
        ]
      },
      {
        "slot": "rare",
        "itemId": null,
        "itemName": "Nothing",
        "sourceIds": [
          "gamefaqs-the-final-battle-71891"
        ]
      }
    ]
  },
  {
    "id": "enemy.ozma",
    "name": "Ozma",
    "sourceIds": [
      "gamefaqs-ultimate-monster-71891",
      "gamefaqs-items-71891",
      "gamefaqs-final-preparations-71891",
      "gamefaqs-boss-guide-31490",
      "cavesofnarshe-ozma",
      "rpgclassics-ozma",
      "ffwiki-ozma",
      "ffsky-monster-encyclopedia-o",
      "cour89-ozma"
    ],
    "encounterIds": [
      "encounter.final-preparations.ozma"
    ],
    "steals": [
      {
        "slot": "common",
        "itemId": "game-item.elixir",
        "sourceIds": [
          "gamefaqs-ultimate-monster-71891",
          "gamefaqs-items-71891",
          "ffwiki-ozma"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.robe-of-lords",
        "sourceIds": [
          "gamefaqs-ultimate-monster-71891",
          "gamefaqs-items-71891",
          "ffwiki-ozma"
        ]
      },
      {
        "slot": "semi-rare",
        "itemId": "game-item.dark-matter",
        "sourceIds": [
          "gamefaqs-ultimate-monster-71891",
          "gamefaqs-items-71891",
          "ffwiki-ozma"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.pumice-piece",
        "sourceIds": [
          "gamefaqs-ultimate-monster-71891",
          "gamefaqs-items-71891",
          "ffwiki-ozma"
        ]
      }
    ],
    "drops": [
      {
        "slot": "always",
        "itemId": "game-item.pumice",
        "sourceIds": [
          "gamefaqs-ultimate-monster-71891",
          "gamefaqs-items-71891",
          "ffwiki-ozma"
        ]
      },
      {
        "slot": "common",
        "itemId": "game-item.dark-matter",
        "sourceIds": [
          "gamefaqs-ultimate-monster-71891",
          "gamefaqs-items-71891",
          "ffwiki-ozma"
        ]
      },
      {
        "slot": "uncommon",
        "itemId": "game-item.dark-matter",
        "sourceIds": [
          "gamefaqs-ultimate-monster-71891",
          "gamefaqs-items-71891",
          "ffwiki-ozma"
        ]
      },
      {
        "slot": "rare",
        "itemId": "game-item.dark-matter",
        "sourceIds": [
          "gamefaqs-ultimate-monster-71891",
          "gamefaqs-items-71891",
          "ffwiki-ozma"
        ]
      }
    ]
  }
];

export const itemEnemyEncounters: ItemEnemyEncounter[] = [
  {
    "id": "encounter.alexandria.masked-man-opening",
    "chapterId": "disc-1.alexandria",
    "location": "Dark room aboard the Prima Vista, after lighting the candle",
    "sourceIds": [
      "gamefaqs-alexandria-71891",
      "gamefaqs-alexandria-79143",
      "jegged-prima-vista",
      "rpgclassics-primavista",
      "gamefaqs-walkthrough-15690"
    ],
    "formation": [
      {
        "enemyId": "enemy.masked-man-opening",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.alexandria.king-leo-stage",
    "chapterId": "disc-1.alexandria",
    "location": "Prima Vista stage during I Want to Be Your Canary",
    "sourceIds": [
      "ffwiki-king-leo",
      "ffwiki-zenero-stage",
      "ffwiki-benero-stage",
      "gamefaqs-alexandria-71891"
    ],
    "formation": [
      {
        "enemyId": "enemy.king-leo-stage",
        "quantity": 1
      },
      {
        "enemyId": "enemy.zenero-stage",
        "quantity": 1
      },
      {
        "enemyId": "enemy.benero-stage",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.alexandria.steiner-stage-rematch",
    "chapterId": "disc-1.alexandria",
    "location": "Prima Vista stage after Vivi and Garnet join",
    "sourceIds": [
      "ffwiki-steiner-stage-rematch",
      "ffwiki-haagen-stage",
      "ffwiki-weimar-stage",
      "gamefaqs-alexandria-71891"
    ],
    "formation": [
      {
        "enemyId": "enemy.steiner-stage-rematch",
        "quantity": 1
      },
      {
        "enemyId": "enemy.haagen-stage",
        "quantity": 1
      },
      {
        "enemyId": "enemy.weimar-stage",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.alexandria.steiner-pole-room",
    "chapterId": "disc-1.alexandria",
    "location": "Prima Vista Pole Room",
    "sourceIds": [
      "ffwiki-steiner-stage-rematch",
      "ign-steiner-boss-faq",
      "gamefaqs-alexandria-71891"
    ],
    "formation": [
      {
        "enemyId": "enemy.steiner-pole-room",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.alexandria.steiner-final-bomb",
    "chapterId": "disc-1.alexandria",
    "location": "Prima Vista stage during the final escape",
    "sourceIds": [
      "ffwiki-steiner-stage-rematch",
      "ffwiki-bomb-ix",
      "ign-steiner-boss-faq",
      "gamefaqs-alexandria-71891",
      "cour89-steiner-final-stage",
      "cour89-prima-vista"
    ],
    "formation": [
      {
        "enemyId": "enemy.steiner-final-stage",
        "quantity": 1
      },
      {
        "enemyId": "enemy.bomb-prima-vista-stage",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.evil-forest.random-pool",
    "chapterId": "disc-1.evil-forest",
    "location": "Forest trails before the Plant Brain cave",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-evil-forest-71891",
      "jegged-evil-forest",
      "elitegrindlab-evil-forest"
    ],
    "formation": [
      {
        "enemyId": "enemy.dendrobium",
        "quantity": null
      },
      {
        "enemyId": "enemy.fang-a",
        "quantity": null
      },
      {
        "enemyId": "enemy.goblin",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.evil-forest.prison-cage-garnet",
    "chapterId": "disc-1.evil-forest",
    "location": "Crash-site trail after Zidane reaches Vivi and Steiner",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-evil-forest-71891",
      "jegged-evil-forest",
      "ffwiki-garnet-captive"
    ],
    "formation": [
      {
        "enemyId": "enemy.prison-cage-garnet",
        "quantity": 1
      },
      {
        "enemyId": "enemy.garnet-prison-cage-captive",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.evil-forest.prison-cage-vivi",
    "chapterId": "disc-1.evil-forest",
    "location": "Immediately after the Garnet rescue battle",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-evil-forest-71891",
      "jegged-evil-forest",
      "opatil-steal-list",
      "ffwiki-vivi-captive"
    ],
    "formation": [
      {
        "enemyId": "enemy.prison-cage-vivi",
        "quantity": 1
      },
      {
        "enemyId": "enemy.vivi-prison-cage-captive",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.evil-forest.baku-crash-site",
    "chapterId": "disc-1.evil-forest",
    "location": "Cargo Room of the wrecked Prima Vista after Zidane speaks with Baku",
    "sourceIds": [
      "gamefaqs-evil-forest-71891",
      "jegged-evil-forest",
      "rpgclassics-bestiary-a-c",
      "vgkami-evil-forest",
      "gamefaqs-walkthrough-15690",
      "cour89-baku-crash-site"
    ],
    "formation": [
      {
        "enemyId": "enemy.baku-crash-site",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.evil-forest.plant-brain",
    "chapterId": "disc-1.evil-forest",
    "location": "Boss cave after Monty's spring",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-evil-forest-71891",
      "jegged-evil-forest"
    ],
    "formation": [
      {
        "enemyId": "enemy.plant-brain",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.evil-forest.escape-plant-spiders",
    "chapterId": "disc-1.evil-forest",
    "location": "Mandatory battle on the chase route after Plant Brain",
    "sourceIds": [
      "jegged-evil-forest",
      "gamefaqs-evil-forest-71891"
    ],
    "formation": [
      {
        "enemyId": "enemy.plant-spider",
        "quantity": 3
      }
    ]
  },
  {
    "id": "encounter.ice-cavern.mist-jet-pool",
    "chapterId": "disc-1.ice-cavern",
    "location": "Mist vents throughout the Ice Cavern",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-ice-cavern-71891",
      "jegged-ice-cavern"
    ],
    "formation": [
      {
        "enemyId": "enemy.cave-imp",
        "quantity": null
      },
      {
        "enemyId": "enemy.flan-ice-cavern",
        "quantity": null
      },
      {
        "enemyId": "enemy.wyerd",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.ice-cavern.black-waltz-1-sealion",
    "chapterId": "disc-1.ice-cavern",
    "location": "Waterfall boss battle after the Mois fork",
    "sourceIds": [
      "gamefaqs-ice-cavern-71891",
      "jegged-ice-cavern",
      "rpgclassics-ice-cavern"
    ],
    "formation": [
      {
        "enemyId": "enemy.black-waltz-1",
        "quantity": 1
      },
      {
        "enemyId": "enemy.sealion",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.gizamaluke-grotto.random-pool",
    "chapterId": "disc-1.journey-to-burmecia",
    "location": "Cavern rooms and paths before the Sacred Room",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-journey-to-burmecia-71891",
      "jegged-gizamaluke",
      "gamefaqs-grotto-south-gate-79143",
      "rpgclassics-gizamaluke",
      "gamefaqs-abilities-71891"
    ],
    "formation": [
      {
        "enemyId": "enemy.hornet",
        "quantity": null
      },
      {
        "enemyId": "enemy.lamia",
        "quantity": null
      },
      {
        "enemyId": "enemy.skeleton",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.gizamaluke-grotto.type-a-first-pair",
    "chapterId": "disc-1.journey-to-burmecia",
    "location": "First bell-door chamber, after Zorn and Thorn leave two Black Mages",
    "sourceIds": [
      "gamefaqs-grotto-south-gate-79143",
      "rpgclassics-gizamaluke"
    ],
    "formation": [
      {
        "enemyId": "enemy.type-a",
        "quantity": 2
      }
    ]
  },
  {
    "id": "encounter.gizamaluke-grotto.type-a-second-pair",
    "chapterId": "disc-1.journey-to-burmecia",
    "location": "First bell-door chamber, after the Zorn and Thorn scene",
    "sourceIds": [
      "gamefaqs-grotto-south-gate-79143",
      "rpgclassics-gizamaluke"
    ],
    "formation": [
      {
        "enemyId": "enemy.type-a",
        "quantity": 2
      }
    ]
  },
  {
    "id": "encounter.gizamaluke-grotto.gizamaluke",
    "chapterId": "disc-1.journey-to-burmecia",
    "location": "Sacred Room behind the great bell, after using the Holy Bell",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-journey-to-burmecia-71891",
      "jegged-gizamaluke",
      "gamefaqs-grotto-south-gate-79143",
      "rpgclassics-gizamaluke",
      "gamefaqs-abilities-71891",
      "cavesofnarshe-gizamaluke",
      "ffonline-gizamaluke-boss",
      "gamefaqs-single-character-27398",
      "vgr-no-spoiler-walkthrough"
    ],
    "formation": [
      {
        "enemyId": "enemy.gizamaluke",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.burmecia.city-random-pool",
    "chapterId": "disc-1.burmecia",
    "location": "Burmecia streets, houses, and square",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-burmecia-71891",
      "jegged-burmecia",
      "gamerguides-burmecia",
      "elitegrindlab-burmecia"
    ],
    "formation": [
      {
        "enemyId": "enemy.basilisk",
        "quantity": null
      },
      {
        "enemyId": "enemy.ironite",
        "quantity": null
      },
      {
        "enemyId": "enemy.magic-vice",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.burmecia-region.world-map-pool",
    "chapterId": "disc-1.journey-to-burmecia",
    "location": "World-map areas around Burmecia and Cleyra, including Daines-horse Basin",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-journey-to-burmecia-71891",
      "jegged-gizamaluke",
      "cavesofnarshe-enemies",
      "elitegrindlab-burmecia"
    ],
    "formation": [
      {
        "enemyId": "enemy.lizard-man",
        "quantity": null
      },
      {
        "enemyId": "enemy.nymph",
        "quantity": null
      },
      {
        "enemyId": "enemy.sand-scorpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.skeleton",
        "quantity": null
      },
      {
        "enemyId": "enemy.yeti",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.burmecia.type-a-pair",
    "chapterId": "disc-1.burmecia",
    "location": "Street beyond the Burmecia entrance, after Zorn and Thorn's scene",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-burmecia-71891",
      "jegged-burmecia",
      "gamerguides-burmecia",
      "elitegrindlab-burmecia",
      "ffwiki-type-a"
    ],
    "formation": [
      {
        "enemyId": "enemy.type-a",
        "quantity": 2
      }
    ]
  },
  {
    "id": "encounter.burmecia.suburb.mimic-chest-1",
    "chapterId": "disc-1.burmecia",
    "location": "Optional chest on the upper balcony before the Germinas Boots walkway",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-burmecia-71891",
      "jegged-burmecia",
      "gamerguides-burmecia",
      "elitegrindlab-burmecia"
    ],
    "formation": [
      {
        "enemyId": "enemy.mimic",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.burmecia.suburb.mimic-chest-2",
    "chapterId": "disc-1.burmecia",
    "location": "Optional upper-floor chest reached after dropping the crumbling balcony",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-burmecia-71891",
      "jegged-burmecia",
      "gamerguides-burmecia",
      "elitegrindlab-burmecia"
    ],
    "formation": [
      {
        "enemyId": "enemy.mimic",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.burmecia.uptown.mimic-chest",
    "chapterId": "disc-1.burmecia",
    "location": "Optional chest at the far end of the Uptown balcony after crossing the broken statue",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-burmecia-71891",
      "jegged-burmecia",
      "gamerguides-burmecia",
      "elitegrindlab-burmecia"
    ],
    "formation": [
      {
        "enemyId": "enemy.mimic",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.disc4.burmecia.suburb.mimic-chest-1",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Optional Mimic chest on the second floor of the first side room reached from the Cancer map",
    "sourceIds": [
      "megane-kangaroo-disc4-burmecia-recovery"
    ],
    "formation": [
      {
        "enemyId": "enemy.mimic",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.disc4.burmecia.suburb.mimic-chest-2",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Optional Mimic chest on the second floor of the upper-right side room, behind the stairs",
    "sourceIds": [
      "megane-kangaroo-disc4-burmecia-recovery"
    ],
    "formation": [
      {
        "enemyId": "enemy.mimic",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.disc4.burmecia.uptown.mimic-chest",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Optional Mimic chest on the right side of the map with the Phoenix Down and Tent pickups",
    "sourceIds": [
      "megane-kangaroo-disc4-burmecia-recovery"
    ],
    "formation": [
      {
        "enemyId": "enemy.mimic",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.burmecia.beatrix",
    "chapterId": "disc-1.burmecia",
    "location": "Palace throne room, after the confrontation with Queen Brahne and Kuja",
    "sourceIds": [
      "gamefaqs-burmecia-71891",
      "jegged-burmecia",
      "gamerguides-burmecia",
      "cavesofnarshe-enemies",
      "elitegrindlab-burmecia"
    ],
    "formation": [
      {
        "enemyId": "enemy.beatrix-burmecia",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.cleyra-trunk.bottom-sand-base.random-pool",
    "chapterId": "disc-2.cleyra",
    "location": "Lower trunk, sand base, and first rooms beyond the locked door",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-cleyra-71891",
      "jegged-cleyra",
      "gamerguides-cleyra",
      "elitegrindlab-cleyra",
      "cavesofnarshe-enemies",
      "cavesofnarshe-cleyra-walkthrough"
    ],
    "formation": [
      {
        "enemyId": "enemy.dragonfly",
        "quantity": null
      },
      {
        "enemyId": "enemy.sand-golem",
        "quantity": null
      },
      {
        "enemyId": "enemy.sand-golem-core",
        "quantity": null
      },
      {
        "enemyId": "enemy.zuu",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.cleyra-trunk.sandfall.random-pool",
    "chapterId": "disc-2.cleyra",
    "location": "Sandfall room after opening the sand passage",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-cleyra-71891",
      "jegged-cleyra",
      "gamerguides-cleyra",
      "elitegrindlab-cleyra",
      "cavesofnarshe-enemies",
      "cavesofnarshe-cleyra-walkthrough"
    ],
    "formation": [
      {
        "enemyId": "enemy.dragonfly",
        "quantity": null
      },
      {
        "enemyId": "enemy.sand-golem",
        "quantity": null
      },
      {
        "enemyId": "enemy.sand-golem-core",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.cleyra-trunk.path-to-cleyra.random-pool",
    "chapterId": "disc-2.cleyra",
    "location": "Upper path leading toward the bridge to Cleyra",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-cleyra-71891",
      "jegged-cleyra",
      "gamerguides-cleyra",
      "elitegrindlab-cleyra",
      "cavesofnarshe-enemies",
      "cavesofnarshe-cleyra-walkthrough"
    ],
    "formation": [
      {
        "enemyId": "enemy.carrion-worm",
        "quantity": null
      },
      {
        "enemyId": "enemy.dragonfly",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.cleyra-trunk.sand-fork.random-pool",
    "chapterId": "disc-2.cleyra",
    "location": "Cavern reached beyond the fork and bridge",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-cleyra-71891",
      "jegged-cleyra",
      "gamerguides-cleyra",
      "elitegrindlab-cleyra",
      "cavesofnarshe-enemies",
      "cavesofnarshe-cleyra-walkthrough"
    ],
    "formation": [
      {
        "enemyId": "enemy.carrion-worm",
        "quantity": null
      },
      {
        "enemyId": "enemy.dragonfly",
        "quantity": null
      },
      {
        "enemyId": "enemy.sand-golem",
        "quantity": null
      },
      {
        "enemyId": "enemy.sand-golem-core",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.cleyra-trunk.quicksand.random-pool",
    "chapterId": "disc-2.cleyra",
    "location": "Whirlpool room, quicksand pits, and upper outer climb",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-cleyra-71891",
      "jegged-cleyra",
      "gamerguides-cleyra",
      "elitegrindlab-cleyra",
      "cavesofnarshe-enemies",
      "cavesofnarshe-cleyra-walkthrough"
    ],
    "formation": [
      {
        "enemyId": "enemy.carrion-worm",
        "quantity": null
      },
      {
        "enemyId": "enemy.dragonfly",
        "quantity": null
      },
      {
        "enemyId": "enemy.sand-scorpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.zuu",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.cleyra-trunk.quicksand-pit.sand-scorpion",
    "chapterId": "disc-2.cleyra",
    "location": "A quicksand pit when Zidane fails to jump out",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-cleyra-71891",
      "jegged-cleyra",
      "gamerguides-cleyra",
      "elitegrindlab-cleyra",
      "cavesofnarshe-enemies",
      "cavesofnarshe-cleyra-walkthrough"
    ],
    "formation": [
      {
        "enemyId": "enemy.sand-scorpion",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.cleyra-trunk.return.whirlpool-soldiers",
    "chapterId": "disc-2.cleyra",
    "location": "Dormant whirlpool room during the post-Antlion return",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-cleyra-71891",
      "jegged-cleyra",
      "gamerguides-cleyra",
      "elitegrindlab-cleyra",
      "cavesofnarshe-enemies",
      "cavesofnarshe-cleyra-walkthrough"
    ],
    "formation": [
      {
        "enemyId": "enemy.soldier-a",
        "quantity": 2
      }
    ]
  },
  {
    "id": "encounter.cleyra-trunk.return.sand-pit-soldiers",
    "chapterId": "disc-2.cleyra",
    "location": "Path beyond the dormant quicksand pits during the post-Antlion return",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-cleyra-71891",
      "jegged-cleyra",
      "gamerguides-cleyra",
      "elitegrindlab-cleyra",
      "cavesofnarshe-enemies",
      "cavesofnarshe-cleyra-walkthrough"
    ],
    "formation": [
      {
        "enemyId": "enemy.soldier-a",
        "quantity": 2
      }
    ]
  },
  {
    "id": "encounter.cleyra-trunk.return.bridge-cave-soldiers",
    "chapterId": "disc-2.cleyra",
    "location": "Cave immediately before the bridge scene during the post-Antlion return",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-cleyra-71891",
      "jegged-cleyra",
      "gamerguides-cleyra",
      "elitegrindlab-cleyra",
      "cavesofnarshe-enemies",
      "cavesofnarshe-cleyra-walkthrough"
    ],
    "formation": [
      {
        "enemyId": "enemy.soldier-a",
        "quantity": 2
      }
    ]
  },
  {
    "id": "encounter.cleyra-assault.entrance-type-b",
    "chapterId": "disc-2.cleyra",
    "location": "Settlement entrance, immediately after the party returns from the Trunk",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-cleyra-71891",
      "jegged-cleyra",
      "gamerguides-cleyra",
      "elitegrindlab-cleyra",
      "cavesofnarshe-enemies",
      "cavesofnarshe-cleyra-walkthrough"
    ],
    "formation": [
      {
        "enemyId": "enemy.type-b",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.cleyra-assault.first-soldiers",
    "chapterId": "disc-2.cleyra",
    "location": "Settlement stairs after returning from Mopli's letter check",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-cleyra-71891",
      "jegged-cleyra",
      "gamerguides-cleyra",
      "elitegrindlab-cleyra",
      "cavesofnarshe-enemies",
      "cavesofnarshe-cleyra-walkthrough"
    ],
    "formation": [
      {
        "enemyId": "enemy.soldier-a",
        "quantity": 3
      }
    ]
  },
  {
    "id": "encounter.cleyra-assault.first-type-b-pair",
    "chapterId": "disc-2.cleyra",
    "location": "Settlement stairs, immediately after the first three-Soldier fight",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-cleyra-71891",
      "jegged-cleyra",
      "gamerguides-cleyra",
      "elitegrindlab-cleyra",
      "cavesofnarshe-enemies",
      "cavesofnarshe-cleyra-walkthrough"
    ],
    "formation": [
      {
        "enemyId": "enemy.type-b",
        "quantity": 2
      }
    ]
  },
  {
    "id": "encounter.cleyra-assault.soldiers-and-type-b",
    "chapterId": "disc-2.cleyra",
    "location": "Upper settlement route after the left evacuation choice",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-cleyra-71891",
      "jegged-cleyra",
      "gamerguides-cleyra",
      "elitegrindlab-cleyra",
      "cavesofnarshe-enemies",
      "cavesofnarshe-cleyra-walkthrough"
    ],
    "formation": [
      {
        "enemyId": "enemy.soldier-a",
        "quantity": 2
      },
      {
        "enemyId": "enemy.type-b",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.cleyra-assault.final-soldiers",
    "chapterId": "disc-2.cleyra",
    "location": "Bridge route after directing residents to cross to the right",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-cleyra-71891",
      "jegged-cleyra",
      "gamerguides-cleyra",
      "elitegrindlab-cleyra",
      "cavesofnarshe-enemies",
      "cavesofnarshe-cleyra-walkthrough"
    ],
    "formation": [
      {
        "enemyId": "enemy.soldier-a",
        "quantity": 3
      }
    ]
  },
  {
    "id": "encounter.cleyra.antlion",
    "chapterId": "disc-2.cleyra",
    "location": "Sandpit beside the settlement entrance after the Cathedral and Inn scenes",
    "sourceIds": [
      "gamefaqs-cleyra-71891",
      "jegged-cleyra",
      "gamerguides-cleyra",
      "elitegrindlab-cleyra",
      "cavesofnarshe-enemies"
    ],
    "formation": [
      {
        "enemyId": "enemy.antlion-cleyra",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.cleyra.beatrix",
    "chapterId": "disc-2.cleyra",
    "location": "Outside the Cathedral after the evacuation and survivor rewards",
    "sourceIds": [
      "gamefaqs-cleyra-71891",
      "jegged-cleyra",
      "gamerguides-cleyra",
      "elitegrindlab-cleyra",
      "cavesofnarshe-enemies"
    ],
    "formation": [
      {
        "enemyId": "enemy.beatrix-cleyra",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.return-to-alexandria.zorn-thorn",
    "chapterId": "disc-2.return-to-alexandria",
    "location": "Northern door at the bottom of the Queen's Room secret passage, after the rotating-platform chests",
    "sourceIds": [
      "gamefaqs-return-to-alexandria-71891",
      "jegged-return-to-alexandria-castle",
      "gamerguides-alexandria-castle-2"
    ],
    "formation": [
      {
        "enemyId": "enemy.zorn",
        "quantity": 1
      },
      {
        "enemyId": "enemy.thorn",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.return-to-alexandria.beatrix",
    "chapterId": "disc-2.return-to-alexandria",
    "location": "Upper circular path after Mosh's Chapel letter and before the party split",
    "sourceIds": [
      "gamefaqs-return-to-alexandria-71891",
      "jegged-return-to-alexandria-castle",
      "gamerguides-alexandria-castle-2",
      "elitegrindlab-missables"
    ],
    "formation": [
      {
        "enemyId": "enemy.beatrix-alexandria",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.return-to-alexandria.ralvuimago",
    "chapterId": "disc-2.return-to-alexandria",
    "location": "Gargan Roo return ride from Alexandria toward Pinnacle Rocks",
    "sourceIds": [
      "gamefaqs-return-to-alexandria-71891",
      "jegged-return-to-alexandria-castle",
      "gamerguides-alexandria-castle-2",
      "elitegrindlab-gargan-roo",
      "cavesofnarshe-enemies",
      "rpgclassics-bestiary-n-s"
    ],
    "formation": [
      {
        "enemyId": "enemy.ralvuimago",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.tantarian.disc-2-library",
    "chapterId": "disc-2.return-to-alexandria",
    "location": "Alexandria Castle's left library during the 30-minute rescue sequence",
    "sourceIds": [
      "gamefaqs-return-to-alexandria-71891",
      "gamerguides-alexandria-castle-2",
      "jegged-return-to-alexandria-castle"
    ],
    "formation": [
      {
        "enemyId": "enemy.tantarian",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.tantarian.disc-3-library",
    "chapterId": "disc-3.trouble-on-the-home-front",
    "location": "Alexandria Castle's left library before following Dagger to the altar",
    "sourceIds": [
      "gamefaqs-return-to-alexandria-71891",
      "gamefaqs-trouble-on-home-front-71891",
      "jegged-return-to-alexandria-castle",
      "jegged-trouble-on-home-front",
      "gamerguides-alexandria-castle-2",
      "rpgclassics-bestiary-t-z",
      "cavesofnarshe-tantarian"
    ],
    "formation": [
      {
        "enemyId": "enemy.tantarian",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.nolrich-heights.world-map-pool",
    "chapterId": "disc-1.ice-cavern",
    "location": "Mist Continent world map around Dali",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-ice-cavern-71891",
      "jegged-ice-cavern",
      "gamefaqs-abilities-71891"
    ],
    "formation": [
      {
        "enemyId": "enemy.carve-spider",
        "quantity": null
      },
      {
        "enemyId": "enemy.mu",
        "quantity": null
      },
      {
        "enemyId": "enemy.python",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.nolrich-heights.friendly-mu",
    "chapterId": "disc-1.ice-cavern",
    "location": "Mist Continent world map near the Ice Cavern and Dali route",
    "sourceIds": [
      "gamefaqs-monster-list-20490",
      "gamefaqs-friendly-creatures-71891",
      "gamefaqs-walkthrough-71891",
      "flactem-friendly-monsters",
      "jegged-friendly-monsters"
    ],
    "formation": [
      {
        "enemyId": "enemy.friendly-mu",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.dali-underground.random-pool",
    "chapterId": "disc-1.village-of-dali",
    "location": "Underground factory after opening the rear door",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-dali-71891",
      "jegged-dali",
      "gamerguides-dali",
      "cavesofnarshe-dali-walkthrough",
      "elitegrindlab-dali",
      "gamefaqs-abilities-71891",
      "ffwiki-skeleton"
    ],
    "formation": [
      {
        "enemyId": "enemy.ghost",
        "quantity": null
      },
      {
        "enemyId": "enemy.vice",
        "quantity": null
      },
      {
        "enemyId": "enemy.skeleton",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.dali.black-waltz-2",
    "chapterId": "disc-1.village-of-dali",
    "location": "Dali story sequence; the reported field location is disputed",
    "sourceIds": [
      "gamefaqs-dali-71891",
      "gamefaqs-dali-79143",
      "jegged-dali",
      "gamerguides-dali",
      "elitegrindlab-dali",
      "cavesofnarshe-dali-enemies",
      "ffwiki-black-waltz-2",
      "opatil-steal-list"
    ],
    "formation": [
      {
        "enemyId": "enemy.black-waltz-2",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.cargo-ship.black-waltz-3",
    "chapterId": "disc-1.cargo-ship",
    "location": "Cargo Ship deck after the cockpit scenes",
    "sourceIds": [
      "gamefaqs-cargo-ship-71891",
      "jegged-cargo-ship",
      "rpgclassics-bestiary-a-c",
      "rpgclassics-cargo-ship-walkthrough",
      "cavesofnarshe-cargo-ship",
      "elitegrindlab-cargo-ship"
    ],
    "formation": [
      {
        "enemyId": "enemy.black-waltz-3-cargo-ship",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.treno.griffin-challenge",
    "chapterId": "disc-2.treno",
    "location": "Basement arena beneath Treno's Knight's House/Weapon Shop, first visit",
    "sourceIds": [
      "gamefaqs-treno-71891",
      "gamefaqs-weapon-shop-monsters-71891",
      "jegged-treno",
      "elitegrindlab-treno",
      "rpgclassics-treno-monsters",
      "gamefaqs-enemy-list-71891",
      "ffwiki-griffin"
    ],
    "formation": [
      {
        "enemyId": "enemy.griffin-treno-arena",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.treno.amdusias-challenge",
    "chapterId": "disc-3.aerial-exploration",
    "location": "Treno Weapon Shop after Mount Gulug, Disc III",
    "sourceIds": [
      "gamefaqs-weapon-shop-monsters-71891",
      "gamefaqs-aerial-exploration-71891",
      "gamefaqs-shops-71891",
      "rpgclassics-synthesis",
      "gamefaqs-preparing-to-leave-71891",
      "elitegrindlab-treno",
      "ffwiki-amdusias"
    ],
    "formation": [
      {
        "enemyId": "enemy.amdusias-treno-arena",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.treno.catoblepas-challenge",
    "chapterId": "disc-3.card-tournament",
    "location": "Knight's House beneath Treno's Weapon Shop during the Disc III card tournament",
    "sourceIds": [
      "gamefaqs-card-tournament-71891",
      "gamefaqs-weapon-shop-monsters-71891",
      "elitegrindlab-treno-tournament",
      "elitegrindlab-treno",
      "flactem-disc-3-treno",
      "rpgclassics-treno-monsters",
      "gamefaqs-enemy-list-71891",
      "ffwiki-catoblepas"
    ],
    "formation": [
      {
        "enemyId": "enemy.catoblepas-treno-arena",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.treno.behemoth-challenge",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Treno Weapon Shop after the Shimmering Island transition, Disc IV",
    "sourceIds": [
      "gamefaqs-return-to-gaia-71891",
      "gamefaqs-weapon-shop-monsters-71891",
      "rpgclassics-treno-monsters",
      "elitegrindlab-treno",
      "ffwiki-behemoth"
    ],
    "formation": [
      {
        "enemyId": "enemy.behemoth-treno-arena",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.summit-station.black-waltz-3-rematch",
    "chapterId": "disc-2.journey-to-treno",
    "location": "Cable car between Summit Station and Alexandria Station",
    "sourceIds": [
      "gamefaqs-journey-to-treno-71891",
      "jegged-summit-station",
      "gamerguides-summit-station",
      "strategywiki-summit-station",
      "elitegrindlab-south-gate"
    ],
    "formation": [
      {
        "enemyId": "enemy.black-waltz-3-rematch",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.bentini-heights.world-map-pool",
    "chapterId": "disc-2.journey-to-treno",
    "location": "Mist Continent world map around Treno, beyond South Gate",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-journey-to-treno-71891",
      "jegged-summit-station",
      "gamerguides-summit-station"
    ],
    "formation": [
      {
        "enemyId": "enemy.carve-spider",
        "quantity": null
      },
      {
        "enemyId": "enemy.mu",
        "quantity": null
      },
      {
        "enemyId": "enemy.ladybird",
        "quantity": null
      },
      {
        "enemyId": "enemy.mandragora",
        "quantity": null
      },
      {
        "enemyId": "enemy.trick-sparrow",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.bentini-heights.friendly-ghost",
    "chapterId": "disc-2.journey-to-treno",
    "location": "Mist Continent world map near Treno",
    "sourceIds": [
      "gamefaqs-monster-list-20490",
      "gamefaqs-friendly-creatures-71891",
      "gamefaqs-journey-to-treno-71891",
      "gamerguides-summit-station",
      "flactem-friendly-monsters",
      "jegged-friendly-monsters"
    ],
    "formation": [
      {
        "enemyId": "enemy.friendly-ghost",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.gargan-roo.random-pool",
    "chapterId": "disc-2.journey-to-cleyra",
    "location": "Gargan Roo tunnel",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-treno-71891",
      "jegged-gargan-roo",
      "elitegrindlab-gargan-roo",
      "rpgclassics-gargan-roo",
      "gamerguides-gargan-roo"
    ],
    "formation": [
      {
        "enemyId": "enemy.crawler",
        "quantity": null
      },
      {
        "enemyId": "enemy.dragonfly",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.gargan-roo.ralvurahva",
    "chapterId": "disc-2.journey-to-cleyra",
    "location": "Outbound Gargant ride from Gargan Roo toward Alexandria",
    "sourceIds": [
      "gamefaqs-treno-71891",
      "jegged-gargan-roo",
      "elitegrindlab-gargan-roo",
      "rpgclassics-gargan-roo",
      "gamerguides-gargan-roo"
    ],
    "formation": [
      {
        "enemyId": "enemy.ralvurahva",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.lindblum-plateau.mountain-pool",
    "chapterId": "disc-1.exploring-lindblum-kingdom",
    "location": "Mountain terrain on Lindblum Plateau",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-exploring-lindblum-71891",
      "cavesofnarshe-lindblum-walkthrough",
      "ffwiki-lindblum"
    ],
    "formation": [
      {
        "enemyId": "enemy.carve-spider",
        "quantity": null
      },
      {
        "enemyId": "enemy.axe-beak",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.lindblum-plateau.forest-pool",
    "chapterId": "disc-1.exploring-lindblum-kingdom",
    "location": "Forests on Lindblum Plateau",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-exploring-lindblum-71891",
      "cavesofnarshe-lindblum-walkthrough",
      "ffwiki-lindblum"
    ],
    "formation": [
      {
        "enemyId": "enemy.carve-spider",
        "quantity": null
      },
      {
        "enemyId": "enemy.axe-beak",
        "quantity": null
      },
      {
        "enemyId": "enemy.bomb",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.lindblum.festival-random-pool",
    "chapterId": "disc-1.lindblum",
    "location": "Business, Theater, and Industrial Districts during the 12-minute Festival",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-hunt-minigame-71891",
      "cavesofnarshe-hunt-enemies",
      "cavesofnarshe-hunt-walkthrough"
    ],
    "formation": [
      {
        "enemyId": "enemy.fang-b",
        "quantity": null
      },
      {
        "enemyId": "enemy.mu-b",
        "quantity": null
      },
      {
        "enemyId": "enemy.trick-sparrow-hunt",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.lindblum.festival-zaghnol",
    "chapterId": "disc-1.lindblum",
    "location": "Business District shop plaza when about 4:30 remains on the Festival timer",
    "sourceIds": [
      "gamefaqs-hunt-minigame-71891",
      "gamefaqs-lindblum-71891",
      "jegged-lindblum",
      "gamerguides-lindblum",
      "cavesofnarshe-hunt-enemies",
      "cavesofnarshe-hunt-walkthrough"
    ],
    "formation": [
      {
        "enemyId": "enemy.zaghnol-hunt",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.gunitas-basin.world-map-pool",
    "chapterId": "disc-1.village-of-dali",
    "location": "Gunitas Basin around the route between Dali and Lindblum",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-evil-forest-71891",
      "jegged-evil-forest"
    ],
    "formation": [
      {
        "enemyId": "enemy.goblin",
        "quantity": null
      },
      {
        "enemyId": "enemy.mu",
        "quantity": null
      },
      {
        "enemyId": "enemy.python",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.lindblum-area.lowlands-pool",
    "chapterId": "disc-1.exploring-lindblum-kingdom",
    "location": "Plains around Dragon's Gate and Chocobo Forest below Lindblum",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "cavesofnarshe-enemies",
      "cavesofnarshe-lindblum-walkthrough",
      "gamefaqs-exploring-lindblum-71891",
      "gamefaqs-abilities-71891"
    ],
    "formation": [
      {
        "enemyId": "enemy.clipper",
        "quantity": null
      },
      {
        "enemyId": "enemy.hedgehog-pie",
        "quantity": null
      },
      {
        "enemyId": "enemy.ironite",
        "quantity": null
      },
      {
        "enemyId": "enemy.ladybird",
        "quantity": null
      },
      {
        "enemyId": "enemy.mandragora",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.vice",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.qus-marsh.disc-1-interior-pool",
    "chapterId": "disc-1.exploring-lindblum-kingdom",
    "location": "Water and reeds inside the Mist Continent Qu's Marsh",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "cavesofnarshe-enemies",
      "cavesofnarshe-lindblum-walkthrough",
      "gamefaqs-exploring-lindblum-71891",
      "elitegrindlab-qus-marsh",
      "gamefaqs-abilities-71891"
    ],
    "formation": [
      {
        "enemyId": "enemy.axolotl",
        "quantity": null
      },
      {
        "enemyId": "enemy.gigan-toad-a",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.qus-marsh.outer-continent-disc-ii-pool",
    "chapterId": "disc-2.journey-to-outer-continent",
    "location": "The second Qu's Marsh on the Outer Continent, reached after the Fossil Roo exit",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-journey-to-outer-continent-71891",
      "gamefaqs-outer-continent-71891",
      "elitegrindlab-qus-marsh",
      "flactem-disc-2-fossil-roo-outer-continent",
      "gamefaqs-abilities-71891"
    ],
    "formation": [
      {
        "enemyId": "enemy.sahagin",
        "quantity": null
      },
      {
        "enemyId": "enemy.gigan-toad-b",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.qus-marsh.quale-99-frogs",
    "chapterId": "disc-4.return-to-gaia",
    "location": "At whichever of the four Qu's Marsh ponds contains Quina's 99th frog",
    "sourceIds": [
      "gamefaqs-frog-catching-71891",
      "elitegrindlab-qus-marsh",
      "rpgclassics-bestiary-n-s"
    ],
    "formation": [
      {
        "enemyId": "enemy.quale",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.outer-continent.dirt-pool",
    "chapterId": "disc-2.outer-continent",
    "location": "Dirt at Donna Plains, Dyshnose Shores, Gegalrich Shores, and Kognish Shores",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.cactuar",
        "quantity": null
      },
      {
        "enemyId": "enemy.goblin-mage",
        "quantity": null
      },
      {
        "enemyId": "enemy.griffin",
        "quantity": null
      },
      {
        "enemyId": "enemy.zaghnol-b",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.outer-continent.grass-pool",
    "chapterId": "disc-2.outer-continent",
    "location": "Grass at Donna Plains and Gegalrich Shores",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.goblin-mage",
        "quantity": null
      },
      {
        "enemyId": "enemy.griffin",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-ladybird",
        "quantity": null
      },
      {
        "enemyId": "enemy.zaghnol-b",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.outer-continent.marsh-pool",
    "chapterId": "disc-2.outer-continent",
    "location": "Marsh terrain at Donna Plains",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.griffin",
        "quantity": null
      },
      {
        "enemyId": "enemy.zaghnol-b",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.outer-continent.forest-pool",
    "chapterId": "disc-2.outer-continent",
    "location": "Forest terrain at Donna Plains, Dyshnose Shores, and Kognish Shores",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.griffin",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-ladybird",
        "quantity": null
      },
      {
        "enemyId": "enemy.zaghnol-b",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.outer-continent.beach-pool",
    "chapterId": "disc-2.outer-continent",
    "location": "Beaches at Dyshnose Shores, Gegalrich Shores, and Kognish Shores",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.griffin",
        "quantity": null
      },
      {
        "enemyId": "enemy.zaghnol-b",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.outer-continent.disc-2-3-beach-pool",
    "chapterId": "disc-2.outer-continent",
    "location": "Beach terrain at Falstead Coast, Shengalasta Shores, and Commure Shores",
    "sourceIds": [
      "gamefaqs-monster-list-20490",
      "rpgclassics-bestiary-c-g",
      "rpgclassics-bestiary-t-z"
    ],
    "formation": [
      {
        "enemyId": "enemy.gigan-octopus",
        "quantity": null
      },
      {
        "enemyId": "enemy.whale-zombie",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.magdalene-forest.outer-forest-pool",
    "chapterId": "disc-2.magdalene-forest",
    "location": "Forest terrain outside the Dead Forest field area",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.griffin",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-ladybird",
        "quantity": null
      },
      {
        "enemyId": "enemy.zaghnol-b",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.forgotten-continent.yuanshao-peninsula-dirt-pool",
    "chapterId": "disc-3.forgotten-continent",
    "location": "Dirt terrain on Yuanshao Peninsula",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.armstrong",
        "quantity": null
      },
      {
        "enemyId": "enemy.catoblepas",
        "quantity": null
      },
      {
        "enemyId": "enemy.jabberwock",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.forgotten-continent.yuanshao-peninsula-mountain-pool",
    "chapterId": "disc-3.forgotten-continent",
    "location": "Mountain terrain on Yuanshao Peninsula",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.armstrong",
        "quantity": null
      },
      {
        "enemyId": "enemy.catoblepas",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.forgotten-continent.yuanshao-peninsula-grass-pool",
    "chapterId": "disc-3.forgotten-continent",
    "location": "Grass terrain on Yuanshao Peninsula",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.armstrong",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.forgotten-continent.yuanshao-peninsula-forest-pool",
    "chapterId": "disc-3.forgotten-continent",
    "location": "Forest terrain on Yuanshao Peninsula",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.armstrong",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.forgotten-continent.hadris-basin-dirt-pool",
    "chapterId": "disc-3.forgotten-continent",
    "location": "Dirt terrain in Hadris Basin",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.armstrong",
        "quantity": null
      },
      {
        "enemyId": "enemy.catoblepas",
        "quantity": null
      },
      {
        "enemyId": "enemy.jabberwock",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.forgotten-continent.hadris-basin-grass-pool",
    "chapterId": "disc-3.forgotten-continent",
    "location": "Grass terrain in Hadris Basin",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.armstrong",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.forgotten-continent.pilkiras-island-dirt-pool",
    "chapterId": "disc-3.forgotten-continent",
    "location": "Dirt terrain on Pilkiras Island",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.armstrong",
        "quantity": null
      },
      {
        "enemyId": "enemy.cactuar",
        "quantity": null
      },
      {
        "enemyId": "enemy.catoblepas",
        "quantity": null
      },
      {
        "enemyId": "enemy.jabberwock",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.forgotten-continent.pilkiras-island-mountain-pool",
    "chapterId": "disc-3.forgotten-continent",
    "location": "Mountain terrain on Pilkiras Island",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.armstrong",
        "quantity": null
      },
      {
        "enemyId": "enemy.catoblepas",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.forgotten-continent.pilkiras-island-forest-pool",
    "chapterId": "disc-3.forgotten-continent",
    "location": "Forest terrain on Pilkiras Island",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.armstrong",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-jabberwock",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.forgotten-continent.gusty-valley-dirt-pool",
    "chapterId": "disc-3.forgotten-continent",
    "location": "Dirt terrain in Gusty Valley",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.armstrong",
        "quantity": null
      },
      {
        "enemyId": "enemy.catoblepas",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.forgotten-continent.gusty-valley-sunrise-dirt-pool",
    "chapterId": "disc-3.forgotten-continent",
    "location": "The Sunrise-labeled dirt terrain in Gusty Valley",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.armstrong",
        "quantity": null
      },
      {
        "enemyId": "enemy.cactuar",
        "quantity": null
      },
      {
        "enemyId": "enemy.catoblepas",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.forgotten-continent.gusty-valley-mountain-pool",
    "chapterId": "disc-3.forgotten-continent",
    "location": "Mountain terrain in Gusty Valley",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.armstrong",
        "quantity": null
      },
      {
        "enemyId": "enemy.catoblepas",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.forgotten-continent.gusty-valley-grass-pool",
    "chapterId": "disc-3.forgotten-continent",
    "location": "Grass terrain in Gusty Valley",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.armstrong",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.forgotten-continent.gusty-valley-forest-pool",
    "chapterId": "disc-3.forgotten-continent",
    "location": "Forest terrain in Gusty Valley",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.armstrong",
        "quantity": null
      },
      {
        "enemyId": "enemy.zaghnol-b",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.forgotten-continent.blairsurpass-dirt-pool",
    "chapterId": "disc-3.forgotten-continent",
    "location": "Dirt terrain on Blairsurpass Plains",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.armstrong",
        "quantity": null
      },
      {
        "enemyId": "enemy.cactuar",
        "quantity": null
      },
      {
        "enemyId": "enemy.catoblepas",
        "quantity": null
      },
      {
        "enemyId": "enemy.jabberwock",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.forgotten-continent.blairsurpass-mountain-pool",
    "chapterId": "disc-3.forgotten-continent",
    "location": "Mountain terrain on Blairsurpass Plains",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.armstrong",
        "quantity": null
      },
      {
        "enemyId": "enemy.catoblepas",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.forgotten-continent.blairsurpass-grass-pool",
    "chapterId": "disc-3.forgotten-continent",
    "location": "Grass terrain on Blairsurpass Plains",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.armstrong",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.forgotten-continent.blairsurpass-forest-pool",
    "chapterId": "disc-3.forgotten-continent",
    "location": "Forest terrain on Blairsurpass Plains",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.armstrong",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-jabberwock",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.forgotten-continent.blairsurpass-marsh-pool",
    "chapterId": "disc-3.forgotten-continent",
    "location": "Marsh terrain on Blairsurpass Plains, outside Qu's Marsh",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.adamantoise",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.forgotten-continent.seaways-dirt-pool",
    "chapterId": "disc-3.forgotten-continent",
    "location": "Dirt terrain in Seaways Canyon",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.armstrong",
        "quantity": null
      },
      {
        "enemyId": "enemy.cactuar",
        "quantity": null
      },
      {
        "enemyId": "enemy.catoblepas",
        "quantity": null
      },
      {
        "enemyId": "enemy.jabberwock",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.forgotten-continent.seaways-sunrise-dirt-pool",
    "chapterId": "disc-3.forgotten-continent",
    "location": "The Sunrise-labeled dirt terrain in Seaways Canyon",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.adamantoise",
        "quantity": null
      },
      {
        "enemyId": "enemy.armstrong",
        "quantity": null
      },
      {
        "enemyId": "enemy.cactuar",
        "quantity": null
      },
      {
        "enemyId": "enemy.catoblepas",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.forgotten-continent.seaways-mountain-pool",
    "chapterId": "disc-3.forgotten-continent",
    "location": "Mountain terrain in Seaways Canyon",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.armstrong",
        "quantity": null
      },
      {
        "enemyId": "enemy.catoblepas",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.forgotten-continent.seaways-grass-pool",
    "chapterId": "disc-3.forgotten-continent",
    "location": "Grass terrain in Seaways Canyon",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.armstrong",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.forgotten-continent.seaways-sunrise-grass-pool",
    "chapterId": "disc-3.forgotten-continent",
    "location": "The Sunrise-labeled grass terrain in Seaways Canyon",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.armstrong",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-jabberwock",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.forgotten-continent.seaways-forest-pool",
    "chapterId": "disc-3.forgotten-continent",
    "location": "Forest terrain in Seaways Canyon",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.armstrong",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-jabberwock",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.oeilvert.ark",
    "chapterId": "disc-3.forgotten-continent",
    "location": "Oeilvert's Gulug Stone elevator, when the party attempts to take the stone",
    "sourceIds": [
      "gamefaqs-forgotten-continent-71891",
      "jegged-oeilvert",
      "gamefaqs-enemy-list-71891"
    ],
    "formation": [
      {
        "enemyId": "enemy.ark",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.conde-petie-mountain-path.random-pool",
    "chapterId": "disc-2.conde-petie-mountain-path",
    "location": "Mountain Path screens before and after the Hilgigars fork",
    "sourceIds": [
      "gamefaqs-conde-petie-mountain-path-71891",
      "gamefaqs-enemy-list-71891"
    ],
    "formation": [
      {
        "enemyId": "enemy.gnoll",
        "quantity": null
      },
      {
        "enemyId": "enemy.ochu",
        "quantity": null
      },
      {
        "enemyId": "enemy.troll",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.conde-petie-mountain-path.hilgigars",
    "chapterId": "disc-2.conde-petie-mountain-path",
    "location": "Upper root path west of Suzuna and Stiltzkin",
    "sourceIds": [
      "gamefaqs-conde-petie-mountain-path-71891",
      "jegged-conde-petie-mountain-path",
      "gamerguides-conde-petie-mountain-path"
    ],
    "formation": [
      {
        "enemyId": "enemy.hilgigars",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.conde-petie-mountain-path.lucid-plains-pool",
    "chapterId": "disc-2.conde-petie-mountain-path",
    "location": "World-map grass and forest approach between the Mountain Path exit and Madain Sari",
    "sourceIds": [
      "gamefaqs-conde-petie-mountain-path-71891",
      "gamefaqs-monster-list-20490",
      "gamefaqs-enemy-list-71891"
    ],
    "formation": [
      {
        "enemyId": "enemy.blazer-beetle",
        "quantity": null
      },
      {
        "enemyId": "enemy.goblin-mage",
        "quantity": null
      },
      {
        "enemyId": "enemy.troll",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.conde-petie-mountain-path.friendly-yeti",
    "chapterId": "disc-2.conde-petie-mountain-path",
    "location": "Forest terrain on Lucid Plains",
    "sourceIds": [
      "gamefaqs-monster-list-20490",
      "gamefaqs-conde-petie-mountain-path-71891",
      "jegged-conde-petie-mountain-path",
      "gamefaqs-friendly-creatures-71891",
      "jegged-friendly-monsters"
    ],
    "formation": [
      {
        "enemyId": "enemy.friendly-yeti",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.journey-to-iifa-tree.pualei-plains-pool",
    "chapterId": "disc-2.journey-to-iifa-tree",
    "location": "World-map grass and forest terrain between the Mountain Path exit and Iifa Tree",
    "sourceIds": [
      "gamefaqs-journey-to-iifa-tree-71891",
      "gamefaqs-conde-petie-mountain-path-71891",
      "gamefaqs-enemy-list-71891",
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.blazer-beetle",
        "quantity": null
      },
      {
        "enemyId": "enemy.goblin-mage",
        "quantity": null
      },
      {
        "enemyId": "enemy.troll",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.journey-to-iifa-tree.friendly-nymph",
    "chapterId": "disc-2.journey-to-iifa-tree",
    "location": "Forest terrain beside the Mountain Path exit on Pualei Plains",
    "sourceIds": [
      "gamefaqs-journey-to-iifa-tree-71891",
      "gamefaqs-friendly-creatures-71891",
      "jegged-friendly-monsters"
    ],
    "formation": [
      {
        "enemyId": "enemy.friendly-nymph",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.madain-sari.banyano-shores-pool",
    "chapterId": "disc-2.madain-sari",
    "location": "World map — Banyano Shores near Madain Sari",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "rpgclassics-bestiary-a-c"
    ],
    "formation": [
      {
        "enemyId": "enemy.blazer-beetle",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.picking-up-trail.kiera-desert-sand-pool",
    "chapterId": "disc-3.picking-up-the-trail",
    "location": "Kiera Desert world map — sand terrain outside the four sinkholes",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-picking-up-trail-71891",
      "gamefaqs-monster-list-20490",
      "rpgclassics-bestiary-a-c",
      "gamefaqs-abilities-71891"
    ],
    "formation": [
      {
        "enemyId": "enemy.antlion-kiera-desert",
        "quantity": null
      },
      {
        "enemyId": "enemy.land-worm",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.picking-up-trail.antlion-wrong-sandpit",
    "chapterId": "disc-3.picking-up-the-trail",
    "location": "Kiera Desert — a sinkhole with sand rising from it",
    "sourceIds": [
      "gamefaqs-picking-up-trail-71891",
      "gamefaqs-enemy-list-71891",
      "rpgclassics-bestiary-a-c"
    ],
    "formation": [
      {
        "enemyId": "enemy.antlion-kiera-desert",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.desert-palace.random-pool",
    "chapterId": "disc-3.desert-palace",
    "location": "Cid's dock area and the Desert Palace chambers",
    "sourceIds": [
      "gamefaqs-desert-palace-71891",
      "jegged-returning-desert-palace",
      "gamefaqs-enemy-list-71891",
      "gamefaqs-monster-list-20490",
      "gamefaqs-abilities-71891"
    ],
    "formation": [
      {
        "enemyId": "enemy.drakan",
        "quantity": null
      },
      {
        "enemyId": "enemy.grimlock",
        "quantity": null
      },
      {
        "enemyId": "enemy.ogre",
        "quantity": null
      },
      {
        "enemyId": "enemy.torama",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.desert-palace.valia-pira",
    "chapterId": "disc-3.desert-palace",
    "location": "Upper Shadow Chamber after the final candle is lit",
    "sourceIds": [
      "gamefaqs-desert-palace-71891",
      "jegged-returning-desert-palace",
      "flactem-desert-palace",
      "elitegrindlab-desert-palace",
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.valia-pira",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.ipsens-castle.initial-area-pool",
    "chapterId": "disc-3.ipsens-castle",
    "location": "Castle entrance and Kumool's room",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-ipsens-castle-71891",
      "jegged-ipsens-castle",
      "flactem-ipsens-castle"
    ],
    "formation": [
      {
        "enemyId": "enemy.agares",
        "quantity": null
      },
      {
        "enemyId": "enemy.cerberus",
        "quantity": null
      },
      {
        "enemyId": "enemy.gargoyle",
        "quantity": null
      },
      {
        "enemyId": "enemy.veteran",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.ipsens-castle.stairwell-lift-pool",
    "chapterId": "disc-3.ipsens-castle",
    "location": "Ladder routes, fresco room, and lift approach",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-ipsens-castle-71891",
      "jegged-ipsens-castle",
      "flactem-ipsens-castle"
    ],
    "formation": [
      {
        "enemyId": "enemy.agares",
        "quantity": null
      },
      {
        "enemyId": "enemy.cerberus",
        "quantity": null
      },
      {
        "enemyId": "enemy.gargoyle",
        "quantity": null
      },
      {
        "enemyId": "enemy.tonberry",
        "quantity": null
      },
      {
        "enemyId": "enemy.veteran",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.ipsens-castle.mural-room-pool",
    "chapterId": "disc-3.ipsens-castle",
    "location": "Mural room before and after the Taharka fight",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-ipsens-castle-71891",
      "jegged-ipsens-castle",
      "flactem-ipsens-castle"
    ],
    "formation": [
      {
        "enemyId": "enemy.agares",
        "quantity": null
      },
      {
        "enemyId": "enemy.gargoyle",
        "quantity": null
      },
      {
        "enemyId": "enemy.tonberry",
        "quantity": null
      },
      {
        "enemyId": "enemy.veteran",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.ipsens-castle.treasure-hunting-pool",
    "chapterId": "disc-3.ipsens-castle",
    "location": "Trapdoor, upper lift, and chandelier treasure rooms",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-ipsens-castle-71891",
      "jegged-ipsens-castle",
      "flactem-ipsens-castle"
    ],
    "formation": [
      {
        "enemyId": "enemy.agares",
        "quantity": null
      },
      {
        "enemyId": "enemy.cerberus",
        "quantity": null
      },
      {
        "enemyId": "enemy.gargoyle",
        "quantity": null
      },
      {
        "enemyId": "enemy.tonberry",
        "quantity": null
      },
      {
        "enemyId": "enemy.veteran",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.ipsens-castle.taharka",
    "chapterId": "disc-3.ipsens-castle",
    "location": "Mural room when attempting to leave after collecting the four mirrors",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-ipsens-castle-71891",
      "jegged-ipsens-castle",
      "flactem-ipsens-castle",
      "elitegrindlab-ipsens-castle",
      "gamefaqs-abilities-71891",
      "rpgclassics-bestiary-t-z"
    ],
    "formation": [
      {
        "enemyId": "enemy.taharka",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.breaking-the-seal.earth-guardian",
    "chapterId": "disc-3.breaking-the-seal",
    "location": "Earth Shrine altar, after placing the mirror",
    "sourceIds": [
      "gamefaqs-breaking-the-seal-71891",
      "jegged-four-shrines-terra",
      "cavesofnarshe-earth-guardian",
      "rpgclassics-disc-3-walkthrough"
    ],
    "formation": [
      {
        "enemyId": "enemy.earth-guardian",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.pinnacle-rocks.random-pool",
    "chapterId": "disc-2.pinnacle-rocks",
    "location": "Forest paths and crash-site screens at Pinnacle Rocks",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-pinnacle-rocks-71891",
      "jegged-pinnacle-rocks",
      "cavesofnarshe-pinnacle-rocks",
      "cavesofnarshe-enemies",
      "gamefaqs-item-locations-54996",
      "elitegrindlab-pinnacle-rocks",
      "gamefaqs-abilities-71891",
      "rpgclassics-bestiary-n-s",
      "opatil-steal-list",
      "opatil-drop-list"
    ],
    "formation": [
      {
        "enemyId": "enemy.sand-scorpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.seeker-bat",
        "quantity": null
      },
      {
        "enemyId": "enemy.zaghnol-b",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.fossil-roo.random-pool",
    "chapterId": "disc-2.journey-to-outer-continent",
    "location": "Cavern paths throughout Fossil Roo; the reviewed sources do not separate enemy pools by tunnel",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-journey-to-outer-continent-71891",
      "jegged-fossil-roo",
      "gamerguides-fossil-roo",
      "rpgclassics-fossil-roo",
      "elitegrindlab-fossil-roo",
      "gamefaqs-abilities-71891"
    ],
    "formation": [
      {
        "enemyId": "enemy.abomination",
        "quantity": null
      },
      {
        "enemyId": "enemy.feather-circle",
        "quantity": null
      },
      {
        "enemyId": "enemy.griffin",
        "quantity": null
      },
      {
        "enemyId": "enemy.seeker-bat",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.fossil-roo.lani",
    "chapterId": "disc-2.journey-to-outer-continent",
    "location": "Fossil Roo entrance, immediately after the Armodullahan chase",
    "sourceIds": [
      "gamefaqs-journey-to-outer-continent-71891",
      "jegged-fossil-roo",
      "gamerguides-fossil-roo",
      "rpgclassics-fossil-roo",
      "elitegrindlab-fossil-roo",
      "gamefaqs-boss-guide-31490"
    ],
    "formation": [
      {
        "enemyId": "enemy.lani",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.lanar-island.qus-marsh.anemone-opportunity",
    "chapterId": "disc-3.on-the-high-seas",
    "location": "Inside Qu’s Marsh on Lanar Island, Forgotten Continent",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-item-locations-54996",
      "gamefaqs-on-the-high-seas-71891",
      "jegged-blue-narciss",
      "gamerguides-side-questing-2",
      "elitegrindlab-qus-marsh",
      "gamefaqs-abilities-71891"
    ],
    "formation": [
      {
        "enemyId": "enemy.anemone",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.on-the-high-seas.gimme-cat-island-grass",
    "chapterId": "disc-3.on-the-high-seas",
    "location": "Grassland broadly reported near Lanar Island and the Salvage Archipelago",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-on-the-high-seas-71891",
      "rpgclassics-bestiary-c-g",
      "gamefaqs-abilities-71891",
      "opatil-steal-list",
      "opatil-drop-list"
    ],
    "formation": [
      {
        "enemyId": "enemy.gimme-cat",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.blairsurpass.qus-marsh.anemone-opportunity",
    "chapterId": "disc-3.forgotten-continent",
    "location": "Inside Qu’s Marsh on Blairsurpass Plains, Forgotten Continent",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-item-locations-54996",
      "gamefaqs-forgotten-continent-71891",
      "gamefaqs-qus-marsh-60521",
      "gamefaqs-frog-catching-71891",
      "gamefaqs-abilities-71891",
      "rpgclassics-disc-3-walkthrough"
    ],
    "formation": [
      {
        "enemyId": "enemy.anemone",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-1-2.gunitas-basin",
    "chapterId": "disc-1.village-of-dali",
    "location": "Gunitas Basin — grass and forest terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.goblin",
        "quantity": null
      },
      {
        "enemyId": "enemy.mu",
        "quantity": null
      },
      {
        "enemyId": "enemy.python",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-1-2.melda-plains",
    "chapterId": "disc-1.village-of-dali",
    "location": "Melda Plains — grass terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.goblin",
        "quantity": null
      },
      {
        "enemyId": "enemy.mu",
        "quantity": null
      },
      {
        "enemyId": "enemy.python",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-1-2.nolrich-heights",
    "chapterId": "disc-1.ice-cavern",
    "location": "Nolrich Heights — mountain and forest terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.carve-spider",
        "quantity": null
      },
      {
        "enemyId": "enemy.python",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-mu",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-1-2.lindblum-plateau",
    "chapterId": "disc-1.exploring-lindblum-kingdom",
    "location": "Lindblum Plateau — mountain and forest terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.axe-beak",
        "quantity": null
      },
      {
        "enemyId": "enemy.carve-spider",
        "quantity": null
      },
      {
        "enemyId": "enemy.bomb",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-1-2.eunorus-plains",
    "chapterId": "disc-1.journey-to-burmecia",
    "location": "Eunorus Plains — grass and forest terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.hedgehog-pie",
        "quantity": null
      },
      {
        "enemyId": "enemy.ladybird",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.vice",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-1-2.tuhandra-shores",
    "chapterId": "disc-1.journey-to-burmecia",
    "location": "Tuhandra Shores — beach and grass terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.hedgehog-pie",
        "quantity": null
      },
      {
        "enemyId": "enemy.ladybird",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.vice",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-1-2.lachenta-wetlands",
    "chapterId": "disc-1.journey-to-burmecia",
    "location": "Lachenta Wetlands — marsh terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.clipper",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-1-2.nomarania-beach",
    "chapterId": "disc-1.journey-to-burmecia",
    "location": "Nomarania Beach — beach and grass terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.hedgehog-pie",
        "quantity": null
      },
      {
        "enemyId": "enemy.ladybird",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.vice",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-1-2.king-ed-plains",
    "chapterId": "disc-1.journey-to-burmecia",
    "location": "King Ed Plains — grass and forest terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.ironite",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.vice",
        "quantity": null
      },
      {
        "enemyId": "enemy.mandragora",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-1-2.metalark-shores",
    "chapterId": "disc-1.journey-to-burmecia",
    "location": "Metalark Shores — beach and grass terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.ironite",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.vice",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-1-2.makiki-beach",
    "chapterId": "disc-1.journey-to-burmecia",
    "location": "Makiki Beach — beach and grass terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.ironite",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.vice",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-1-2.derek-beach",
    "chapterId": "disc-1.journey-to-burmecia",
    "location": "Derek Beach — beach and grass terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.ironite",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.vice",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-1-2.lanshake-island",
    "chapterId": "disc-1.journey-to-burmecia",
    "location": "Lanshake Island — beach and grass terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.ironite",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.vice",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-1-2.popos-heights",
    "chapterId": "disc-1.journey-to-burmecia",
    "location": "Popos Heights — mountain and forest terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.grand-dragon",
        "quantity": null
      },
      {
        "enemyId": "enemy.garuda",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-garuda",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-1-2.daines-horse-basin",
    "chapterId": "disc-1.burmecia",
    "location": "Daines-horse Basin — grass and dirt terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.lizard-man",
        "quantity": null
      },
      {
        "enemyId": "enemy.skeleton",
        "quantity": null
      },
      {
        "enemyId": "enemy.yeti",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-1-2.vube-desert",
    "chapterId": "disc-1.journey-to-burmecia",
    "location": "Vube Desert — grass, dirt, and sand terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.lizard-man",
        "quantity": null
      },
      {
        "enemyId": "enemy.nymph",
        "quantity": null
      },
      {
        "enemyId": "enemy.skeleton",
        "quantity": null
      },
      {
        "enemyId": "enemy.sand-scorpion",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-1-2.eesistern-coast",
    "chapterId": "disc-2.journey-to-treno",
    "location": "Eesistern Coast — beach and grass terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.sand-scorpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.skeleton",
        "quantity": null
      },
      {
        "enemyId": "enemy.lizard-man",
        "quantity": null
      },
      {
        "enemyId": "enemy.nymph",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-1-2.bentini-heights",
    "chapterId": "disc-2.journey-to-treno",
    "location": "Bentini Heights — grass, forest, and mountain terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.carve-spider",
        "quantity": null
      },
      {
        "enemyId": "enemy.trick-sparrow",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-ghost",
        "quantity": null
      },
      {
        "enemyId": "enemy.ghost",
        "quantity": null
      },
      {
        "enemyId": "enemy.mandragora",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-3.gunitas-basin",
    "chapterId": "disc-3.aerial-exploration",
    "location": "Gunitas Basin — grass, forest, and mountain terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.goblin",
        "quantity": null
      },
      {
        "enemyId": "enemy.python",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-mu",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-3.melda-plains",
    "chapterId": "disc-3.aerial-exploration",
    "location": "Melda Plains — grass and mountain terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.goblin",
        "quantity": null
      },
      {
        "enemyId": "enemy.python",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-mu",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-3.nolrich-heights",
    "chapterId": "disc-3.aerial-exploration",
    "location": "Nolrich Heights — mountain and forest terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.carve-spider",
        "quantity": null
      },
      {
        "enemyId": "enemy.python",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-mu",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-3.byan-heights",
    "chapterId": "disc-3.aerial-exploration",
    "location": "Byan Heights — mountain and forest terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.carve-spider",
        "quantity": null
      },
      {
        "enemyId": "enemy.python",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-mu",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-3.lindblum-plateau",
    "chapterId": "disc-3.aerial-exploration",
    "location": "Lindblum Plateau — mountain and forest terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.axe-beak",
        "quantity": null
      },
      {
        "enemyId": "enemy.carve-spider",
        "quantity": null
      },
      {
        "enemyId": "enemy.bomb",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-3.eunorus-plains",
    "chapterId": "disc-3.aerial-exploration",
    "location": "Eunorus Plains — grass and forest terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.hedgehog-pie",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-ladybird",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.vice",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-3.tuhandra-shores",
    "chapterId": "disc-3.aerial-exploration",
    "location": "Tuhandra Shores — beach and grass terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.hedgehog-pie",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-ladybird",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.vice",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-3.lachenta-wetlands",
    "chapterId": "disc-3.aerial-exploration",
    "location": "Lachenta Wetlands — marsh terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.clipper",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-3.nomarania-beach",
    "chapterId": "disc-3.aerial-exploration",
    "location": "Nomarania Beach — beach and grass terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.hedgehog-pie",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-ladybird",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.vice",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-3.king-ed-plains",
    "chapterId": "disc-3.aerial-exploration",
    "location": "King Ed Plains — grass and forest terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.ironite",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.vice",
        "quantity": null
      },
      {
        "enemyId": "enemy.mandragora",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-3.metalark-shores",
    "chapterId": "disc-3.aerial-exploration",
    "location": "Metalark Shores — beach and grass terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.ironite",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.vice",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-3.makiki-beach",
    "chapterId": "disc-3.aerial-exploration",
    "location": "Makiki Beach — beach and grass terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.ironite",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.vice",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-3.derek-beach",
    "chapterId": "disc-3.aerial-exploration",
    "location": "Derek Beach — beach and grass terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.ironite",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.vice",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-3.lanshake-island",
    "chapterId": "disc-3.aerial-exploration",
    "location": "Lanshake Island — beach and grass terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.ironite",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.vice",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-3.suma-archipelago",
    "chapterId": "disc-3.aerial-exploration",
    "location": "Suma Archipelago — grass terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.ironite",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.vice",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-3.deadly-cape",
    "chapterId": "disc-3.aerial-exploration",
    "location": "Deadly Cape — grass and forest terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.ironite",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.vice",
        "quantity": null
      },
      {
        "enemyId": "enemy.mandragora",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-3.edgecry-coast",
    "chapterId": "disc-3.aerial-exploration",
    "location": "Edgecry Coast — grass and forest terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.ironite",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.bandersnatch",
        "quantity": null
      },
      {
        "enemyId": "enemy.mandragora",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-3.togull-beach",
    "chapterId": "disc-3.aerial-exploration",
    "location": "Togull Beach — beach, grass, mountain, and forest terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.gigan-octopus",
        "quantity": null
      },
      {
        "enemyId": "enemy.whale-zombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.ironite",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.axe-beak",
        "quantity": null
      },
      {
        "enemyId": "enemy.bandersnatch",
        "quantity": null
      },
      {
        "enemyId": "enemy.lizard-man",
        "quantity": null
      },
      {
        "enemyId": "enemy.mandragora",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-3.eleanor-coast",
    "chapterId": "disc-3.aerial-exploration",
    "location": "Eleanor Coast — grass and forest terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.axe-beak",
        "quantity": null
      },
      {
        "enemyId": "enemy.lizard-man",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-yeti",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-3.popos-heights",
    "chapterId": "disc-3.aerial-exploration",
    "location": "Popos Heights — mountain and forest terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.grand-dragon",
        "quantity": null
      },
      {
        "enemyId": "enemy.garuda",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-garuda",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-3.daines-horse-basin",
    "chapterId": "disc-3.aerial-exploration",
    "location": "Daines-horse Basin — grass, dirt, and mountain terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.axe-beak",
        "quantity": null
      },
      {
        "enemyId": "enemy.lizard-man",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-yeti",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-3.vube-desert",
    "chapterId": "disc-3.aerial-exploration",
    "location": "Vube Desert — grass, dirt, and sand terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.axe-beak",
        "quantity": null
      },
      {
        "enemyId": "enemy.hedgehog-pie",
        "quantity": null
      },
      {
        "enemyId": "enemy.lizard-man",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-nymph",
        "quantity": null
      },
      {
        "enemyId": "enemy.vice",
        "quantity": null
      },
      {
        "enemyId": "enemy.sand-scorpion",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-3.eesistern-coast",
    "chapterId": "disc-3.aerial-exploration",
    "location": "Eesistern Coast — beach and grass terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.axe-beak",
        "quantity": null
      },
      {
        "enemyId": "enemy.sand-scorpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.hedgehog-pie",
        "quantity": null
      },
      {
        "enemyId": "enemy.lizard-man",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-nymph",
        "quantity": null
      },
      {
        "enemyId": "enemy.vice",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-3.bentini-heights",
    "chapterId": "disc-3.aerial-exploration",
    "location": "Bentini Heights — grass, forest, and mountain terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.carve-spider",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-ghost",
        "quantity": null
      },
      {
        "enemyId": "enemy.mandragora",
        "quantity": null
      },
      {
        "enemyId": "enemy.trick-sparrow",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-3.bohden-heights",
    "chapterId": "disc-3.aerial-exploration",
    "location": "Bohden Heights — mountain and forest terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.carve-spider",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-ghost",
        "quantity": null
      },
      {
        "enemyId": "enemy.mandragora",
        "quantity": null
      },
      {
        "enemyId": "enemy.trick-sparrow",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-3.zamo-basin",
    "chapterId": "disc-3.aerial-exploration",
    "location": "Zamo Basin — grass (including night/sunset), forest, and marsh terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.hedgehog-pie",
        "quantity": null
      },
      {
        "enemyId": "enemy.vice",
        "quantity": null
      },
      {
        "enemyId": "enemy.ironite",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.bandersnatch",
        "quantity": null
      },
      {
        "enemyId": "enemy.mandragora",
        "quantity": null
      },
      {
        "enemyId": "enemy.adamantoise",
        "quantity": null
      },
      {
        "enemyId": "enemy.clipper",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-3.alexandria-plateau",
    "chapterId": "disc-3.aerial-exploration",
    "location": "Alexandria Plateau — mountain and forest terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.axe-beak",
        "quantity": null
      },
      {
        "enemyId": "enemy.bandersnatch",
        "quantity": null
      },
      {
        "enemyId": "enemy.lizard-man",
        "quantity": null
      },
      {
        "enemyId": "enemy.bomb",
        "quantity": null
      },
      {
        "enemyId": "enemy.mandragora",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-4.gunitas-basin",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Gunitas Basin — grass, forest, and mountain terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.dracozombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.goblin",
        "quantity": null
      },
      {
        "enemyId": "enemy.malboro-pandemonium",
        "quantity": null
      },
      {
        "enemyId": "enemy.mistodon-b",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-mu",
        "quantity": null
      },
      {
        "enemyId": "enemy.mu",
        "quantity": null
      },
      {
        "enemyId": "enemy.python",
        "quantity": null
      },
      {
        "enemyId": "enemy.worm-hydra",
        "quantity": null
      },
      {
        "enemyId": "enemy.zombie",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-4.melda-plains",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Melda Plains — grass and mountain terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.dracozombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.goblin",
        "quantity": null
      },
      {
        "enemyId": "enemy.malboro-pandemonium",
        "quantity": null
      },
      {
        "enemyId": "enemy.mistodon-b",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-mu",
        "quantity": null
      },
      {
        "enemyId": "enemy.mu",
        "quantity": null
      },
      {
        "enemyId": "enemy.python",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-4.nolrich-heights",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Nolrich Heights — mountain and forest terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.carve-spider",
        "quantity": null
      },
      {
        "enemyId": "enemy.dracozombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-mu",
        "quantity": null
      },
      {
        "enemyId": "enemy.mu",
        "quantity": null
      },
      {
        "enemyId": "enemy.python",
        "quantity": null
      },
      {
        "enemyId": "enemy.worm-hydra",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-4.byan-heights",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Byan Heights — mountain and forest terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.carve-spider",
        "quantity": null
      },
      {
        "enemyId": "enemy.dracozombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-mu",
        "quantity": null
      },
      {
        "enemyId": "enemy.mu",
        "quantity": null
      },
      {
        "enemyId": "enemy.python",
        "quantity": null
      },
      {
        "enemyId": "enemy.worm-hydra",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-4.lindblum-plateau",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Lindblum Plateau — mountain and forest terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.axe-beak",
        "quantity": null
      },
      {
        "enemyId": "enemy.carve-spider",
        "quantity": null
      },
      {
        "enemyId": "enemy.dracozombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.bomb",
        "quantity": null
      },
      {
        "enemyId": "enemy.worm-hydra",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-4.eunorus-plains",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Eunorus Plains — grass and forest terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.friendly-ladybird",
        "quantity": null
      },
      {
        "enemyId": "enemy.ladybird",
        "quantity": null
      },
      {
        "enemyId": "enemy.malboro-pandemonium",
        "quantity": null
      },
      {
        "enemyId": "enemy.mistodon-b",
        "quantity": null
      },
      {
        "enemyId": "enemy.dracozombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.worm-hydra",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-4.tuhandra-shores",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Tuhandra Shores — beach and grass terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.gigan-octopus",
        "quantity": null
      },
      {
        "enemyId": "enemy.hedgehog-pie",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.vice",
        "quantity": null
      },
      {
        "enemyId": "enemy.whale-zombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-ladybird",
        "quantity": null
      },
      {
        "enemyId": "enemy.ladybird",
        "quantity": null
      },
      {
        "enemyId": "enemy.malboro-pandemonium",
        "quantity": null
      },
      {
        "enemyId": "enemy.mistodon-b",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-4.lachenta-wetlands",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Lachenta Wetlands — marsh terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.adamantoise",
        "quantity": null
      },
      {
        "enemyId": "enemy.dracozombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.clipper",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-4.nomarania-beach",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Nomarania Beach — beach and grass terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.gigan-octopus",
        "quantity": null
      },
      {
        "enemyId": "enemy.hedgehog-pie",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.vice",
        "quantity": null
      },
      {
        "enemyId": "enemy.whale-zombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-ladybird",
        "quantity": null
      },
      {
        "enemyId": "enemy.ladybird",
        "quantity": null
      },
      {
        "enemyId": "enemy.malboro-pandemonium",
        "quantity": null
      },
      {
        "enemyId": "enemy.mistodon-b",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-4.king-ed-plains",
    "chapterId": "disc-4.return-to-gaia",
    "location": "King Ed Plains — grass (including sunset) and forest terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.ironite",
        "quantity": null
      },
      {
        "enemyId": "enemy.malboro-pandemonium",
        "quantity": null
      },
      {
        "enemyId": "enemy.mistodon-b",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.vice",
        "quantity": null
      },
      {
        "enemyId": "enemy.dracozombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.worm-hydra",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-4.metalark-shores",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Metalark Shores — beach and grass terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.gigan-octopus",
        "quantity": null
      },
      {
        "enemyId": "enemy.ironite",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.whale-zombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.malboro-pandemonium",
        "quantity": null
      },
      {
        "enemyId": "enemy.mistodon-b",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-4.makiki-beach",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Makiki Beach — beach and grass terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.gigan-octopus",
        "quantity": null
      },
      {
        "enemyId": "enemy.ironite",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.whale-zombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.malboro-pandemonium",
        "quantity": null
      },
      {
        "enemyId": "enemy.mistodon-b",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-4.derek-beach",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Derek Beach — beach and grass (including sunset) terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.gigan-octopus",
        "quantity": null
      },
      {
        "enemyId": "enemy.ironite",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.whale-zombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.vice",
        "quantity": null
      },
      {
        "enemyId": "enemy.malboro-pandemonium",
        "quantity": null
      },
      {
        "enemyId": "enemy.mistodon-b",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-4.lanshake-island",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Lanshake Island — beach and grass terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.gigan-octopus",
        "quantity": null
      },
      {
        "enemyId": "enemy.ironite",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.whale-zombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.malboro-pandemonium",
        "quantity": null
      },
      {
        "enemyId": "enemy.mistodon-b",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-4.suma-archipelago",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Suma Archipelago — grass terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.ironite",
        "quantity": null
      },
      {
        "enemyId": "enemy.malboro-pandemonium",
        "quantity": null
      },
      {
        "enemyId": "enemy.mistodon-b",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-4.deadly-cape",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Deadly Cape — grass (including sunset) and forest terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.ironite",
        "quantity": null
      },
      {
        "enemyId": "enemy.malboro-pandemonium",
        "quantity": null
      },
      {
        "enemyId": "enemy.mistodon-b",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.vice",
        "quantity": null
      },
      {
        "enemyId": "enemy.dracozombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.worm-hydra",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-4.edgecry-coast",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Edgecry Coast — grass and forest terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.malboro-pandemonium",
        "quantity": null
      },
      {
        "enemyId": "enemy.mistodon-b",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.dracozombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.worm-hydra",
        "quantity": null
      },
      {
        "enemyId": "enemy.zombie",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-4.togull-beach",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Togull Beach — beach, grass, mountain, and forest terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.gigan-octopus",
        "quantity": null
      },
      {
        "enemyId": "enemy.whale-zombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.malboro-pandemonium",
        "quantity": null
      },
      {
        "enemyId": "enemy.mistodon-b",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.dracozombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.bandersnatch",
        "quantity": null
      },
      {
        "enemyId": "enemy.lizard-man",
        "quantity": null
      },
      {
        "enemyId": "enemy.skeleton",
        "quantity": null
      },
      {
        "enemyId": "enemy.worm-hydra",
        "quantity": null
      },
      {
        "enemyId": "enemy.zombie",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-4.eleanor-coast",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Eleanor Coast — grass and forest terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.malboro-pandemonium",
        "quantity": null
      },
      {
        "enemyId": "enemy.mistodon-b",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-yeti",
        "quantity": null
      },
      {
        "enemyId": "enemy.yeti",
        "quantity": null
      },
      {
        "enemyId": "enemy.dracozombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.worm-hydra",
        "quantity": null
      },
      {
        "enemyId": "enemy.zombie",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-4.popos-heights",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Popos Heights — mountain and forest terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.grand-dragon",
        "quantity": null
      },
      {
        "enemyId": "enemy.garuda",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-garuda",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-4.daines-horse-basin",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Daines-horse Basin — grass, dirt, and mountain terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.malboro-pandemonium",
        "quantity": null
      },
      {
        "enemyId": "enemy.mistodon-b",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-yeti",
        "quantity": null
      },
      {
        "enemyId": "enemy.yeti",
        "quantity": null
      },
      {
        "enemyId": "enemy.lizard-man",
        "quantity": null
      },
      {
        "enemyId": "enemy.skeleton",
        "quantity": null
      },
      {
        "enemyId": "enemy.dracozombie",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-4.vube-desert",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Vube Desert — grass, dirt, and sand terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.malboro-pandemonium",
        "quantity": null
      },
      {
        "enemyId": "enemy.mistodon-b",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-nymph",
        "quantity": null
      },
      {
        "enemyId": "enemy.nymph",
        "quantity": null
      },
      {
        "enemyId": "enemy.lizard-man",
        "quantity": null
      },
      {
        "enemyId": "enemy.skeleton",
        "quantity": null
      },
      {
        "enemyId": "enemy.sand-scorpion",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-4.eesistern-coast",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Eesistern Coast — beach and grass terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.gigan-octopus",
        "quantity": null
      },
      {
        "enemyId": "enemy.sand-scorpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.skeleton",
        "quantity": null
      },
      {
        "enemyId": "enemy.whale-zombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.malboro-pandemonium",
        "quantity": null
      },
      {
        "enemyId": "enemy.mistodon-b",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-nymph",
        "quantity": null
      },
      {
        "enemyId": "enemy.nymph",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-4.bentini-heights",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Bentini Heights — grass, forest, and mountain terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.carve-spider",
        "quantity": null
      },
      {
        "enemyId": "enemy.trick-sparrow",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-ghost",
        "quantity": null
      },
      {
        "enemyId": "enemy.mandragora",
        "quantity": null
      },
      {
        "enemyId": "enemy.dracozombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.ghost",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-4.bohden-heights",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Bohden Heights — mountain and forest terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.carve-spider",
        "quantity": null
      },
      {
        "enemyId": "enemy.dracozombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-ghost",
        "quantity": null
      },
      {
        "enemyId": "enemy.ghost",
        "quantity": null
      },
      {
        "enemyId": "enemy.trick-sparrow",
        "quantity": null
      },
      {
        "enemyId": "enemy.mandragora",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-4.zamo-basin",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Zamo Basin — grass (including night/sunset), forest, and marsh terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.abomination",
        "quantity": null
      },
      {
        "enemyId": "enemy.hedgehog-pie",
        "quantity": null
      },
      {
        "enemyId": "enemy.malboro-pandemonium",
        "quantity": null
      },
      {
        "enemyId": "enemy.mistodon-b",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.dracozombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.worm-hydra",
        "quantity": null
      },
      {
        "enemyId": "enemy.zombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.adamantoise",
        "quantity": null
      },
      {
        "enemyId": "enemy.clipper",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mist-continent-disc-4.alexandria-plateau",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Alexandria Plateau — mountain and forest terrain",
    "sourceIds": [
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.bandersnatch",
        "quantity": null
      },
      {
        "enemyId": "enemy.lizard-man",
        "quantity": null
      },
      {
        "enemyId": "enemy.skeleton",
        "quantity": null
      },
      {
        "enemyId": "enemy.bomb",
        "quantity": null
      },
      {
        "enemyId": "enemy.mandragora",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.return-to-gaia.sacrobless-gimme-cat",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Sacrobless Island near Daguerreo; exact grass tile is unspecified",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-on-the-high-seas-71891",
      "rpgclassics-bestiary-c-g",
      "gamefaqs-abilities-71891",
      "opatil-steal-list",
      "opatil-drop-list"
    ],
    "formation": [
      {
        "enemyId": "enemy.gimme-cat",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.return-to-gaia.mist-continent-world-map",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Mist Continent world map; the source does not identify exact tiles",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "ffsky-world-map-monsters",
      "gamefaqs-monster-list-20490"
    ],
    "formation": [
      {
        "enemyId": "enemy.adamantoise",
        "quantity": null
      },
      {
        "enemyId": "enemy.axe-beak",
        "quantity": null
      },
      {
        "enemyId": "enemy.bandersnatch",
        "quantity": null
      },
      {
        "enemyId": "enemy.bomb",
        "quantity": null
      },
      {
        "enemyId": "enemy.carve-spider",
        "quantity": null
      },
      {
        "enemyId": "enemy.clipper",
        "quantity": null
      },
      {
        "enemyId": "enemy.dracozombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.ghost",
        "quantity": null
      },
      {
        "enemyId": "enemy.garuda",
        "quantity": null
      },
      {
        "enemyId": "enemy.gigan-octopus",
        "quantity": null
      },
      {
        "enemyId": "enemy.goblin",
        "quantity": null
      },
      {
        "enemyId": "enemy.grand-dragon",
        "quantity": null
      },
      {
        "enemyId": "enemy.hedgehog-pie",
        "quantity": null
      },
      {
        "enemyId": "enemy.ironite",
        "quantity": null
      },
      {
        "enemyId": "enemy.ladybird",
        "quantity": null
      },
      {
        "enemyId": "enemy.lizard-man",
        "quantity": null
      },
      {
        "enemyId": "enemy.malboro-pandemonium",
        "quantity": null
      },
      {
        "enemyId": "enemy.mandragora",
        "quantity": null
      },
      {
        "enemyId": "enemy.mistodon-b",
        "quantity": null
      },
      {
        "enemyId": "enemy.mu",
        "quantity": null
      },
      {
        "enemyId": "enemy.python",
        "quantity": null
      },
      {
        "enemyId": "enemy.sand-scorpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.serpion",
        "quantity": null
      },
      {
        "enemyId": "enemy.skeleton",
        "quantity": null
      },
      {
        "enemyId": "enemy.trick-sparrow",
        "quantity": null
      },
      {
        "enemyId": "enemy.worm-hydra",
        "quantity": null
      },
      {
        "enemyId": "enemy.vice",
        "quantity": null
      },
      {
        "enemyId": "enemy.whale-zombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.yeti",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.return-to-gaia.mist-continent-friendly-creatures",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Disc IV terrain entries on the Mist Continent; not one shared tile or battle",
    "sourceIds": [
      "gamefaqs-monster-list-20490",
      "gamefaqs-friendly-creatures-71891"
    ],
    "formation": [
      {
        "enemyId": "enemy.friendly-mu",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-ghost",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-ladybird",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-yeti",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-nymph",
        "quantity": null
      },
      {
        "enemyId": "enemy.friendly-garuda",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.return-to-gaia.outer-continent-world-map",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Outer Continent world map; the source does not identify exact tiles",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "ffsky-world-map-monsters"
    ],
    "formation": [
      {
        "enemyId": "enemy.blazer-beetle",
        "quantity": null
      },
      {
        "enemyId": "enemy.cactuar",
        "quantity": null
      },
      {
        "enemyId": "enemy.dracozombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.gigan-octopus",
        "quantity": null
      },
      {
        "enemyId": "enemy.goblin-mage",
        "quantity": null
      },
      {
        "enemyId": "enemy.grand-dragon",
        "quantity": null
      },
      {
        "enemyId": "enemy.griffin",
        "quantity": null
      },
      {
        "enemyId": "enemy.hecteyes",
        "quantity": null
      },
      {
        "enemyId": "enemy.land-worm",
        "quantity": null
      },
      {
        "enemyId": "enemy.malboro-pandemonium",
        "quantity": null
      },
      {
        "enemyId": "enemy.mistodon-b",
        "quantity": null
      },
      {
        "enemyId": "enemy.ogre",
        "quantity": null
      },
      {
        "enemyId": "enemy.troll",
        "quantity": null
      },
      {
        "enemyId": "enemy.whale-zombie",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.return-to-gaia.lost-continent-world-map",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Lost Continent world map; the source does not identify exact tiles",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "ffsky-world-map-monsters"
    ],
    "formation": [
      {
        "enemyId": "enemy.dracozombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.feather-circle",
        "quantity": null
      },
      {
        "enemyId": "enemy.gigan-octopus",
        "quantity": null
      },
      {
        "enemyId": "enemy.hecteyes",
        "quantity": null
      },
      {
        "enemyId": "enemy.malboro-pandemonium",
        "quantity": null
      },
      {
        "enemyId": "enemy.mistodon-b",
        "quantity": null
      },
      {
        "enemyId": "enemy.vepal-green",
        "quantity": null
      },
      {
        "enemyId": "enemy.whale-zombie",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.return-to-gaia.forgotten-continent-world-map",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Forgotten Continent world map; the source does not identify exact tiles",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "ffsky-world-map-monsters"
    ],
    "formation": [
      {
        "enemyId": "enemy.adamantoise",
        "quantity": null
      },
      {
        "enemyId": "enemy.armstrong",
        "quantity": null
      },
      {
        "enemyId": "enemy.cactuar",
        "quantity": null
      },
      {
        "enemyId": "enemy.dracozombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.gigan-octopus",
        "quantity": null
      },
      {
        "enemyId": "enemy.gimme-cat",
        "quantity": null
      },
      {
        "enemyId": "enemy.grand-dragon",
        "quantity": null
      },
      {
        "enemyId": "enemy.hecteyes",
        "quantity": null
      },
      {
        "enemyId": "enemy.jabberwock",
        "quantity": null
      },
      {
        "enemyId": "enemy.malboro-pandemonium",
        "quantity": null
      },
      {
        "enemyId": "enemy.mistodon-b",
        "quantity": null
      },
      {
        "enemyId": "enemy.worm-hydra",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.lost-continent.feather-circle-teacher",
    "chapterId": "disc-3.lost-continent",
    "location": "Lost Continent world-map snowfield near Esto Gaza",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-lost-continent-71891",
      "jegged-esto-gaza",
      "rpgclassics-lost-continent"
    ],
    "formation": [
      {
        "enemyId": "enemy.feather-circle",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.lost-continent.friendly-feather-circle",
    "chapterId": "disc-3.lost-continent",
    "location": "Mitmakis Ice Field on the Lost Continent, near the snowy tracks north of the beach and Esto Gaza",
    "sourceIds": [
      "gamefaqs-friendly-creatures-71891",
      "jegged-friendly-monsters",
      "cavesofnarshe-friendly-creatures",
      "gamefaqs-lost-continent-71891",
      "gamerguides-mount-gulug"
    ],
    "formation": [
      {
        "enemyId": "enemy.friendly-feather-circle",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.lost-continent.disc-3.beach-pool",
    "chapterId": "disc-3.lost-continent",
    "location": "Beach terrain at Quelmiera Shores and Ryuki Shores",
    "sourceIds": [
      "gamefaqs-monster-list-20490",
      "rpgclassics-bestiary-c-g",
      "rpgclassics-bestiary-t-z"
    ],
    "formation": [
      {
        "enemyId": "enemy.gigan-octopus",
        "quantity": null
      },
      {
        "enemyId": "enemy.whale-zombie",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.return-to-gaia.lost-continent-beach-pool",
    "chapterId": "disc-4.return-to-gaia",
    "location": "Beach terrain at Quelmiera Shores and Ryuki Shores",
    "sourceIds": [
      "gamefaqs-monster-list-20490",
      "gamefaqs-enemy-list-71891",
      "rpgclassics-bestiary-c-g",
      "rpgclassics-bestiary-t-z"
    ],
    "formation": [
      {
        "enemyId": "enemy.gigan-octopus",
        "quantity": null
      },
      {
        "enemyId": "enemy.whale-zombie",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.magdalene-forest.dead-forest-pool",
    "chapterId": "disc-2.magdalene-forest",
    "location": "Dead Forest field area on the route to Black Mage Village",
    "sourceIds": [
      "gamefaqs-magdalene-forest-71891",
      "gamefaqs-enemy-list-71891"
    ],
    "formation": [
      {
        "enemyId": "enemy.griffin",
        "quantity": null
      },
      {
        "enemyId": "enemy.myconid",
        "quantity": null
      },
      {
        "enemyId": "enemy.zemzelett",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mount-gulug.red-dragon-return-pair",
    "chapterId": "disc-3.lost-continent",
    "location": "Scaffolding route back toward the well",
    "sourceIds": [
      "gamefaqs-lost-continent-71891",
      "jegged-mount-gulug"
    ],
    "formation": [
      {
        "enemyId": "enemy.red-dragon",
        "quantity": 2
      }
    ]
  },
  {
    "id": "encounter.mount-gulug.red-dragon-mineshaft",
    "chapterId": "disc-3.lost-continent",
    "location": "Mineshaft room beyond Mogtaka",
    "sourceIds": [
      "gamefaqs-lost-continent-71891",
      "jegged-mount-gulug",
      "elitegrindlab-mount-gulug"
    ],
    "formation": [
      {
        "enemyId": "enemy.red-dragon",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.mount-gulug.red-dragon-lower-pair",
    "chapterId": "disc-3.lost-continent",
    "location": "Bottom level after lowering the well lever three times",
    "sourceIds": [
      "gamefaqs-lost-continent-71891",
      "jegged-mount-gulug"
    ],
    "formation": [
      {
        "enemyId": "enemy.red-dragon",
        "quantity": 2
      }
    ]
  },
  {
    "id": "encounter.mount-gulug.meltigemini",
    "chapterId": "disc-3.lost-continent",
    "location": "Story boss arena after the Mount Gulug cutscenes",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-lost-continent-71891",
      "jegged-mount-gulug",
      "gamerguides-mount-gulug",
      "elitegrindlab-mount-gulug"
    ],
    "formation": [
      {
        "enemyId": "enemy.meltigemini",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.mount-gulug.common-pool",
    "chapterId": "disc-3.lost-continent",
    "location": "Throughout Mount Gulug",
    "sourceIds": [
      "gamefaqs-lost-continent-71891",
      "jegged-mount-gulug"
    ],
    "formation": [
      {
        "enemyId": "enemy.grenade",
        "quantity": null
      },
      {
        "enemyId": "enemy.vepal-red",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mount-gulug.building-pool",
    "chapterId": "disc-3.lost-continent",
    "location": "Inside Mount Gulug buildings",
    "sourceIds": [
      "gamefaqs-lost-continent-71891",
      "jegged-mount-gulug"
    ],
    "formation": [
      {
        "enemyId": "enemy.worm-hydra",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.mount-gulug.outside-pool",
    "chapterId": "disc-3.lost-continent",
    "location": "Outside the Mount Gulug buildings",
    "sourceIds": [
      "gamefaqs-lost-continent-71891",
      "jegged-mount-gulug"
    ],
    "formation": [
      {
        "enemyId": "enemy.wraith-blue",
        "quantity": null
      },
      {
        "enemyId": "enemy.wraith-red",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.pandemonium.fixed-amdusias",
    "chapterId": "disc-3.portal-to-another-world",
    "location": "Mind-control chamber, first scripted fight",
    "sourceIds": [
      "gamefaqs-portal-to-another-world-71891",
      "jegged-pandemonium",
      "elitegrindlab-pandemonium",
      "ffwiki-amdusias"
    ],
    "formation": [
      {
        "enemyId": "enemy.amdusias-fixed",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.pandemonium.fixed-abadon",
    "chapterId": "disc-3.portal-to-another-world",
    "location": "Mind-control chamber, second scripted fight",
    "sourceIds": [
      "gamefaqs-portal-to-another-world-71891",
      "flactem-pandemonium",
      "ffwiki-abadon"
    ],
    "formation": [
      {
        "enemyId": "enemy.abadon-fixed",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.pandemonium.fixed-shell-dragon",
    "chapterId": "disc-3.portal-to-another-world",
    "location": "Mind-control chamber, third scripted fight",
    "sourceIds": [
      "gamefaqs-portal-to-another-world-71891",
      "jegged-pandemonium",
      "gamefaqs-pandemonium-29957",
      "flactem-pandemonium",
      "ffwiki-shell-dragon"
    ],
    "formation": [
      {
        "enemyId": "enemy.shell-dragon-fixed",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.pandemonium.random-pool",
    "chapterId": "disc-3.portal-to-another-world",
    "location": "Pandemonium halls",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-portal-to-another-world-71891",
      "flactem-pandemonium"
    ],
    "formation": [
      {
        "enemyId": "enemy.abadon-b",
        "quantity": null
      },
      {
        "enemyId": "enemy.malboro-pandemonium",
        "quantity": null
      },
      {
        "enemyId": "enemy.shell-dragon-b",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.pandemonium.mover-trio",
    "chapterId": "disc-3.portal-to-another-world",
    "location": "Pandemonium random encounter",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-portal-to-another-world-71891"
    ],
    "formation": [
      {
        "enemyId": "enemy.mover-left",
        "quantity": null
      },
      {
        "enemyId": "enemy.mover-middle",
        "quantity": null
      },
      {
        "enemyId": "enemy.mover-right",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.pandemonium.silver-dragon",
    "chapterId": "disc-3.portal-to-another-world",
    "location": "Observatory boss arena",
    "sourceIds": [
      "gamefaqs-portal-to-another-world-71891",
      "jegged-pandemonium",
      "elitegrindlab-pandemonium",
      "flactem-pandemonium",
      "ffwiki-silver-dragon"
    ],
    "formation": [
      {
        "enemyId": "enemy.silver-dragon",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.pandemonium.garland",
    "chapterId": "disc-3.portal-to-another-world",
    "location": "Observatory boss arena",
    "sourceIds": [
      "gamefaqs-portal-to-another-world-71891",
      "jegged-pandemonium",
      "elitegrindlab-pandemonium",
      "flactem-pandemonium",
      "ffwiki-garland-boss"
    ],
    "formation": [
      {
        "enemyId": "enemy.garland",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.pandemonium.kuja",
    "chapterId": "disc-3.portal-to-another-world",
    "location": "Observatory boss arena",
    "sourceIds": [
      "gamefaqs-portal-to-another-world-71891",
      "jegged-pandemonium",
      "elitegrindlab-pandemonium",
      "flactem-pandemonium",
      "ffwiki-kuja-boss"
    ],
    "formation": [
      {
        "enemyId": "enemy.kuja",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.iifa-tree.tree-roots-pool",
    "chapterId": "disc-2.iifa-tree",
    "location": "Outer roots before the elevator",
    "sourceIds": [
      "gamefaqs-iifa-tree-71891",
      "jegged-iifa-tree",
      "gamefaqs-enemy-list-71891"
    ],
    "formation": [
      {
        "enemyId": "enemy.dracozombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.myconid",
        "quantity": null
      },
      {
        "enemyId": "enemy.stroper",
        "quantity": null
      },
      {
        "enemyId": "enemy.zombie",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.iifa-tree.inner-roots-pool",
    "chapterId": "disc-2.iifa-tree",
    "location": "Inner roots beyond the elevator",
    "sourceIds": [
      "gamefaqs-iifa-tree-71891",
      "jegged-iifa-tree",
      "gamefaqs-enemy-list-71891"
    ],
    "formation": [
      {
        "enemyId": "enemy.dracozombie",
        "quantity": null
      },
      {
        "enemyId": "enemy.stroper",
        "quantity": null
      },
      {
        "enemyId": "enemy.zombie",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.iifa-tree.fixed-zombie-trio",
    "chapterId": "disc-2.iifa-tree",
    "location": "Immediately after riding the platform down",
    "sourceIds": [
      "gamefaqs-iifa-tree-71891",
      "jegged-iifa-tree"
    ],
    "formation": [
      {
        "enemyId": "enemy.zombie",
        "quantity": 3
      }
    ]
  },
  {
    "id": "encounter.iifa-tree.fixed-dracozombie",
    "chapterId": "disc-2.iifa-tree",
    "location": "After the Zombie trio and the prompt to speak with Vivi",
    "sourceIds": [
      "gamefaqs-iifa-tree-71891",
      "jegged-iifa-tree"
    ],
    "formation": [
      {
        "enemyId": "enemy.dracozombie",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.iifa-tree.soulcage",
    "chapterId": "disc-2.iifa-tree",
    "location": "Lower level, after examining the far-left field icon and speaking with Dagger",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-iifa-tree-71891",
      "jegged-iifa-tree",
      "elitegrindlab-iifa-tree"
    ],
    "formation": [
      {
        "enemyId": "enemy.soulcage",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.return-madain-sari.scarlet-hair",
    "chapterId": "disc-2.return-to-madain-sari",
    "location": "Inside the Eidolon Wall after choosing to rescue Eiko",
    "sourceIds": [
      "gamefaqs-return-to-madain-sari-71891",
      "jegged-return-to-madain-sari",
      "gamerguides-revisiting-madain-sari",
      "rpgclassics-bounty-hunters",
      "rpgclassics-bestiary-n-s",
      "elitegrindlab-madain-sari-eidolon-wall"
    ],
    "formation": [
      {
        "enemyId": "enemy.scarlet-hair",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.iifa-tree-return.mistodon-upper-pair",
    "chapterId": "disc-2.battle-of-iifa-tree",
    "location": "Upper perch after the automatic ascent at the fourth screen",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-battle-iifa-tree-71891",
      "gamefaqs-wrapping-up-disc-2-79143",
      "jegged-iifa-tree-revisited",
      "gamerguides-iifa-tree-2",
      "elitegrindlab-iifa-tree-revisited",
      "gamefaqs-abilities-71891",
      "ffwiki-iifa-tree"
    ],
    "formation": [
      {
        "enemyId": "enemy.mistodon-a",
        "quantity": 2
      }
    ]
  },
  {
    "id": "encounter.iifa-tree-return.mistodon-after-dagger",
    "chapterId": "disc-2.battle-of-iifa-tree",
    "location": "After Dagger leaves and before the party reaches Mocchi",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-battle-iifa-tree-71891",
      "gamefaqs-wrapping-up-disc-2-79143",
      "jegged-iifa-tree-revisited",
      "gamerguides-iifa-tree-2",
      "elitegrindlab-iifa-tree-revisited",
      "gamefaqs-abilities-71891",
      "ffwiki-iifa-tree"
    ],
    "formation": [
      {
        "enemyId": "enemy.mistodon-a",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.iifa-tree-return.mistodon-kouryaku-midpoint",
    "chapterId": "disc-2.battle-of-iifa-tree",
    "location": "Halfway down the path toward the Summoning Mound",
    "sourceIds": [
      "ff9-kouryaku-disc2-iifa-tree"
    ],
    "formation": [
      {
        "enemyId": "enemy.mistodon-a",
        "quantity": null,
        "quantityRange": {
          "min": 1,
          "max": 2
        }
      }
    ]
  },
  {
    "id": "encounter.iifa-tree-return.mistodon-kouryaku-before-summoning-mound",
    "chapterId": "disc-2.battle-of-iifa-tree",
    "location": "Immediately before reaching the Summoning Mound",
    "sourceIds": [
      "ff9-kouryaku-disc2-iifa-tree"
    ],
    "formation": [
      {
        "enemyId": "enemy.mistodon-a",
        "quantity": null,
        "quantityRange": {
          "min": 1,
          "max": 2
        }
      }
    ]
  },
  {
    "id": "encounter.iifa-tree-return.mistodon-reported-downhill-pool",
    "chapterId": "disc-2.battle-of-iifa-tree",
    "location": "Downhill route after Mocchi",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-battle-iifa-tree-71891",
      "gamefaqs-wrapping-up-disc-2-79143",
      "jegged-iifa-tree-revisited",
      "gamerguides-iifa-tree-2",
      "elitegrindlab-iifa-tree-revisited",
      "gamefaqs-abilities-71891",
      "flactem-iifa-tree",
      "ffwiki-iifa-tree"
    ],
    "formation": [
      {
        "enemyId": "enemy.mistodon-a",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.iifa-tree.nova-dragon",
    "chapterId": "disc-4.second-battle-of-iifa-tree",
    "location": "Disc IV purple orb, before entering Memoria",
    "sourceIds": [
      "gamefaqs-second-battle-iifa-tree-71891",
      "jegged-memoria-nova-dragon"
    ],
    "formation": [
      {
        "enemyId": "enemy.nova-dragon",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.memoria.hades",
    "chapterId": "disc-4.memoria",
    "location": "Birth (underwater room), behind the rock formation",
    "sourceIds": [
      "gamefaqs-master-synthesist-71891",
      "rpgclassics-memoria",
      "gamefaqs-final-preparations-71891"
    ],
    "formation": [
      {
        "enemyId": "enemy.hades",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.memoria.maliris",
    "chapterId": "disc-4.memoria",
    "location": "Outer Path",
    "sourceIds": [
      "gamefaqs-memoria-71891",
      "jegged-memoria-nova-dragon",
      "rpgclassics-bestiary-t-z",
      "ffwiki-maliris"
    ],
    "formation": [
      {
        "enemyId": "enemy.maliris",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.memoria.tiamat",
    "chapterId": "disc-4.memoria",
    "location": "Time Interval",
    "sourceIds": [
      "gamefaqs-memoria-71891",
      "jegged-memoria-nova-dragon",
      "rpgclassics-bestiary-t-z",
      "ffwiki-tiamat"
    ],
    "formation": [
      {
        "enemyId": "enemy.tiamat-memoria",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.memoria.tiamat-crystal-world",
    "chapterId": "disc-4.memoria",
    "location": "Crystal World",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-memoria-71891",
      "gamefaqs-abilities-71891"
    ],
    "formation": [
      {
        "enemyId": "enemy.tiamat-crystal-world",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.memoria.main-and-late-enemy-pool",
    "chapterId": "disc-4.memoria",
    "location": "Memoria — main screens, with Behemoth and Stilva appearing on some late screens",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-abilities-71891",
      "gamefaqs-memoria-71891"
    ],
    "formation": [
      {
        "enemyId": "enemy.memoria-ash",
        "quantity": null
      },
      {
        "enemyId": "enemy.memoria-chimera",
        "quantity": null
      },
      {
        "enemyId": "enemy.memoria-iron-man",
        "quantity": null
      },
      {
        "enemyId": "enemy.veteran",
        "quantity": null
      },
      {
        "enemyId": "enemy.memoria-behemoth-b",
        "quantity": null
      },
      {
        "enemyId": "enemy.memoria-stilva",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.memoria.guardian-reanimation-pool",
    "chapterId": "disc-4.memoria",
    "location": "Memoria — areas beyond the space screen",
    "sourceIds": [
      "gamefaqs-enemy-list-71891",
      "gamefaqs-memoria-71891",
      "gamefaqs-abilities-71891"
    ],
    "formation": [
      {
        "enemyId": "enemy.memoria-maliris-b",
        "quantity": null
      },
      {
        "enemyId": "enemy.tiamat-crystal-world",
        "quantity": null
      },
      {
        "enemyId": "enemy.memoria-kraken-b",
        "quantity": null
      },
      {
        "enemyId": "enemy.memoria-lich-b",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.memoria.kraken",
    "chapterId": "disc-4.memoria",
    "location": "Ocean",
    "sourceIds": [
      "gamefaqs-memoria-71891",
      "jegged-memoria-nova-dragon",
      "gamefaqs-monster-list-20490",
      "gamerguides-memoria-kraken"
    ],
    "formation": [
      {
        "enemyId": "enemy.kraken-memoria",
        "quantity": 1
      },
      {
        "enemyId": "enemy.kraken-left-tentacle",
        "quantity": 1
      },
      {
        "enemyId": "enemy.kraken-right-tentacle",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.memoria.lich",
    "chapterId": "disc-4.memoria",
    "location": "Gate to Space",
    "sourceIds": [
      "gamefaqs-memoria-71891",
      "jegged-memoria-nova-dragon"
    ],
    "formation": [
      {
        "enemyId": "enemy.lich-memoria",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.memoria.deathguise",
    "chapterId": "disc-4.memoria",
    "location": "Crystal World",
    "sourceIds": [
      "gamefaqs-memoria-71891",
      "jegged-crystal-world",
      "ffwiki-deathguise"
    ],
    "formation": [
      {
        "enemyId": "enemy.deathguise",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.final-preparations.ozma",
    "chapterId": "disc-4.final-preparations",
    "location": "Chocobo's Air Garden, rear platform, at the stone structure",
    "sourceIds": [
      "gamefaqs-ultimate-monster-71891",
      "gamefaqs-items-71891",
      "gamefaqs-final-preparations-71891",
      "gamefaqs-boss-guide-31490",
      "cavesofnarshe-ozma",
      "rpgclassics-ozma",
      "ffwiki-ozma"
    ],
    "formation": [
      {
        "enemyId": "enemy.ozma",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.final-battle.trance-kuja",
    "chapterId": "disc-4.the-final-battle",
    "location": "Crystal World, after leaving the final save point",
    "sourceIds": [
      "gamefaqs-the-final-battle-71891",
      "jegged-kuja-necron-final-showdown",
      "rpgclassics-memoria"
    ],
    "formation": [
      {
        "enemyId": "enemy.trance-kuja",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.final-battle.necron",
    "chapterId": "disc-4.the-final-battle",
    "location": "Hill of Despair, immediately after the Trance Kuja sequence",
    "sourceIds": [
      "gamefaqs-the-final-battle-71891",
      "jegged-kuja-necron-final-showdown",
      "rpgclassics-memoria"
    ],
    "formation": [
      {
        "enemyId": "enemy.necron",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.return-to-alexandria.type-c-escape",
    "chapterId": "disc-2.return-to-alexandria",
    "location": "Alexandria Castle escape route after the rescue begins",
    "sourceIds": [
      "gamefaqs-return-to-alexandria-71891",
      "jegged-return-to-alexandria-castle",
      "ffwiki-type-c"
    ],
    "formation": [
      {
        "enemyId": "enemy.type-c",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.return-to-alexandria.soldier-b-patrol",
    "chapterId": "disc-2.return-to-alexandria",
    "location": "Alexandria Castle hallways during the rescue and escape sequence",
    "sourceIds": [
      "gamefaqs-return-to-alexandria-71891",
      "jegged-return-to-alexandria-castle",
      "ffwiki-soldier-ix"
    ],
    "formation": [
      {
        "enemyId": "enemy.soldier-b",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.oeilvert.epitaph-pool",
    "chapterId": "disc-3.forgotten-continent",
    "location": "Oeilvert planetarium and interior rooms",
    "sourceIds": [
      "gamefaqs-forgotten-continent-71891",
      "jegged-oeilvert",
      "ffwiki-epitaph",
      "ffwiki-zidane-mirror",
      "ffwiki-dagger-mirror",
      "ffwiki-vivi-mirror",
      "ffwiki-steiner-mirror",
      "ffwiki-freya-mirror",
      "ffwiki-quina-mirror",
      "ffwiki-eiko-mirror",
      "ffwiki-amarant-mirror"
    ],
    "formation": [
      {
        "enemyId": "enemy.epitaph",
        "quantity": null
      },
      {
        "enemyId": "enemy.zidane-mirror",
        "quantity": null
      },
      {
        "enemyId": "enemy.dagger-mirror",
        "quantity": null
      },
      {
        "enemyId": "enemy.vivi-mirror",
        "quantity": null
      },
      {
        "enemyId": "enemy.steiner-mirror",
        "quantity": null
      },
      {
        "enemyId": "enemy.freya-mirror",
        "quantity": null
      },
      {
        "enemyId": "enemy.quina-mirror",
        "quantity": null
      },
      {
        "enemyId": "enemy.eiko-mirror",
        "quantity": null
      },
      {
        "enemyId": "enemy.amarant-mirror",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.aerial-exploration.vile-island-yan-pool",
    "chapterId": "disc-3.aerial-exploration",
    "location": "Vile Island forest and world-map terrain",
    "sourceIds": [
      "gamefaqs-aerial-exploration-71891",
      "ffwiki-yan"
    ],
    "formation": [
      {
        "enemyId": "enemy.yan",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.aerial-exploration.vile-island-friendly-yan",
    "chapterId": "disc-3.aerial-exploration",
    "location": "Vile Island forest after the other eight Friendly Creatures",
    "sourceIds": [
      "gamefaqs-friendly-creatures-71891",
      "gamefaqs-aerial-exploration-71891",
      "jegged-friendly-monsters",
      "ffwiki-yan"
    ],
    "formation": [
      {
        "enemyId": "enemy.friendly-yan",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.portal-to-another-world.ring-leader-pool",
    "chapterId": "disc-3.portal-to-another-world",
    "location": "Terra route screens before Bran Bal",
    "sourceIds": [
      "gamefaqs-portal-to-another-world-71891",
      "jegged-four-shrines-terra",
      "ffwiki-ring-leader"
    ],
    "formation": [
      {
        "enemyId": "enemy.ring-leader",
        "quantity": null
      }
    ]
  },
  {
    "id": "encounter.fossil-roo.armodullahan-chase",
    "chapterId": "disc-2.journey-to-outer-continent",
    "location": "Fossil Roo passage where Armodullahan gives chase",
    "sourceIds": [
      "gamefaqs-journey-to-outer-continent-71891",
      "jegged-fossil-roo",
      "ffwiki-armodullahan"
    ],
    "formation": [
      {
        "enemyId": "enemy.armodullahan",
        "quantity": 1
      }
    ]
  },
  {
    "id": "encounter.ragtime-mouse.world-map-forest-quiz",
    "chapterId": "disc-1.ice-cavern",
    "location": "World-map forests from the first post-Evil-Forest window through endgame",
    "sourceIds": [
      "gamefaqs-ragtime-mouse-71891",
      "rpgsite-ragtime-mouse",
      "rpgclassics-ragtime-mouse",
      "cour89-ragtime-quiz",
      "ffwiki-ragtime-mouse",
      "ffwiki-ragtime-true",
      "ffwiki-ragtime-false"
    ],
    "formation": [
      {
        "enemyId": "enemy.ragtime-mouse",
        "quantity": 1
      },
      {
        "enemyId": "enemy.ragtime-true",
        "quantity": 1
      },
      {
        "enemyId": "enemy.ragtime-false",
        "quantity": 1
      }
    ]
  }
];
