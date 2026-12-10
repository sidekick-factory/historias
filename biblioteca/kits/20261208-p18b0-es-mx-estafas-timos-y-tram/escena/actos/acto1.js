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
  "de": "p14",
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
    "t": "p40"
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
      "t": "p40",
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
  "de": "p45",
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
    "t": "p54"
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
      "t": "p49",
      "pose": "abajo",
      "expresion": "serio"
     },
     {
      "t": "p54",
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
    "t": "p54",
    "sobre": "inspector"
   }
  ]
 },
 {
  "plato": "techo",
  "de": "p57",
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
    "t": "p61"
   }
  ],
  "actores": {
   "inspector": {
    "en": "obrero",
    "mira": "der",
    "pose": "sostener",
    "expresion": "contento",
    "habla": [
     "p57",
     "p63f"
    ],
    "acciones": [
     {
      "t": "p61",
      "pose": "alto",
      "expresion": "orgulloso"
     }
    ]
   }
  },
  "efectos": [
   {
    "tipo": "brillos",
    "t": "p61",
    "sobre": "inspector"
   }
  ]
 },
 {
  "plato": "techo",
  "de": "p64",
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
    "t": "p77"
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
      "t": "p77",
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
     "p64",
     "p77f"
    ],
    "acciones": [
     {
      "t": "p77",
      "pose": "celebrar",
      "expresion": "risa"
     }
    ]
   }
  },
  "efectos": [
   {
    "tipo": "notas",
    "t": "p77",
    "sobre": "colega"
   }
  ]
 },
 {
  "plato": "banco",
  "de": "p78",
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
    "t": "p84"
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
      "t": "p84",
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
    "t": "p84",
    "sobre": "banquero2"
   }
  ]
 },
 {
  "plato": "granja",
  "de": "p87",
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
    "t": "p97"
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
      "t": "p97",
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
    "t": "p97",
    "sobre": "tipo"
   }
  ]
 },
 {
  "plato": "granja",
  "de": "p105",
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
    "t": "p111"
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
      "t": "p111",
      "pose": "alto",
      "expresion": "pillo"
     }
    ]
   }
  },
  "efectos": [
   {
    "tipo": "bombilla",
    "t": "p111",
    "sobre": "tipo"
   }
  ]
 },
 {
  "plato": "bolsa",
  "de": "p113",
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
    "t": "p122"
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
      "t": "p122",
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
    "t": "p122",
    "sobre": "tipo"
   }
  ]
 },
 {
  "plato": "bolsa",
  "de": "p127",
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
      "t": "p127",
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
    "t": "p127",
    "sobre": "tipo"
   },
   {
    "tipo": "sudor",
    "t": "p131",
    "sobre": "tipo"
   }
  ]
 },
 {
  "plato": "granja",
  "de": "p132",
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
    "t": "p139"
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
      "t": "p135",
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
    "t": "p135",
    "sobre": "inspector"
   }
  ]
 },
 {
  "plato": "techo",
  "de": "p140",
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
    "t": "p139"
   }
  ],
  "actores": {
   "inspector": {
    "en": "asomado",
    "mira": "der",
    "pose": "abajo",
    "expresion": "sorpresa",
    "habla": [
     "p140",
     "p144f"
    ]
   }
  },
  "luz": "noche",
  "efectos": [
   {
    "tipo": "interrogacion",
    "t": "p141",
    "sobre": "inspector"
   }
  ]
 },
 {
  "plato": "cocina",
  "de": "p145",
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
    "t": "p154"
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
    "t": "p157",
    "sobre": "tipo"
   }
  ]
 },
 {
  "plato": "techo",
  "de": "p158",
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
    "t": "p167"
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
      "t": "p167",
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
    "t": "p168",
    "sobre": "colega"
   }
  ]
 },
 {
  "plato": "granja",
  "de": "p172",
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
    "t": "p182"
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
    "t": "p177",
    "sobre": "tipo"
   }
  ]
 },
 {
  "plato": "banco",
  "de": "p180",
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
    "t": "p182"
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
      "t": "p185",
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
    "t": "p185",
    "sobre": "inspector"
   }
  ]
 },
 {
  "plato": "techo",
  "de": "p189",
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
    "t": "p195"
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
      "t": "p195",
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
    "t": "p192",
    "sobre": "inspector"
   },
   {
    "tipo": "exclamacion",
    "t": "p198",
    "sobre": "colega"
   }
  ]
 },
 {
  "plato": "granja",
  "de": "p199",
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
    "t": "p210"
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
      "t": "p210",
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
    "t": "p210",
    "sobre": "inspector"
   }
  ]
 }
];
