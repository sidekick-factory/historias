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
    "t": "p9"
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
    "t": "p12",
    "sobre": "han"
   }
  ]
 },
 {
  "plato": "salon",
  "de": "p15",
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
    "t": "p24"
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
    "t": "p22",
    "sobre": "inspector"
   }
  ]
 },
 {
  "plato": "despacho",
  "de": "p32",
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
    "t": "p36"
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
      "t": "p36",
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
    "t": "p32",
    "sobre": "inspector"
   }
  ]
 },
 {
  "plato": "despacho",
  "de": "p42",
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
    "t": "p55"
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
      "t": "p55",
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
     "p42",
     "p55f"
    ]
   }
  },
  "luz": "interior_frio",
  "efectos": [
   {
    "tipo": "enfado",
    "t": "p49",
    "sobre": "inspector"
   }
  ]
 },
 {
  "plato": "despacho",
  "de": "p56",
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
    "t": "p64"
   }
  ],
  "actores": {
   "han": {
    "en": "centro",
    "mira": "der",
    "pose": "cruzados",
    "expresion": "pillo",
    "habla": [
     "p56",
     "p65f"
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
    "t": "p63",
    "sobre": "han"
   }
  ]
 },
 {
  "plato": "despacho",
  "de": "p66",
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
    "t": "p76"
   }
  ],
  "actores": {
   "experto": {
    "en": "puerta",
    "mira": "izq",
    "pose": "senalar",
    "expresion": "risa",
    "habla": [
     "p66",
     "p78f"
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
    "t": "p69",
    "sobre": "experto"
   }
  ]
 },
 {
  "plato": "museo",
  "de": "p79",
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
    "t": "p91"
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
    "t": "p93",
    "sobre": "experto"
   }
  ]
 },
 {
  "plato": "museo",
  "de": "p99",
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
    "t": "p109"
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
    "t": "p106",
    "sobre": "experto"
   }
  ]
 },
 {
  "plato": "salon",
  "de": "p110",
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
    "t": "p122"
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
    "t": "p114",
    "sobre": "nazi"
   }
  ]
 },
 {
  "plato": "estudio",
  "de": "p128",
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
    "t": "p143"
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
      "t": "p137",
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
    "t": "p140",
    "sobre": "han"
   }
  ]
 },
 {
  "plato": "mente",
  "de": "p144",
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
    "t": "p148"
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
    "t": "p145",
    "sobre": "experto"
   }
  ]
 },
 {
  "plato": "museo",
  "de": "p152",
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
    "t": "p164"
   }
  ],
  "actores": {
   "experto": {
    "en": "centro",
    "mira": "der",
    "pose": "senalar",
    "expresion": "orgulloso",
    "habla": [
     "p152",
     "p164f"
    ]
   }
  },
  "luz": "interior_calido",
  "efectos": [
   {
    "tipo": "bombilla",
    "t": "p163",
    "sobre": "experto"
   }
  ]
 },
 {
  "plato": "estudio",
  "de": "p165",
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
    "t": "p177"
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
    "t": "p168",
    "sobre": "han"
   }
  ]
 },
 {
  "plato": "mente",
  "de": "p176",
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
    "t": "p178"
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
    "t": "p173",
    "sobre": "experto"
   },
   {
    "tipo": "bombilla",
    "t": "p183",
    "sobre": "experto"
   }
  ]
 },
 {
  "plato": "juzgado",
  "de": "p185",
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
    "t": "p193"
   }
  ],
  "actores": {
   "juez": {
    "en": "juez",
    "mira": "der",
    "pose": "senalar",
    "expresion": "serio",
    "habla": [
     "p185",
     "p193f"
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
    "t": "p191",
    "sobre": "juez"
   }
  ]
 },
 {
  "plato": "museo",
  "de": "p194",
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
    "t": "p201"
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
    "t": "p198",
    "sobre": "experto"
   },
   {
    "tipo": "enfado",
    "t": "p209",
    "sobre": "nazi"
   }
  ]
 },
 {
  "plato": "juzgado",
  "de": "p210",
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
    "t": "p216"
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
    "t": "p210",
    "sobre": "han"
   }
  ]
 }
];
