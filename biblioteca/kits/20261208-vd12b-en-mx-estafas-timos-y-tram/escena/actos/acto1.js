// Los planos (ficha del motor con perillas, armados por código).
export default [
 {
  "plato": "granja",
  "de": 0,
  "camara": [
   {
    "a": "tipo",
    "plano": "medio",
    "lado": 10,
    "altura": 5
   },
   {
    "a": "tipo",
    "plano": "primer",
    "lado": -10,
    "altura": 5,
    "t": "p8"
   }
  ],
  "actores": {
   "tipo": {
    "en": "valvula_t1",
    "mira": "der",
    "pose": "sostener",
    "expresion": "pillo",
    "acciones": [
     {
      "t": "p4",
      "pose": "empujar",
      "expresion": "pillo"
     }
    ]
   }
  },
  "luz": "dia",
  "efectos": [
   {
    "tipo": "salpicadura",
    "t": "p4",
    "sobre": "tipo"
   }
  ]
 },
 {
  "plato": "banco",
  "de": "p7",
  "camara": [
   {
    "a": [
     "banquero1",
     "tipo"
    ],
    "plano": "medio",
    "lado": -10,
    "altura": 4
   },
   {
    "a": [
     "banquero1",
     "tipo"
    ],
    "plano": "primer",
    "lado": 10,
    "altura": 4,
    "t": "p8"
   }
  ],
  "actores": {
   "banquero1": {
    "en": "cajero",
    "mira": "der",
    "pose": "ofrecer",
    "expresion": "contento",
    "objeto": "billete"
   },
   "tipo": {
    "en": "cliente",
    "mira": "izq",
    "pose": "sostener",
    "expresion": "pillo"
   }
  },
  "luz": "interior_calido",
  "efectos": [
   {
    "tipo": "billetes",
    "t": "p10",
    "sobre": "banquero1"
   }
  ]
 },
 {
  "plato": "granja",
  "de": "p15",
  "camara": [
   {
    "a": "tipo",
    "plano": "americano",
    "lado": -12,
    "altura": 6
   },
   {
    "a": "tipo",
    "plano": "primer",
    "lado": 8,
    "t": "p28"
   }
  ],
  "actores": {
   "tipo": {
    "en": "centro",
    "mira": "der",
    "pose": "senalar",
    "expresion": "contento",
    "acciones": [
     {
      "t": "p28",
      "pose": "encoger",
      "expresion": "nervioso"
     }
    ]
   }
  },
  "luz": "dia",
  "efectos": [
   {
    "tipo": "sudor",
    "t": "p28",
    "sobre": "tipo"
   }
  ]
 },
 {
  "plato": "granja",
  "de": "p33",
  "camara": [
   {
    "a": "inspector",
    "plano": "entero",
    "lado": 15,
    "altura": 4
   },
   {
    "a": "inspector",
    "plano": "americano",
    "lado": -15,
    "altura": 4,
    "t": "p38"
   }
  ],
  "actores": {
   "inspector": {
    "en": "entrada",
    "mira": "der",
    "pose": "sostener",
    "expresion": "serio",
    "acciones": [
     {
      "t": "p38",
      "pose": "senalar",
      "expresion": "serio",
      "anda": [
       1.2,
       0,
       4.6
      ],
      "dur": 1.0
     }
    ]
   }
  }
 },
 {
  "plato": "techo",
  "de": "p43",
  "camara": [
   {
    "a": "inspector",
    "plano": "medio",
    "lado": -15,
    "altura": 10
   },
   {
    "a": "inspector",
    "plano": "detalle",
    "lado": 5,
    "t": "p55"
   }
  ],
  "actores": {
   "inspector": {
    "en": "obrero",
    "mira": "der",
    "pose": "abrir",
    "expresion": "serio",
    "acciones": [
     {
      "t": "p48",
      "pose": "abajo",
      "expresion": "serio"
     },
     {
      "t": "p55",
      "pose": "arriba",
      "expresion": "sorpresa"
     }
    ]
   }
  },
  "luz": "dia",
  "efectos": [
   {
    "tipo": "salpicadura",
    "t": "p55",
    "sobre": "inspector"
   }
  ]
 },
 {
  "plato": "techo",
  "de": "p59",
  "camara": [
   {
    "a": "inspector",
    "plano": "primer",
    "lado": 8,
    "altura": 3
   },
   {
    "a": "inspector",
    "plano": "detalle",
    "lado": -8,
    "altura": 3,
    "t": "p64"
   }
  ],
  "actores": {
   "inspector": {
    "en": "obrero",
    "mira": "der",
    "pose": "sostener",
    "expresion": "contento",
    "habla": [
     "p59",
     "p66f"
    ],
    "acciones": [
     {
      "t": "p64",
      "pose": "alto",
      "expresion": "orgulloso"
     }
    ]
   }
  },
  "efectos": [
   {
    "tipo": "brillos",
    "t": "p64",
    "sobre": "inspector"
   }
  ]
 },
 {
  "plato": "techo",
  "de": "p68",
  "camara": [
   {
    "a": "colega",
    "plano": "medio",
    "lado": -12,
    "altura": 5
   },
   {
    "a": [
     "inspector",
     "colega"
    ],
    "plano": "conjunto",
    "lado": 0,
    "t": "p81"
   }
  ],
  "actores": {
   "inspector": {
    "en": "obrero",
    "mira": "der",
    "pose": "cruzados",
    "expresion": "neutro",
    "acciones": [
     {
      "t": "p81",
      "pose": "celebrar",
      "expresion": "risa"
     }
    ]
   },
   "colega": {
    "en": "asomado",
    "mira": "izq",
    "pose": "senalar",
    "expresion": "pillo",
    "habla": [
     "p68",
     "p81f"
    ],
    "acciones": [
     {
      "t": "p81",
      "pose": "celebrar",
      "expresion": "risa"
     }
    ]
   }
  },
  "efectos": [
   {
    "tipo": "notas",
    "t": "p81",
    "sobre": "colega"
   }
  ]
 },
 {
  "plato": "banco",
  "de": "p82",
  "camara": [
   {
    "a": [
     "inspector",
     "banquero1"
    ],
    "plano": "medio",
    "lado": 12,
    "altura": 4
   },
   {
    "a": "banquero2",
    "plano": "primer",
    "lado": -8,
    "t": "p88"
   }
  ],
  "actores": {
   "inspector": {
    "en": "cliente",
    "mira": "der",
    "pose": "ofrecer",
    "expresion": "serio",
    "objeto": "pergamino"
   },
   "banquero1": {
    "en": "cajero",
    "mira": "izq",
    "pose": "sostener",
    "expresion": "codicia",
    "acciones": [
     {
      "t": "p88",
      "pose": "ofrecer",
      "expresion": "contento"
     }
    ]
   },
   "banquero2": {
    "en": "agente1",
    "mira": "izq",
    "pose": "celebrar",
    "expresion": "codicia",
    "objeto": "billete"
   }
  },
  "luz": "interior_calido",
  "efectos": [
   {
    "tipo": "monedas",
    "t": "p88",
    "sobre": "banquero2"
   }
  ]
 },
 {
  "plato": "granja",
  "de": "p92",
  "camara": [
   {
    "a": "inspector",
    "plano": "americano",
    "lado": 20,
    "altura": 5
   },
   {
    "a": "tipo",
    "plano": "medio",
    "lado": -10,
    "altura": 3,
    "t": "p102"
   }
  ],
  "actores": {
   "inspector": {
    "en": "pie_t1",
    "mira": "der",
    "pose": "abajo",
    "expresion": "serio"
   },
   "tipo": {
    "en": "valvula_t1",
    "mira": "der",
    "pose": "sostener",
    "expresion": "nervioso",
    "acciones": [
     {
      "t": "p102",
      "pose": "empujar",
      "expresion": "pillo"
     }
    ]
   }
  },
  "luz": "atardecer",
  "transicion": "fundido",
  "efectos": [
   {
    "tipo": "velocidad",
    "t": "p102",
    "sobre": "tipo"
   }
  ]
 },
 {
  "plato": "granja",
  "de": "p111",
  "camara": [
   {
    "a": "tubo",
    "plano": "general",
    "lado": 0,
    "altura": 8
   },
   {
    "a": "tipo",
    "plano": "primer",
    "lado": 10,
    "t": "p117"
   }
  ],
  "actores": {
   "tipo": {
    "en": "valvula_t2",
    "mira": "izq",
    "pose": "senalar",
    "expresion": "guino",
    "acciones": [
     {
      "t": "p117",
      "pose": "alto",
      "expresion": "pillo"
     }
    ]
   }
  },
  "efectos": [
   {
    "tipo": "bombilla",
    "t": "p117",
    "sobre": "tipo"
   }
  ]
 },
 {
  "plato": "bolsa",
  "de": "p120",
  "camara": [
   {
    "a": "tipo",
    "plano": "medio",
    "lado": -10,
    "altura": 4
   },
   {
    "a": "pantalla",
    "plano": "general",
    "lado": 10,
    "t": "p129"
   }
  ],
  "actores": {
   "tipo": {
    "en": "prota",
    "mira": "der",
    "pose": "llamar",
    "expresion": "codicia",
    "objeto": "billete",
    "acciones": [
     {
      "t": "p129",
      "pose": "ofrecer",
      "expresion": "codicia"
     }
    ]
   },
   "banquero2": {
    "en": "operadores",
    "mira": "izq",
    "pose": "celebrar",
    "expresion": "grito"
   }
  },
  "luz": "interior_frio",
  "efectos": [
   {
    "tipo": "billetes",
    "t": "p129",
    "sobre": "tipo"
   }
  ]
 },
 {
  "plato": "bolsa",
  "de": "p135",
  "camara": [
   {
    "a": "tipo",
    "plano": "primer",
    "lado": -8,
    "altura": 3
   }
  ],
  "actores": {
   "tipo": {
    "en": "prota",
    "mira": "der",
    "pose": "taparse",
    "expresion": "llorando",
    "acciones": [
     {
      "t": "p135",
      "pose": "taparse",
      "expresion": "miedo",
      "cae": true
     }
    ]
   }
  },
  "efectos": [
   {
    "tipo": "explosion",
    "t": "p135",
    "sobre": "tipo"
   },
   {
    "tipo": "sudor",
    "t": "p139",
    "sobre": "tipo"
   }
  ]
 },
 {
  "plato": "granja",
  "de": "p141",
  "camara": [
   {
    "a": "inspector",
    "plano": "entero",
    "lado": 15,
    "altura": 4
   },
   {
    "a": "inspector",
    "plano": "americano",
    "lado": -15,
    "altura": 4,
    "t": "p147"
   }
  ],
  "actores": {
   "inspector": {
    "en": "valvula_t1",
    "mira": "der",
    "pose": "empujar",
    "expresion": "serio",
    "acciones": [
     {
      "t": "p143",
      "pose": "abrir",
      "expresion": "serio"
     }
    ]
   },
   "colega": {
    "en": "pie_t1",
    "mira": "der",
    "pose": "cruzados",
    "expresion": "pensativo"
   }
  },
  "luz": "noche",
  "transicion": "fundido",
  "efectos": [
   {
    "tipo": "salpicadura",
    "t": "p143",
    "sobre": "inspector"
   }
  ]
 },
 {
  "plato": "techo",
  "de": "p148",
  "camara": [
   {
    "a": "inspector",
    "plano": "primer",
    "lado": -5,
    "altura": 8
   },
   {
    "a": "inspector",
    "plano": "detalle",
    "lado": 5,
    "altura": 8,
    "t": "p147"
   }
  ],
  "actores": {
   "inspector": {
    "en": "asomado",
    "mira": "der",
    "pose": "abajo",
    "expresion": "sorpresa",
    "habla": [
     "p148",
     "p152f"
    ]
   }
  },
  "luz": "noche",
  "efectos": [
   {
    "tipo": "interrogacion",
    "t": "p149",
    "sobre": "inspector"
   }
  ]
 },
 {
  "plato": "cocina",
  "de": "p153",
  "camara": [
   {
    "a": "mesa",
    "plano": "medio",
    "lado": 10,
    "altura": 10
   },
   {
    "a": "mesa",
    "plano": "detalle",
    "lado": 0,
    "altura": 15,
    "t": "p160"
   }
  ],
  "actores": {
   "tipo": {
    "en": "astro",
    "mira": "der",
    "pose": "senalar",
    "expresion": "contento"
   }
  },
  "luz": "interior_calido",
  "efectos": [
   {
    "tipo": "brillos",
    "t": "p163",
    "sobre": "tipo"
   }
  ]
 },
 {
  "plato": "techo",
  "de": "p164",
  "camara": [
   {
    "a": "inspector",
    "plano": "medio",
    "lado": 15,
    "altura": 12
   },
   {
    "a": "colega",
    "plano": "primer",
    "lado": -10,
    "t": "p172"
   }
  ],
  "actores": {
   "inspector": {
    "en": "obrero",
    "mira": "der",
    "pose": "sostener",
    "expresion": "pensativo"
   },
   "colega": {
    "en": "asomado",
    "mira": "izq",
    "pose": "encoger",
    "expresion": "sorpresa",
    "acciones": [
     {
      "t": "p172",
      "pose": "encoger",
      "expresion": "nervioso"
     }
    ]
   }
  },
  "luz": "dia",
  "efectos": [
   {
    "tipo": "interrogacion",
    "t": "p173",
    "sobre": "colega"
   }
  ]
 },
 {
  "plato": "granja",
  "de": "p177",
  "camara": [
   {
    "a": "centro",
    "plano": "gran_general",
    "lado": 0,
    "altura": 12
   },
   {
    "a": "centro",
    "plano": "general",
    "lado": -12,
    "altura": 12,
    "t": "p187"
   }
  ],
  "actores": {
   "tipo": {
    "en": "entrada",
    "mira": "der",
    "pose": "cruzados",
    "expresion": "nervioso"
   }
  },
  "luz": "dia",
  "efectos": [
   {
    "tipo": "onda",
    "t": "p182",
    "sobre": "tipo"
   }
  ]
 },
 {
  "plato": "banco",
  "de": "p185",
  "camara": [
   {
    "a": [
     "banquero1",
     "inspector"
    ],
    "plano": "medio",
    "lado": 10,
    "altura": 4
   },
   {
    "a": [
     "banquero1",
     "inspector"
    ],
    "plano": "primer",
    "lado": -10,
    "altura": 4,
    "t": "p187"
   }
  ],
  "actores": {
   "banquero1": {
    "en": "cajero",
    "mira": "der",
    "pose": "sostener",
    "expresion": "enfado",
    "objeto": "billete"
   },
   "inspector": {
    "en": "cliente",
    "mira": "izq",
    "pose": "taparse",
    "expresion": "miedo",
    "acciones": [
     {
      "t": "p190",
      "pose": "ofrecer",
      "expresion": "llorando"
     }
    ]
   }
  },
  "luz": "interior_calido",
  "efectos": [
   {
    "tipo": "billetes",
    "t": "p190",
    "sobre": "inspector"
   }
  ]
 },
 {
  "plato": "techo",
  "de": "p194",
  "camara": [
   {
    "a": [
     "inspector",
     "colega"
    ],
    "plano": "conjunto",
    "lado": 10,
    "altura": 8
   },
   {
    "a": "colega",
    "plano": "primer",
    "lado": -8,
    "t": "p202"
   }
  ],
  "actores": {
   "inspector": {
    "en": "obrero",
    "mira": "der",
    "pose": "celebrar",
    "expresion": "risa"
   },
   "colega": {
    "en": "asomado",
    "mira": "izq",
    "pose": "celebrar",
    "expresion": "risa",
    "acciones": [
     {
      "t": "p202",
      "pose": "abajo",
      "expresion": "triste"
     }
    ]
   }
  },
  "luz": "atardecer",
  "efectos": [
   {
    "tipo": "notas",
    "t": "p198",
    "sobre": "inspector"
   },
   {
    "tipo": "exclamacion",
    "t": "p206",
    "sobre": "colega"
   }
  ]
 },
 {
  "plato": "granja",
  "de": "p208",
  "camara": [
   {
    "a": "inspector",
    "plano": "medio",
    "lado": 10,
    "altura": 4
   },
   {
    "a": "centro",
    "plano": "general",
    "lado": -15,
    "altura": 10,
    "t": "p220"
   }
  ],
  "actores": {
   "inspector": {
    "en": "pie_t1",
    "mira": "der",
    "pose": "sostener",
    "expresion": "pensativo",
    "acciones": [
     {
      "t": "p220",
      "pose": "encoger",
      "expresion": "sorpresa"
     }
    ]
   }
  },
  "luz": "atardecer",
  "transicion": "fundido",
  "efectos": [
   {
    "tipo": "destello",
    "t": "p220",
    "sobre": "inspector"
   }
  ]
 }
];
