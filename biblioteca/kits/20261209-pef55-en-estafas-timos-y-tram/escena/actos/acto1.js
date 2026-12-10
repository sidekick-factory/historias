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
    "t": "p12"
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
  "de": "p14",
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
     "p14",
     "p29f"
    ]
   }
  },
  "efectos": [
   {
    "tipo": "brillos",
    "t": "p26",
    "sobre": "funcionario"
   }
  ]
 },
 {
  "plato": "alcantarilla",
  "de": "p30",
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
  "de": "p44",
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
    "t": "p50"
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
     "p44",
     "p53f"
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
    "t": "p50",
    "sobre": "cazador"
   }
  ]
 },
 {
  "plato": "ayuntamiento",
  "de": "p54",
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
    "t": "p67"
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
      "t": "p64",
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
     "p54",
     "p72f"
    ]
   }
  },
  "efectos": [
   {
    "tipo": "humo",
    "t": "p64",
    "sobre": "cazador"
   }
  ]
 },
 {
  "plato": "ayuntamiento",
  "de": "p73",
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
    "t": "p80"
   }
  ],
  "actores": {
   "funcionario": {
    "en": "sheriff",
    "mira": "der",
    "pose": "cruzados",
    "expresion": "orgulloso",
    "habla": [
     "p73",
     "p84f"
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
    "t": "p79",
    "sobre": "funcionario"
   }
  ]
 },
 {
  "plato": "ayuntamiento",
  "de": "p85",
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
    "t": "p92"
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
    "t": "p93",
    "sobre": "cazador"
   }
  ]
 },
 {
  "plato": "ayuntamiento",
  "de": "p97",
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
    "t": "p103"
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
      "t": "p103",
      "pose": "encoger",
      "expresion": "sospecha"
     }
    ]
   }
  },
  "efectos": [
   {
    "tipo": "estrellas",
    "t": "p99",
    "sobre": "funcionario"
   },
   {
    "tipo": "interrogacion",
    "t": "p103",
    "sobre": "funcionario"
   }
  ]
 },
 {
  "plato": "calle",
  "de": "p104",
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
    "t": "p107"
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
    "t": "p112",
    "sobre": "inspector"
   }
  ]
 },
 {
  "plato": "aldea",
  "de": "p113",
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
    "t": "p122"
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
    "t": "p116",
    "sobre": "aldeano"
   }
  ]
 },
 {
  "plato": "aldea",
  "de": "p123",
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
    "t": "p127"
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
      "t": "p125",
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
    "t": "p125",
    "sobre": "aldeano"
   }
  ]
 },
 {
  "plato": "calle",
  "de": "p130",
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
     "p130",
     "p135f"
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
    "t": "p131",
    "sobre": "inspector"
   }
  ]
 },
 {
  "plato": "ayuntamiento",
  "de": "p136",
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
    "t": "p140"
   }
  ],
  "actores": {
   "funcionario": {
    "en": "sheriff",
    "mira": "der",
    "pose": "pensar",
    "expresion": "pensativo",
    "habla": [
     "p136",
     "p143f"
    ]
   }
  },
  "luz": "interior_calido",
  "efectos": [
   {
    "tipo": "bombilla",
    "t": "p142",
    "sobre": "funcionario"
   }
  ]
 },
 {
  "plato": "ayuntamiento",
  "de": "p144",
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
    "t": "p148"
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
    "t": "p151",
    "sobre": "cazador"
   }
  ]
 },
 {
  "plato": "aldea",
  "de": "p152",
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
    "t": "p159"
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
     "p152",
     "p164f"
    ]
   }
  },
  "luz": "atardecer",
  "efectos": [
   {
    "tipo": "corazones",
    "t": "p164",
    "sobre": "aldeano"
   }
  ]
 },
 {
  "plato": "aldea",
  "de": "p165",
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
    "t": "p175"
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
      "t": "p167",
      "pose": "abrir",
      "expresion": "pillo"
     },
     {
      "t": "p172",
      "pose": "saludar",
      "expresion": "risa"
     }
    ]
   }
  },
  "efectos": [
   {
    "tipo": "destello",
    "t": "p167",
    "sobre": "cazador"
   },
   {
    "tipo": "corazones",
    "t": "p176",
    "sobre": "cazador"
   }
  ]
 },
 {
  "plato": "ayuntamiento",
  "de": "p177",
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
    "t": "p183"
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
      "t": "p179",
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
    "t": "p182",
    "sobre": "funcionario"
   }
  ]
 },
 {
  "plato": "aldea",
  "de": "p187",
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
    "t": "p198"
   }
  ],
  "actores": {
   "funcionario": {
    "en": "publico",
    "mira": "der",
    "pose": "encoger",
    "expresion": "sorpresa",
    "habla": [
     "p187",
     "p202f"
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
    "t": "p202",
    "sobre": "aldeano"
   },
   {
    "tipo": "exclamacion",
    "t": "p198",
    "sobre": "funcionario"
   }
  ]
 }
];
