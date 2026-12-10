// Los planos (ficha del motor con perillas, armados por código).
export default [
 {
  "plato": "calle",
  "de": 0,
  "camara": [
   {
    "a": [
     "funcionario",
     "cazador"
    ],
    "plano": "americano",
    "lado": 10,
    "altura": 4
   },
   {
    "a": "cazador",
    "plano": "primer",
    "lado": -15,
    "t": "p13"
   }
  ],
  "actores": {
   "funcionario": {
    "en": "primero",
    "mira": "der",
    "pose": "ofrecer",
    "expresion": "contento",
    "objeto": "moneda"
   },
   "cazador": {
    "en": "segundo",
    "mira": "izq",
    "pose": "sostener",
    "expresion": "codicia",
    "objeto": "saco"
   }
  },
  "efectos": [
   {
    "tipo": "monedas",
    "t": "p4",
    "sobre": "cazador"
   }
  ]
 },
 {
  "plato": "calle",
  "de": "p16",
  "camara": [
   {
    "a": "funcionario",
    "plano": "general",
    "lado": -20,
    "altura": 10
   },
   {
    "a": "funcionario",
    "plano": "conjunto",
    "lado": 20,
    "altura": 10,
    "t": "p23"
   }
  ],
  "actores": {
   "funcionario": {
    "en": "ella",
    "mira": "der",
    "pose": "senalar",
    "expresion": "orgulloso",
    "habla": [
     "p16",
     "p28f"
    ]
   }
  },
  "efectos": [
   {
    "tipo": "brillos",
    "t": "p25",
    "sobre": "funcionario"
   }
  ]
 },
 {
  "plato": "alcantarilla",
  "de": "p29",
  "camara": [
   {
    "a": "pasarela",
    "plano": "conjunto",
    "lado": 15,
    "altura": 3
   },
   {
    "a": "funcionario",
    "plano": "primer",
    "lado": -10,
    "t": "p41"
   }
  ],
  "actores": {
   "funcionario": {
    "en": "pasarela",
    "mira": "izq",
    "pose": "taparse",
    "expresion": "miedo",
    "acciones": [
     {
      "t": "p41",
      "pose": "atras",
      "expresion": "miedo",
      "tiembla": true
     }
    ]
   }
  },
  "luz": "interior_frio",
  "transicion": "fundido",
  "efectos": [
   {
    "tipo": "sudor",
    "t": "p41",
    "sobre": "funcionario"
   }
  ]
 },
 {
  "plato": "ayuntamiento",
  "de": "p45",
  "camara": [
   {
    "a": [
     "funcionario",
     "cazador"
    ],
    "plano": "medio",
    "lado": -15,
    "altura": 3
   },
   {
    "a": [
     "funcionario",
     "cazador"
    ],
    "plano": "primer",
    "lado": 15,
    "altura": 3,
    "t": "p51"
   }
  ],
  "actores": {
   "funcionario": {
    "en": "sheriff",
    "mira": "der",
    "pose": "ofrecer",
    "expresion": "contento",
    "objeto": "moneda",
    "habla": [
     "p45",
     "p54f"
    ]
   },
   "cazador": {
    "en": "conde",
    "mira": "izq",
    "pose": "abrir",
    "expresion": "codicia"
   }
  },
  "luz": "interior_calido",
  "efectos": [
   {
    "tipo": "monedas",
    "t": "p51",
    "sobre": "cazador"
   }
  ]
 },
 {
  "plato": "ayuntamiento",
  "de": "p55",
  "camara": [
   {
    "a": "cazador",
    "plano": "medio",
    "lado": 12,
    "altura": 2
   },
   {
    "a": "funcionario",
    "plano": "primer",
    "lado": -12,
    "t": "p68"
   }
  ],
  "actores": {
   "cazador": {
    "en": "puerta",
    "mira": "der",
    "pose": "sostener",
    "expresion": "asco",
    "objeto": "saco",
    "acciones": [
     {
      "t": "p65",
      "pose": "atras",
      "expresion": "asco"
     }
    ]
   },
   "funcionario": {
    "en": "sheriff",
    "mira": "izq",
    "pose": "alto",
    "expresion": "serio",
    "habla": [
     "p55",
     "p73f"
    ]
   }
  },
  "efectos": [
   {
    "tipo": "humo",
    "t": "p65",
    "sobre": "cazador"
   }
  ]
 },
 {
  "plato": "ayuntamiento",
  "de": "p75",
  "camara": [
   {
    "a": "funcionario",
    "plano": "primer",
    "lado": -10,
    "altura": 0
   },
   {
    "a": "funcionario",
    "plano": "detalle",
    "lado": 10,
    "altura": 0,
    "t": "p82"
   }
  ],
  "actores": {
   "funcionario": {
    "en": "sheriff",
    "mira": "der",
    "pose": "cruzados",
    "expresion": "orgulloso",
    "habla": [
     "p75",
     "p86f"
    ]
   },
   "cazador": {
    "en": "conde",
    "mira": "izq",
    "pose": "abajo",
    "expresion": "pillo"
   }
  },
  "efectos": [
   {
    "tipo": "brillos",
    "t": "p81",
    "sobre": "funcionario"
   }
  ]
 },
 {
  "plato": "ayuntamiento",
  "de": "p87",
  "camara": [
   {
    "a": [
     "cazador",
     "aldeano"
    ],
    "plano": "conjunto",
    "lado": 20,
    "altura": 6
   },
   {
    "a": [
     "cazador",
     "aldeano"
    ],
    "plano": "entero",
    "lado": -20,
    "altura": 6,
    "t": "p93"
   }
  ],
  "actores": {
   "cazador": {
    "en": "conde",
    "mira": "izq",
    "pose": "celebrar",
    "expresion": "risa",
    "objeto": "saco"
   },
   "aldeano": {
    "en": "puerta",
    "mira": "izq",
    "pose": "arriba",
    "expresion": "codicia",
    "objeto": "saco"
   }
  },
  "efectos": [
   {
    "tipo": "monedas",
    "t": "p94",
    "sobre": "cazador"
   }
  ]
 },
 {
  "plato": "ayuntamiento",
  "de": "p98",
  "camara": [
   {
    "a": "funcionario",
    "plano": "medio",
    "lado": 8,
    "altura": 2
   },
   {
    "a": "funcionario",
    "plano": "primer",
    "lado": -10,
    "t": "p105"
   }
  ],
  "actores": {
   "funcionario": {
    "en": "sheriff",
    "mira": "der",
    "pose": "celebrar",
    "expresion": "risa",
    "acciones": [
     {
      "t": "p105",
      "pose": "encoger",
      "expresion": "sospecha"
     }
    ]
   }
  },
  "efectos": [
   {
    "tipo": "estrellas",
    "t": "p100",
    "sobre": "funcionario"
   },
   {
    "tipo": "interrogacion",
    "t": "p105",
    "sobre": "funcionario"
   }
  ]
 },
 {
  "plato": "calle",
  "de": "p107",
  "camara": [
   {
    "a": "inspector",
    "plano": "americano",
    "lado": 15,
    "altura": 3
   },
   {
    "a": "inspector",
    "plano": "detalle",
    "lado": -8,
    "t": "p110"
   }
  ],
  "actores": {
   "inspector": {
    "en": "primero",
    "mira": "der",
    "pose": "senalar",
    "expresion": "sorpresa",
    "objeto": "lupa"
   }
  },
  "luz": "dia",
  "efectos": [
   {
    "tipo": "exclamacion",
    "t": "p115",
    "sobre": "inspector"
   }
  ]
 },
 {
  "plato": "aldea",
  "de": "p116",
  "camara": [
   {
    "a": "plaza",
    "plano": "general",
    "lado": -15,
    "altura": 8
   },
   {
    "a": "aldeano",
    "plano": "medio",
    "lado": 10,
    "t": "p125"
   }
  ],
  "actores": {
   "aldeano": {
    "en": "plaza",
    "mira": "der",
    "pose": "ofrecer",
    "expresion": "contento",
    "objeto": "cubo"
   },
   "cazador": {
    "en": "publico",
    "mira": "izq",
    "pose": "sostener",
    "expresion": "pillo"
   }
  },
  "luz": "atardecer",
  "efectos": [
   {
    "tipo": "corazones",
    "t": "p119",
    "sobre": "aldeano"
   }
  ]
 },
 {
  "plato": "aldea",
  "de": "p127",
  "camara": [
   {
    "a": "aldeano",
    "plano": "americano",
    "lado": 20,
    "altura": 3
   },
   {
    "a": "aldeano",
    "plano": "medio",
    "lado": -20,
    "altura": 3,
    "t": "p132"
   }
  ],
  "actores": {
   "aldeano": {
    "en": "plaza",
    "mira": "der",
    "pose": "sostener",
    "expresion": "pillo",
    "objeto": "saco",
    "acciones": [
     {
      "t": "p129",
      "pose": "empujar",
      "expresion": "nervioso",
      "anda": [
       -1.75,
       1.3,
       -4
      ],
      "dur": 1.0
     }
    ]
   }
  },
  "efectos": [
   {
    "tipo": "velocidad",
    "t": "p129",
    "sobre": "aldeano"
   }
  ]
 },
 {
  "plato": "calle",
  "de": "p136",
  "camara": [
   {
    "a": "inspector",
    "plano": "primer",
    "lado": -10,
    "altura": 2
   }
  ],
  "actores": {
   "inspector": {
    "en": "segundo",
    "mira": "izq",
    "pose": "rascar",
    "expresion": "pensativo",
    "habla": [
     "p136",
     "p141f"
    ]
   },
   "aldeano": {
    "en": "primero",
    "mira": "der",
    "pose": "cruzados",
    "expresion": "nervioso"
   }
  },
  "luz": "dia",
  "efectos": [
   {
    "tipo": "interrogacion",
    "t": "p137",
    "sobre": "inspector"
   }
  ]
 },
 {
  "plato": "ayuntamiento",
  "de": "p142",
  "camara": [
   {
    "a": "funcionario",
    "plano": "primer",
    "lado": 10,
    "altura": 0
   },
   {
    "a": "funcionario",
    "plano": "detalle",
    "lado": -10,
    "altura": 0,
    "t": "p146"
   }
  ],
  "actores": {
   "funcionario": {
    "en": "sheriff",
    "mira": "der",
    "pose": "pensar",
    "expresion": "pensativo",
    "habla": [
     "p142",
     "p149f"
    ]
   }
  },
  "luz": "interior_calido",
  "efectos": [
   {
    "tipo": "bombilla",
    "t": "p148",
    "sobre": "funcionario"
   }
  ]
 },
 {
  "plato": "ayuntamiento",
  "de": "p151",
  "camara": [
   {
    "a": "cazador",
    "plano": "detalle",
    "lado": 5,
    "altura": 0
   },
   {
    "a": "cazador",
    "plano": "detalle",
    "lado": -5,
    "altura": 0,
    "t": "p155"
   }
  ],
  "actores": {
   "cazador": {
    "en": "conde",
    "mira": "der",
    "pose": "sostener",
    "expresion": "codicia",
    "objeto": "moneda"
   }
  },
  "efectos": [
   {
    "tipo": "monedas",
    "t": "p158",
    "sobre": "cazador"
   }
  ]
 },
 {
  "plato": "aldea",
  "de": "p160",
  "camara": [
   {
    "a": [
     "aldeano",
     "cazador"
    ],
    "plano": "conjunto",
    "lado": -15,
    "altura": 5
   },
   {
    "a": [
     "aldeano",
     "cazador"
    ],
    "plano": "entero",
    "lado": 15,
    "altura": 5,
    "t": "p167"
   }
  ],
  "actores": {
   "aldeano": {
    "en": "plaza",
    "mira": "der",
    "pose": "ofrecer",
    "expresion": "codicia"
   },
   "cazador": {
    "en": "publico",
    "mira": "izq",
    "pose": "senalar",
    "expresion": "pillo",
    "habla": [
     "p160",
     "p172f"
    ]
   }
  },
  "luz": "atardecer",
  "efectos": [
   {
    "tipo": "corazones",
    "t": "p172",
    "sobre": "aldeano"
   }
  ]
 },
 {
  "plato": "aldea",
  "de": "p173",
  "camara": [
   {
    "a": "cazador",
    "plano": "medio",
    "lado": 12,
    "altura": 2
   },
   {
    "a": "cazador",
    "plano": "primer",
    "lado": -12,
    "t": "p182"
   }
  ],
  "actores": {
   "cazador": {
    "en": "plaza",
    "mira": "der",
    "pose": "sostener",
    "expresion": "guino",
    "objeto": "cubo",
    "acciones": [
     {
      "t": "p174",
      "pose": "abrir",
      "expresion": "pillo"
     },
     {
      "t": "p179",
      "pose": "saludar",
      "expresion": "risa"
     }
    ]
   }
  },
  "efectos": [
   {
    "tipo": "destello",
    "t": "p174",
    "sobre": "cazador"
   },
   {
    "tipo": "corazones",
    "t": "p183",
    "sobre": "cazador"
   }
  ]
 },
 {
  "plato": "ayuntamiento",
  "de": "p184",
  "camara": [
   {
    "a": "funcionario",
    "plano": "medio",
    "lado": -10,
    "altura": 3
   },
   {
    "a": "funcionario",
    "plano": "primer",
    "lado": 10,
    "altura": 3,
    "t": "p191"
   }
  ],
  "actores": {
   "funcionario": {
    "en": "sheriff",
    "mira": "der",
    "pose": "taparse",
    "expresion": "triste",
    "acciones": [
     {
      "t": "p186",
      "pose": "abajo",
      "expresion": "dolor"
     }
    ]
   },
   "inspector": {
    "en": "conde",
    "mira": "izq",
    "pose": "encoger",
    "expresion": "serio"
   }
  },
  "luz": "interior_frio",
  "transicion": "fundido",
  "efectos": [
   {
    "tipo": "enfado",
    "t": "p190",
    "sobre": "funcionario"
   }
  ]
 },
 {
  "plato": "aldea",
  "de": "p197",
  "camara": [
   {
    "a": "plaza",
    "plano": "general",
    "lado": 15,
    "altura": 10
   },
   {
    "a": "funcionario",
    "plano": "primer",
    "lado": -10,
    "t": "p210"
   }
  ],
  "actores": {
   "funcionario": {
    "en": "publico",
    "mira": "der",
    "pose": "encoger",
    "expresion": "sorpresa",
    "habla": [
     "p197",
     "p215f"
    ]
   },
   "aldeano": {
    "en": "plaza",
    "mira": "izq",
    "pose": "celebrar",
    "expresion": "risa"
   }
  },
  "luz": "noche",
  "transicion": "fundido",
  "efectos": [
   {
    "tipo": "monedas",
    "t": "p215",
    "sobre": "aldeano"
   },
   {
    "tipo": "exclamacion",
    "t": "p210",
    "sobre": "funcionario"
   }
  ]
 }
];
