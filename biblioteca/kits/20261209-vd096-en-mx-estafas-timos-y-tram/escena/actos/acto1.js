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
    "t": "p11"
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
    "t": "p11",
    "sobre": "Tabacalero"
   }
  ]
 },
 {
  "plato": "taberna",
  "de": "p14",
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
    "t": "p23"
   }
  ],
  "actores": {
   "Tabacalero": {
    "en": "tudor",
    "mira": "der",
    "pose": "senalar",
    "expresion": "enfado",
    "habla": [
     "p14",
     "p28f"
    ]
   },
   "Predicador": {
    "en": "mostrador",
    "mira": "izq",
    "pose": "arriba",
    "expresion": "grito",
    "habla": [
     "p14",
     "p28f"
    ]
   }
  },
  "efectos": [
   {
    "tipo": "enfado",
    "t": "p18",
    "sobre": "Tabacalero"
   }
  ]
 },
 {
  "plato": "taller",
  "de": "p29",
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
    "t": "p40"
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
      "t": "p31",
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
    "t": "p35",
    "sobre": "Gigante"
   }
  ]
 },
 {
  "plato": "taller",
  "de": "p41",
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
    "t": "p40"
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
    "t": "p43",
    "sobre": "Gigante"
   }
  ]
 },
 {
  "plato": "taller",
  "de": "p48",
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
    "t": "p40"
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
    "t": "p48",
    "sobre": "Gigante"
   },
   {
    "tipo": "humo",
    "t": "p48",
    "sobre": "Gigante"
   }
  ]
 },
 {
  "plato": "granja",
  "de": "p49",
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
    "t": "p57"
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
      "t": "p57",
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
    "t": "p57",
    "sobre": "Primo"
   }
  ]
 },
 {
  "plato": "granja",
  "de": "p60",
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
    "t": "p65"
   }
  ],
  "actores": {
   "Primo": {
    "en": "junto_caseta",
    "mira": "der",
    "pose": "senalar",
    "expresion": "serio",
    "habla": [
     "p60",
     "p68f"
    ]
   },
   "Peon": {
    "en": "pie_t1",
    "mira": "izq",
    "pose": "saludar",
    "expresion": "contento",
    "acciones": [
     {
      "t": "p66",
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
    "t": "p68",
    "sobre": "Peon"
   }
  ]
 },
 {
  "plato": "granja",
  "de": "p69",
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
    "t": "p77"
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
      "t": "p75",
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
    "t": "p70",
    "sobre": "Peon"
   },
   {
    "tipo": "exclamacion",
    "t": "p78",
    "sobre": "Primo"
   }
  ]
 },
 {
  "plato": "granja",
  "de": "p80",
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
    "t": "p88"
   }
  ],
  "actores": {
   "Profesor": {
    "en": "multitud",
    "mira": "izq",
    "pose": "senalar",
    "expresion": "risa",
    "habla": [
     "p80",
     "p93f"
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
    "t": "p82",
    "sobre": "Profesor"
   }
  ]
 },
 {
  "plato": "carpa",
  "de": "p94",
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
    "t": "p102"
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
    "t": "p97",
    "sobre": "Primo"
   },
   {
    "tipo": "billetes",
    "t": "p102",
    "sobre": "Peon"
   }
  ]
 },
 {
  "plato": "carpa",
  "de": "p108",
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
    "t": "p117"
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
     "p108",
     "p123f"
    ]
   },
   "Primo": {
    "en": "taquilla",
    "mira": "izq",
    "pose": "alto",
    "expresion": "enfado",
    "acciones": [
     {
      "t": "p118",
      "pose": "cruzados",
      "expresion": "enfado"
     }
    ]
   }
  },
  "efectos": [
   {
    "tipo": "monedas",
    "t": "p114",
    "sobre": "Circense"
   }
  ]
 },
 {
  "plato": "carpa",
  "de": "p120",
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
    "t": "p117"
   }
  ],
  "actores": {
   "Circense": {
    "en": "entrada",
    "mira": "der",
    "pose": "senalar",
    "expresion": "pillo",
    "habla": [
     "p120",
     "p123f"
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
    "t": "p123",
    "sobre": "Circense"
   }
  ]
 },
 {
  "plato": "juzgado",
  "de": "p124",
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
    "t": "p130"
   }
  ],
  "actores": {
   "Circense": {
    "en": "abogado1",
    "mira": "der",
    "pose": "senalar",
    "expresion": "grito",
    "habla": [
     "p124",
     "p135f"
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
    "t": "p126",
    "sobre": "Circense"
   }
  ]
 },
 {
  "plato": "mente",
  "de": "p136",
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
    "t": "p143",
    "sobre": "Peon"
   }
  ]
 },
 {
  "plato": "mente",
  "de": "p145",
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
    "t": "p163"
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
      "t": "p154",
      "pose": "frotar",
      "expresion": "codicia"
     }
    ]
   }
  },
  "efectos": [
   {
    "tipo": "bombilla",
    "t": "p163",
    "sobre": "Peon"
   }
  ]
 },
 {
  "plato": "restaurante",
  "de": "p165",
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
    "t": "p177"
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
      "t": "p175",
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
    "t": "p173",
    "sobre": "Primo"
   }
  ]
 },
 {
  "plato": "juzgado",
  "de": "p178",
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
    "t": "p186"
   }
  ],
  "actores": {
   "Tabacalero": {
    "en": "caja",
    "mira": "der",
    "pose": "abrir",
    "expresion": "triste",
    "habla": [
     "p178",
     "p197f"
    ],
    "acciones": [
     {
      "t": "p182",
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
     "p178",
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
    "t": "p182",
    "sobre": "Tabacalero"
   }
  ]
 },
 {
  "plato": "juzgado",
  "de": "p199",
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
    "t": "p202"
   }
  ],
  "actores": {
   "Juez": {
    "en": "juez",
    "mira": "izq",
    "pose": "senalar",
    "expresion": "serio",
    "habla": [
     "p199",
     "p212f"
    ]
   },
   "Circense": {
    "en": "abogado1",
    "mira": "der",
    "pose": "taparse",
    "expresion": "llorando",
    "acciones": [
     {
      "t": "p201",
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
    "t": "p201",
    "sobre": "Circense"
   }
  ]
 },
 {
  "plato": "carpa",
  "de": "p213",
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
    "t": "p226"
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
    "t": "p226",
    "sobre": "Tabacalero"
   },
   {
    "tipo": "brillos",
    "t": "p223",
    "sobre": "Gigante"
   }
  ]
 }
];
