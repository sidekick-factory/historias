// Los planos (ficha del motor con perillas, armados por código).
export default [
 {
  "plato": "juzgado",
  "de": 0,
  "camara": [
   {
    "a": "han",
    "plano": "medio",
    "lado": 10,
    "altura": 5
   },
   {
    "a": "juez",
    "plano": "primer",
    "lado": -12,
    "altura": 3,
    "t": "p8"
   }
  ],
  "actores": {
   "han": {
    "en": "caja",
    "mira": "izq",
    "pose": "cruzados",
    "expresion": "orgulloso"
   },
   "juez": {
    "en": "juez",
    "mira": "der",
    "pose": "alto",
    "expresion": "serio"
   }
  },
  "luz": "dia",
  "efectos": [
   {
    "tipo": "sudor",
    "t": "p11",
    "sobre": "han"
   }
  ]
 },
 {
  "plato": "salon",
  "de": "p14",
  "camara": [
   {
    "a": [
     "inspector",
     "nazi"
    ],
    "plano": "conjunto",
    "lado": -10,
    "altura": 6
   },
   {
    "a": "nazi",
    "plano": "medio",
    "lado": 15,
    "altura": 3,
    "t": "p21"
   }
  ],
  "actores": {
   "nazi": {
    "en": "retrato",
    "mira": "izq",
    "pose": "cruzados",
    "expresion": "orgulloso"
   },
   "inspector": {
    "en": "puerta",
    "mira": "der",
    "pose": "senalar",
    "expresion": "sorpresa",
    "objeto": "lupa"
   }
  },
  "luz": "noche",
  "transicion": "fundido",
  "efectos": [
   {
    "tipo": "exclamacion",
    "t": "p19",
    "sobre": "inspector"
   }
  ]
 },
 {
  "plato": "despacho",
  "de": "p28",
  "camara": [
   {
    "a": "inspector",
    "plano": "medio",
    "lado": -10,
    "altura": 4
   },
   {
    "a": "han",
    "plano": "primer",
    "lado": 12,
    "altura": 2,
    "t": "p32"
   }
  ],
  "actores": {
   "inspector": {
    "en": "escritorio",
    "mira": "der",
    "pose": "senalar",
    "expresion": "sospecha"
   },
   "han": {
    "en": "puerta",
    "mira": "izq",
    "pose": "abajo",
    "expresion": "neutro",
    "acciones": [
     {
      "t": "p32",
      "anda": [
       0,
       0,
       -1.5
      ],
      "dur": 1.0
     }
    ]
   }
  },
  "luz": "interior_calido",
  "efectos": [
   {
    "tipo": "interrogacion",
    "t": "p28",
    "sobre": "inspector"
   }
  ]
 },
 {
  "plato": "despacho",
  "de": "p39",
  "camara": [
   {
    "a": "han",
    "plano": "primer",
    "lado": -15,
    "altura": 3
   },
   {
    "a": "inspector",
    "plano": "primer",
    "lado": 15,
    "altura": 2,
    "t": "p51"
   }
  ],
  "actores": {
   "han": {
    "en": "centro",
    "mira": "der",
    "pose": "abajo",
    "expresion": "neutro",
    "acciones": [
     {
      "t": "p51",
      "expresion": "miedo"
     }
    ]
   },
   "inspector": {
    "en": "escritorio",
    "mira": "izq",
    "pose": "senalar",
    "expresion": "enfado",
    "habla": [
     "p39",
     "p51f"
    ]
   }
  },
  "luz": "interior_frio",
  "efectos": [
   {
    "tipo": "enfado",
    "t": "p45",
    "sobre": "inspector"
   }
  ]
 },
 {
  "plato": "despacho",
  "de": "p52",
  "camara": [
   {
    "a": "han",
    "plano": "primer",
    "lado": 10,
    "altura": 2
   },
   {
    "a": "han",
    "plano": "detalle",
    "lado": -10,
    "altura": 0,
    "t": "p60"
   }
  ],
  "actores": {
   "han": {
    "en": "centro",
    "mira": "der",
    "pose": "cruzados",
    "expresion": "pillo",
    "habla": [
     "p52",
     "p61f"
    ]
   },
   "inspector": {
    "en": "escritorio",
    "mira": "izq",
    "pose": "atras",
    "expresion": "sorpresa"
   }
  },
  "luz": "interior_calido",
  "efectos": [
   {
    "tipo": "brillos",
    "t": "p59",
    "sobre": "han"
   }
  ]
 },
 {
  "plato": "despacho",
  "de": "p63",
  "camara": [
   {
    "a": [
     "experto",
     "inspector"
    ],
    "plano": "conjunto",
    "lado": -12,
    "altura": 5
   },
   {
    "a": "experto",
    "plano": "primer",
    "lado": 12,
    "altura": 2,
    "t": "p74"
   }
  ],
  "actores": {
   "experto": {
    "en": "puerta",
    "mira": "izq",
    "pose": "senalar",
    "expresion": "risa",
    "habla": [
     "p63",
     "p76f"
    ]
   },
   "inspector": {
    "en": "escritorio",
    "mira": "izq",
    "pose": "cruzados",
    "expresion": "risa"
   },
   "han": {
    "en": "centro",
    "mira": "der",
    "pose": "encoger",
    "expresion": "triste"
   }
  },
  "luz": "interior_calido",
  "efectos": [
   {
    "tipo": "notas",
    "t": "p66",
    "sobre": "experto"
   }
  ]
 },
 {
  "plato": "museo",
  "de": "p78",
  "camara": [
   {
    "a": "experto",
    "plano": "medio",
    "lado": -10,
    "altura": 3
   },
   {
    "a": "experto",
    "plano": "primer",
    "lado": 10,
    "altura": 2,
    "t": "p88"
   }
  ],
  "actores": {
   "experto": {
    "en": "centro",
    "mira": "izq",
    "pose": "taparse",
    "expresion": "llorando"
   }
  },
  "luz": "interior_calido",
  "transicion": "fundido",
  "efectos": [
   {
    "tipo": "salpicadura",
    "t": "p89",
    "sobre": "experto"
   }
  ]
 },
 {
  "plato": "museo",
  "de": "p95",
  "camara": [
   {
    "a": "cofre",
    "plano": "medio",
    "lado": 15,
    "altura": 8
   },
   {
    "a": "experto",
    "plano": "medio",
    "lado": -10,
    "altura": 3,
    "t": "p104"
   }
  ],
  "actores": {
   "experto": {
    "en": "principe",
    "mira": "der",
    "pose": "ofrecer",
    "expresion": "contento",
    "objeto": "bolsa"
   }
  },
  "luz": "interior_calido",
  "efectos": [
   {
    "tipo": "monedas",
    "t": "p101",
    "sobre": "experto"
   }
  ]
 },
 {
  "plato": "salon",
  "de": "p105",
  "camara": [
   {
    "a": "nazi",
    "plano": "medio",
    "lado": 10,
    "altura": 4
   },
   {
    "a": "retrato",
    "plano": "general",
    "lado": -15,
    "altura": 10,
    "t": "p117"
   }
  ],
  "actores": {
   "nazi": {
    "en": "retrato",
    "mira": "izq",
    "pose": "sostener",
    "expresion": "codicia"
   }
  },
  "luz": "noche",
  "efectos": [
   {
    "tipo": "interrogacion",
    "t": "p109",
    "sobre": "nazi"
   }
  ]
 },
 {
  "plato": "estudio",
  "de": "p123",
  "camara": [
   {
    "a": "han",
    "plano": "medio",
    "lado": -12,
    "altura": 4
   },
   {
    "a": [
     "han",
     "inspector"
    ],
    "plano": "conjunto",
    "lado": 15,
    "altura": 8,
    "t": "p138"
   }
  ],
  "actores": {
   "han": {
    "en": "timador",
    "mira": "der",
    "pose": "arriba",
    "expresion": "serio",
    "acciones": [
     {
      "t": "p132",
      "pose": "sostener"
     }
    ]
   },
   "inspector": {
    "en": "colega",
    "mira": "izq",
    "pose": "cruzados",
    "expresion": "sospecha"
   }
  },
  "luz": "interior_calido",
  "efectos": [
   {
    "tipo": "brillos",
    "t": "p135",
    "sobre": "han"
   }
  ]
 },
 {
  "plato": "mente",
  "de": "p140",
  "camara": [
   {
    "a": "experto",
    "plano": "primer",
    "lado": 10,
    "altura": 2
   },
   {
    "a": "experto",
    "plano": "detalle",
    "lado": -10,
    "altura": 2,
    "t": "p145"
   }
  ],
  "actores": {
   "experto": {
    "en": "centro",
    "mira": "der",
    "pose": "pensar",
    "expresion": "pensativo"
   }
  },
  "luz": "noche",
  "transicion": "destello",
  "efectos": [
   {
    "tipo": "interrogacion",
    "t": "p141",
    "sobre": "experto"
   }
  ]
 },
 {
  "plato": "museo",
  "de": "p150",
  "camara": [
   {
    "a": "experto",
    "plano": "medio",
    "lado": -12,
    "altura": 3
   },
   {
    "a": "retrato",
    "plano": "detalle",
    "lado": 10,
    "altura": 0,
    "t": "p162"
   }
  ],
  "actores": {
   "experto": {
    "en": "centro",
    "mira": "der",
    "pose": "senalar",
    "expresion": "orgulloso",
    "habla": [
     "p150",
     "p162f"
    ]
   }
  },
  "luz": "interior_calido",
  "efectos": [
   {
    "tipo": "bombilla",
    "t": "p161",
    "sobre": "experto"
   }
  ]
 },
 {
  "plato": "estudio",
  "de": "p163",
  "camara": [
   {
    "a": "han",
    "plano": "primer",
    "lado": 10,
    "altura": 2
   },
   {
    "a": "han",
    "plano": "detalle",
    "lado": -10,
    "altura": 2,
    "t": "p173"
   }
  ],
  "actores": {
   "han": {
    "en": "timador",
    "mira": "izq",
    "pose": "cruzados",
    "expresion": "pillo"
   }
  },
  "luz": "interior_calido",
  "efectos": [
   {
    "tipo": "destello",
    "t": "p165",
    "sobre": "han"
   }
  ]
 },
 {
  "plato": "mente",
  "de": "p172",
  "camara": [
   {
    "a": "experto",
    "plano": "medio",
    "lado": -10,
    "altura": 8
   },
   {
    "a": "experto",
    "plano": "primer",
    "lado": 12,
    "altura": 2,
    "t": "p174"
   }
  ],
  "actores": {
   "experto": {
    "en": "centro",
    "mira": "der",
    "pose": "arriba",
    "expresion": "sorpresa"
   }
  },
  "luz": "dia",
  "transicion": "fundido",
  "efectos": [
   {
    "tipo": "brillos",
    "t": "p170",
    "sobre": "experto"
   },
   {
    "tipo": "bombilla",
    "t": "p179",
    "sobre": "experto"
   }
  ]
 },
 {
  "plato": "juzgado",
  "de": "p181",
  "camara": [
   {
    "a": "juez",
    "plano": "medio",
    "lado": -10,
    "altura": 4
   },
   {
    "a": "han",
    "plano": "medio",
    "lado": 12,
    "altura": 3,
    "t": "p188"
   }
  ],
  "actores": {
   "juez": {
    "en": "juez",
    "mira": "der",
    "pose": "senalar",
    "expresion": "serio",
    "habla": [
     "p181",
     "p188f"
    ]
   },
   "han": {
    "en": "caja",
    "mira": "izq",
    "pose": "abajo",
    "expresion": "neutro"
   }
  },
  "luz": "atardecer",
  "efectos": [
   {
    "tipo": "estrellas",
    "t": "p186",
    "sobre": "juez"
   }
  ]
 },
 {
  "plato": "museo",
  "de": "p189",
  "camara": [
   {
    "a": "experto",
    "plano": "medio",
    "lado": 10,
    "altura": 3
   },
   {
    "a": "nazi",
    "plano": "primer",
    "lado": -10,
    "altura": 2,
    "t": "p196"
   }
  ],
  "actores": {
   "experto": {
    "en": "centro",
    "mira": "der",
    "pose": "taparse",
    "expresion": "dolor"
   },
   "nazi": {
    "en": "cofre",
    "mira": "izq",
    "pose": "atras",
    "expresion": "enfado"
   }
  },
  "luz": "interior_frio",
  "efectos": [
   {
    "tipo": "humo",
    "t": "p193",
    "sobre": "experto"
   },
   {
    "tipo": "enfado",
    "t": "p204",
    "sobre": "nazi"
   }
  ]
 },
 {
  "plato": "juzgado",
  "de": "p206",
  "camara": [
   {
    "a": "han",
    "plano": "medio",
    "lado": 8,
    "altura": 4
   },
   {
    "a": "han",
    "plano": "primer",
    "lado": -10,
    "altura": 2,
    "t": "p214"
   }
  ],
  "actores": {
   "han": {
    "en": "caja",
    "mira": "izq",
    "pose": "celebrar",
    "expresion": "guino"
   }
  },
  "luz": "dia",
  "transicion": "fundido",
  "efectos": [
   {
    "tipo": "brillos",
    "t": "p206",
    "sobre": "han"
   }
  ]
 }
];
