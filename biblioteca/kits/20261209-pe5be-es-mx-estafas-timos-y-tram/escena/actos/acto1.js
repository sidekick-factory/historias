// Los planos (ficha del motor con perillas, armados por código).
export default [
 {
  "plato": "granja",
  "de": 0,
  "camara": [
   {
    "a": [
     "Gigante",
     "Tabacalero"
    ],
    "plano": "general",
    "lado": 15,
    "altura": 8
   },
   {
    "a": "Tabacalero",
    "plano": "primer",
    "lado": -12,
    "altura": 3,
    "t": "p12"
   }
  ],
  "actores": {
   "Gigante": {
    "en": "centro",
    "mira": "izq",
    "pose": "cruzados",
    "expresion": "serio"
   },
   "Tabacalero": {
    "en": "entrada",
    "mira": "der",
    "pose": "cruzados",
    "expresion": "orgulloso"
   },
   "Primo": {
    "en": "multitud",
    "mira": "izq",
    "pose": "celebrar",
    "expresion": "contento"
   }
  },
  "luz": "dia",
  "efectos": [
   {
    "tipo": "monedas",
    "t": "p12",
    "sobre": "Tabacalero"
   }
  ]
 },
 {
  "plato": "taberna",
  "de": "p15",
  "camara": [
   {
    "a": [
     "Tabacalero",
     "Predicador"
    ],
    "plano": "medio",
    "lado": -10,
    "altura": 4
   },
   {
    "a": "Predicador",
    "plano": "primer",
    "lado": 15,
    "altura": 2,
    "t": "p24"
   }
  ],
  "actores": {
   "Tabacalero": {
    "en": "tudor",
    "mira": "der",
    "pose": "senalar",
    "expresion": "enfado",
    "habla": [
     "p15",
     "p29f"
    ]
   },
   "Predicador": {
    "en": "mostrador",
    "mira": "izq",
    "pose": "arriba",
    "expresion": "grito",
    "habla": [
     "p15",
     "p29f"
    ]
   }
  },
  "efectos": [
   {
    "tipo": "enfado",
    "t": "p19",
    "sobre": "Tabacalero"
   }
  ]
 },
 {
  "plato": "taller",
  "de": "p30",
  "camara": [
   {
    "a": [
     "Tabacalero",
     "Gigante"
    ],
    "plano": "entero",
    "lado": 20,
    "altura": 6
   },
   {
    "a": [
     "Tabacalero",
     "Gigante"
    ],
    "plano": "americano",
    "lado": -20,
    "altura": 6,
    "t": "p43"
   }
  ],
  "actores": {
   "Tabacalero": {
    "en": "timador",
    "mira": "der",
    "pose": "senalar",
    "expresion": "pillo",
    "acciones": [
     {
      "t": "p33",
      "pose": "empujar",
      "expresion": "pillo"
     }
    ]
   },
   "Gigante": {
    "en": "centro",
    "mira": "izq",
    "pose": "cruzados",
    "expresion": "neutro"
   }
  },
  "luz": "interior_frio",
  "efectos": [
   {
    "tipo": "polvo",
    "t": "p37",
    "sobre": "Gigante"
   }
  ]
 },
 {
  "plato": "taller",
  "de": "p44",
  "camara": [
   {
    "a": "Gigante",
    "plano": "detalle",
    "lado": -20,
    "altura": 5
   },
   {
    "a": "Gigante",
    "plano": "detalle",
    "lado": 20,
    "altura": 5,
    "t": "p43"
   }
  ],
  "actores": {
   "Tabacalero": {
    "en": "timador",
    "mira": "der",
    "pose": "empujar",
    "expresion": "serio",
    "objeto": "martillo"
   },
   "Gigante": {
    "en": "centro",
    "mira": "izq",
    "pose": "cruzados",
    "expresion": "dolor"
   }
  },
  "efectos": [
   {
    "tipo": "chispas",
    "t": "p47",
    "sobre": "Gigante"
   }
  ]
 },
 {
  "plato": "taller",
  "de": "p52",
  "camara": [
   {
    "a": [
     "Tabacalero",
     "Gigante"
    ],
    "plano": "medio",
    "lado": 10,
    "altura": 3
   },
   {
    "a": [
     "Tabacalero",
     "Gigante"
    ],
    "plano": "primer",
    "lado": -10,
    "altura": 3,
    "t": "p43"
   }
  ],
  "actores": {
   "Tabacalero": {
    "en": "timador",
    "mira": "der",
    "pose": "ofrecer",
    "expresion": "risa",
    "objeto": "cubo"
   },
   "Gigante": {
    "en": "centro",
    "mira": "izq",
    "pose": "cruzados",
    "expresion": "asco"
   }
  },
  "efectos": [
   {
    "tipo": "salpicadura",
    "t": "p52",
    "sobre": "Gigante"
   },
   {
    "tipo": "humo",
    "t": "p52",
    "sobre": "Gigante"
   }
  ]
 },
 {
  "plato": "granja",
  "de": "p53",
  "camara": [
   {
    "a": [
     "Tabacalero",
     "Primo"
    ],
    "plano": "conjunto",
    "lado": -20,
    "altura": 10
   },
   {
    "a": "Tabacalero",
    "plano": "medio",
    "lado": 10,
    "altura": 2,
    "t": "p62"
   }
  ],
  "actores": {
   "Tabacalero": {
    "en": "pie_t1",
    "mira": "der",
    "pose": "empujar",
    "expresion": "pillo",
    "acciones": [
     {
      "t": "p62",
      "pose": "cruzados",
      "expresion": "aburrido"
     }
    ]
   },
   "Primo": {
    "en": "junto_caseta",
    "mira": "izq",
    "pose": "cruzados",
    "expresion": "dormido"
   },
   "Gigante": {
    "en": "pie_t1",
    "mira": "izq",
    "pose": "cruzados",
    "expresion": "neutro"
   }
  },
  "luz": "noche",
  "transicion": "fundido",
  "efectos": [
   {
    "tipo": "zetas",
    "t": "p62",
    "sobre": "Primo"
   }
  ]
 },
 {
  "plato": "granja",
  "de": "p65",
  "camara": [
   {
    "a": [
     "Primo",
     "Peon"
    ],
    "plano": "americano",
    "lado": -15,
    "altura": 4
   },
   {
    "a": [
     "Primo",
     "Peon"
    ],
    "plano": "medio",
    "lado": 15,
    "altura": 4,
    "t": "p71"
   }
  ],
  "actores": {
   "Primo": {
    "en": "junto_caseta",
    "mira": "der",
    "pose": "senalar",
    "expresion": "serio",
    "habla": [
     "p65",
     "p74f"
    ]
   },
   "Peon": {
    "en": "pie_t1",
    "mira": "izq",
    "pose": "saludar",
    "expresion": "contento",
    "acciones": [
     {
      "t": "p72",
      "pose": "empujar",
      "expresion": "nervioso"
     }
    ]
   }
  },
  "luz": "dia",
  "transicion": "fundido",
  "efectos": [
   {
    "tipo": "polvo",
    "t": "p74",
    "sobre": "Peon"
   }
  ]
 },
 {
  "plato": "granja",
  "de": "p75",
  "camara": [
   {
    "a": "Peon",
    "plano": "medio",
    "lado": -10,
    "altura": 4
   },
   {
    "a": "Gigante",
    "plano": "detalle",
    "lado": 15,
    "altura": -5,
    "t": "p82"
   }
  ],
  "actores": {
   "Peon": {
    "en": "pie_t1",
    "mira": "der",
    "pose": "empujar",
    "expresion": "sorpresa",
    "acciones": [
     {
      "t": "p80",
      "pose": "atras",
      "expresion": "miedo",
      "salta": 0.4
     }
    ]
   },
   "Primo": {
    "en": "junto_caseta",
    "mira": "izq",
    "pose": "taparse",
    "expresion": "miedo"
   },
   "Gigante": {
    "en": "valvula_t1",
    "mira": "izq",
    "pose": "cruzados",
    "expresion": "serio"
   }
  },
  "efectos": [
   {
    "tipo": "polvo",
    "t": "p76",
    "sobre": "Peon"
   },
   {
    "tipo": "exclamacion",
    "t": "p83",
    "sobre": "Primo"
   }
  ]
 },
 {
  "plato": "granja",
  "de": "p84",
  "camara": [
   {
    "a": [
     "Profesor",
     "Gigante"
    ],
    "plano": "medio",
    "lado": -15,
    "altura": 3
   },
   {
    "a": "Profesor",
    "plano": "primer",
    "lado": 12,
    "altura": 1,
    "t": "p93"
   }
  ],
  "actores": {
   "Profesor": {
    "en": "multitud",
    "mira": "izq",
    "pose": "senalar",
    "expresion": "risa",
    "habla": [
     "p84",
     "p98f"
    ]
   },
   "Gigante": {
    "en": "centro",
    "mira": "der",
    "pose": "cruzados",
    "expresion": "serio"
   },
   "Primo": {
    "en": "junto_caseta",
    "mira": "der",
    "pose": "encoger",
    "expresion": "triste"
   }
  },
  "efectos": [
   {
    "tipo": "interrogacion",
    "t": "p87",
    "sobre": "Profesor"
   }
  ]
 },
 {
  "plato": "carpa",
  "de": "p99",
  "camara": [
   {
    "a": [
     "Primo"
    ],
    "plano": "general",
    "lado": -25,
    "altura": 10
   },
   {
    "a": "Tabacalero",
    "plano": "medio",
    "lado": 10,
    "altura": 3,
    "t": "p109"
   }
  ],
  "actores": {
   "Primo": {
    "en": "taquilla",
    "mira": "der",
    "pose": "ofrecer",
    "expresion": "codicia",
    "objeto": "moneda"
   },
   "Tabacalero": {
    "en": "centro",
    "mira": "izq",
    "pose": "celebrar",
    "expresion": "risa"
   },
   "Gigante": {
    "en": "plataforma",
    "mira": "izq",
    "pose": "cruzados",
    "expresion": "serio"
   },
   "Peon": {
    "en": "fila",
    "mira": "izq",
    "pose": "ofrecer",
    "expresion": "contento",
    "objeto": "billete"
   }
  },
  "luz": "atardecer",
  "transicion": "barrido",
  "efectos": [
   {
    "tipo": "monedas",
    "t": "p103",
    "sobre": "Primo"
   },
   {
    "tipo": "billetes",
    "t": "p109",
    "sobre": "Peon"
   }
  ]
 },
 {
  "plato": "carpa",
  "de": "p115",
  "camara": [
   {
    "a": [
     "Circense",
     "Primo"
    ],
    "plano": "medio",
    "lado": -10,
    "altura": 3
   },
   {
    "a": [
     "Circense",
     "Primo"
    ],
    "plano": "primer",
    "lado": 10,
    "altura": 3,
    "t": "p125"
   }
  ],
  "actores": {
   "Circense": {
    "en": "entrada",
    "mira": "der",
    "pose": "ofrecer",
    "expresion": "codicia",
    "objeto": "maletin",
    "habla": [
     "p115",
     "p131f"
    ]
   },
   "Primo": {
    "en": "taquilla",
    "mira": "izq",
    "pose": "alto",
    "expresion": "enfado",
    "acciones": [
     {
      "t": "p126",
      "pose": "cruzados",
      "expresion": "enfado"
     }
    ]
   }
  },
  "efectos": [
   {
    "tipo": "monedas",
    "t": "p122",
    "sobre": "Circense"
   }
  ]
 },
 {
  "plato": "carpa",
  "de": "p128",
  "camara": [
   {
    "a": "Circense",
    "plano": "primer",
    "lado": 15,
    "altura": 2
   },
   {
    "a": "Circense",
    "plano": "detalle",
    "lado": -15,
    "altura": 2,
    "t": "p125"
   }
  ],
  "actores": {
   "Circense": {
    "en": "entrada",
    "mira": "der",
    "pose": "senalar",
    "expresion": "pillo",
    "habla": [
     "p128",
     "p131f"
    ]
   },
   "Primo": {
    "en": "taquilla",
    "mira": "izq",
    "pose": "cruzados",
    "expresion": "sospecha"
   }
  },
  "efectos": [
   {
    "tipo": "bombilla",
    "t": "p131",
    "sobre": "Circense"
   }
  ]
 },
 {
  "plato": "juzgado",
  "de": "p132",
  "camara": [
   {
    "a": [
     "Circense",
     "Tabacalero"
    ],
    "plano": "americano",
    "lado": -20,
    "altura": 5
   },
   {
    "a": "Circense",
    "plano": "primer",
    "lado": 15,
    "altura": 2,
    "t": "p139"
   }
  ],
  "actores": {
   "Circense": {
    "en": "abogado1",
    "mira": "der",
    "pose": "senalar",
    "expresion": "grito",
    "habla": [
     "p132",
     "p144f"
    ]
   },
   "Tabacalero": {
    "en": "abogado2",
    "mira": "izq",
    "pose": "cruzados",
    "expresion": "sospecha"
   },
   "Juez": {
    "en": "juez",
    "mira": "der",
    "pose": "cruzados",
    "expresion": "serio"
   }
  },
  "luz": "dia",
  "efectos": [
   {
    "tipo": "enfado",
    "t": "p135",
    "sobre": "Circense"
   }
  ]
 },
 {
  "plato": "mente",
  "de": "p145",
  "camara": [
   {
    "a": "Peon",
    "plano": "primer",
    "lado": 10,
    "altura": 2
   }
  ],
  "actores": {
   "Peon": {
    "en": "ruben",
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
    "t": "p149",
    "sobre": "Peon"
   }
  ]
 },
 {
  "plato": "mente",
  "de": "p150",
  "camara": [
   {
    "a": [
     "Peon",
     "Primo"
    ],
    "plano": "medio",
    "lado": -15,
    "altura": 3
   },
   {
    "a": "Primo",
    "plano": "primer",
    "lado": 15,
    "altura": 2,
    "t": "p166"
   }
  ],
  "actores": {
   "Peon": {
    "en": "ruben",
    "mira": "der",
    "pose": "senalar",
    "expresion": "sorpresa",
    "objeto": "lupa"
   },
   "Primo": {
    "en": "tito",
    "mira": "izq",
    "pose": "pensar",
    "expresion": "codicia",
    "acciones": [
     {
      "t": "p158",
      "pose": "frotar",
      "expresion": "codicia"
     }
    ]
   }
  },
  "efectos": [
   {
    "tipo": "bombilla",
    "t": "p166",
    "sobre": "Peon"
   }
  ]
 },
 {
  "plato": "restaurante",
  "de": "p167",
  "camara": [
   {
    "a": [
     "Peon",
     "Primo"
    ],
    "plano": "conjunto",
    "lado": 20,
    "altura": 8
   },
   {
    "a": "Peon",
    "plano": "primer",
    "lado": -10,
    "altura": 2,
    "t": "p179"
   }
  ],
  "actores": {
   "Peon": {
    "en": "centro",
    "mira": "der",
    "pose": "senalar",
    "expresion": "pensativo",
    "acciones": [
     {
      "t": "p177",
      "pose": "rascar",
      "expresion": "pensativo"
     }
    ]
   },
   "Primo": {
    "en": "copas",
    "mira": "izq",
    "pose": "cruzados",
    "expresion": "contento"
   }
  },
  "luz": "interior_calido",
  "efectos": [
   {
    "tipo": "interrogacion",
    "t": "p175",
    "sobre": "Primo"
   }
  ]
 },
 {
  "plato": "juzgado",
  "de": "p180",
  "camara": [
   {
    "a": "Tabacalero",
    "plano": "medio",
    "lado": -12,
    "altura": 3
   },
   {
    "a": "Juez",
    "plano": "primer",
    "lado": 12,
    "altura": -2,
    "t": "p187"
   }
  ],
  "actores": {
   "Tabacalero": {
    "en": "caja",
    "mira": "der",
    "pose": "abrir",
    "expresion": "triste",
    "habla": [
     "p180",
     "p197f"
    ],
    "acciones": [
     {
      "t": "p184",
      "pose": "encoger",
      "expresion": "nervioso"
     }
    ]
   },
   "Juez": {
    "en": "juez",
    "mira": "izq",
    "pose": "alto",
    "expresion": "serio",
    "habla": [
     "p180",
     "p197f"
    ]
   },
   "Circense": {
    "en": "abogado1",
    "mira": "der",
    "pose": "cruzados",
    "expresion": "sospecha"
   }
  },
  "luz": "dia",
  "efectos": [
   {
    "tipo": "sudor",
    "t": "p184",
    "sobre": "Tabacalero"
   }
  ]
 },
 {
  "plato": "juzgado",
  "de": "p198",
  "camara": [
   {
    "a": [
     "Circense",
     "Juez"
    ],
    "plano": "americano",
    "lado": 15,
    "altura": 4
   },
   {
    "a": "Circense",
    "plano": "primer",
    "lado": -10,
    "altura": 2,
    "t": "p201"
   }
  ],
  "actores": {
   "Juez": {
    "en": "juez",
    "mira": "izq",
    "pose": "senalar",
    "expresion": "serio",
    "habla": [
     "p198",
     "p211f"
    ]
   },
   "Circense": {
    "en": "abogado1",
    "mira": "der",
    "pose": "taparse",
    "expresion": "llorando",
    "acciones": [
     {
      "t": "p200",
      "pose": "atras",
      "expresion": "dolor",
      "cae": true
     }
    ]
   },
   "Tabacalero": {
    "en": "abogado2",
    "mira": "izq",
    "pose": "celebrar",
    "expresion": "risa"
   }
  },
  "efectos": [
   {
    "tipo": "estrellas",
    "t": "p200",
    "sobre": "Circense"
   }
  ]
 },
 {
  "plato": "carpa",
  "de": "p212",
  "camara": [
   {
    "a": [
     "Gigante",
     "Tabacalero"
    ],
    "plano": "general",
    "lado": -20,
    "altura": 12
   },
   {
    "a": "Tabacalero",
    "plano": "primer",
    "lado": 10,
    "altura": 2,
    "t": "p224"
   }
  ],
  "actores": {
   "Gigante": {
    "en": "plataforma",
    "mira": "izq",
    "pose": "cruzados",
    "expresion": "serio"
   },
   "Tabacalero": {
    "en": "centro",
    "mira": "izq",
    "pose": "saludar",
    "expresion": "guino"
   }
  },
  "luz": "noche",
  "transicion": "fundido",
  "efectos": [
   {
    "tipo": "destello",
    "t": "p224",
    "sobre": "Tabacalero"
   },
   {
    "tipo": "brillos",
    "t": "p221",
    "sobre": "Gigante"
   }
  ]
 }
];
