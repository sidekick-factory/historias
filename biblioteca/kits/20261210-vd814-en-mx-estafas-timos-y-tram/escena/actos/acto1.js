// Los planos (ficha del motor con perillas, armados por código).
export default [
 {
  "plato": "londres",
  "de": 0,
  "camara": [
   {
    "a": "cacique",
    "plano": "general",
    "lado": 15,
    "altura": 8,
    "focal": 28,
    "empuje": 0.06
   },
   {
    "a": [
     "colono",
     "cacique"
    ],
    "plano": "medio",
    "lado": -12,
    "focal": 45,
    "t": "p12",
    "mov": "suave"
   }
  ],
  "actores": {
   "cacique": {
    "en": "centro",
    "mira": "der",
    "pose": "ofrecer",
    "expresion": "contento",
    "objeto": "pergamino"
   },
   "colono": {
    "en": "farola",
    "mira": "izq",
    "pose": "ofrecer",
    "expresion": "contento",
    "objeto": "moneda"
   },
   "colona": {
    "en": "esquina",
    "mira": "izq",
    "pose": "ofrecer",
    "expresion": "contento",
    "objeto": "bolsa"
   }
  },
  "luz": "dia",
  "efectos": [
   {
    "tipo": "monedas",
    "t": "p12",
    "sobre": "colono"
   }
  ]
 },
 {
  "plato": "londres",
  "de": "p14",
  "camara": [
   {
    "a": "cacique",
    "plano": "americano",
    "lado": -20,
    "altura": 2,
    "focal": 35,
    "empuje": 0.045,
    "sigue": true
   },
   {
    "a": "cacique",
    "plano": "entero",
    "lado": 14,
    "altura": 2,
    "focal": 35,
    "empuje": 0.045,
    "sigue": true,
    "mov": "suave",
    "t": "p19"
   }
  ],
  "actores": {
   "cacique": {
    "en": "esquina",
    "mira": "der",
    "pose": "saludar",
    "expresion": "orgulloso",
    "acciones": [
     {
      "t": "p21",
      "anda": [
       0,
       0,
       2
      ],
      "dur": 1.0
     }
    ]
   }
  },
  "luz": "dia"
 },
 {
  "plato": "londres",
  "de": "p24",
  "camara": [
   {
    "a": "cacique",
    "plano": "primer",
    "lado": 10,
    "altura": 0,
    "focal": 70,
    "empuje": 0.08
   },
   {
    "a": "cacique",
    "plano": "detalle",
    "lado": -16,
    "altura": 0,
    "focal": 50,
    "empuje": 0.08,
    "mov": "rafaga",
    "t": "p32"
   }
  ],
  "actores": {
   "cacique": {
    "en": "centro",
    "mira": "izq",
    "pose": "alto",
    "expresion": "orgulloso",
    "habla": [
     "p24",
     "p37f"
    ]
   }
  },
  "luz": "dia",
  "efectos": [
   {
    "tipo": "brillos",
    "t": "p32",
    "sobre": "cacique"
   }
  ]
 },
 {
  "plato": "londres",
  "de": "p38",
  "camara": [
   {
    "a": "cacique",
    "plano": "medio",
    "lado": -15,
    "altura": 6,
    "focal": 40,
    "empuje": 0.045
   },
   {
    "a": "cacique",
    "plano": "detalle",
    "lado": 5,
    "focal": 85,
    "empuje": 0.1,
    "t": "p45",
    "mov": "rafaga"
   }
  ],
  "actores": {
   "cacique": {
    "en": "centro",
    "mira": "der",
    "pose": "sostener",
    "expresion": "pillo",
    "objeto": "billete"
   }
  },
  "luz": "dia",
  "efectos": [
   {
    "tipo": "billetes",
    "t": "p45",
    "sobre": "cacique"
   }
  ]
 },
 {
  "plato": "banco",
  "de": "p52",
  "camara": [
   {
    "a": [
     "banquero",
     "cacique"
    ],
    "plano": "medio",
    "lado": 20,
    "altura": 3,
    "focal": 35,
    "empuje": 0.045
   },
   {
    "a": "banquero",
    "plano": "primer",
    "lado": -10,
    "focal": 65,
    "t": "p60",
    "mov": "suave"
   }
  ],
  "actores": {
   "banquero": {
    "en": "cajero",
    "mira": "der",
    "pose": "senalar",
    "expresion": "risa",
    "habla": [
     "p52",
     "p64f"
    ]
   },
   "cacique": {
    "en": "cliente",
    "mira": "izq",
    "pose": "cruzados",
    "expresion": "neutro"
   }
  },
  "luz": "interior_calido",
  "efectos": [
   {
    "tipo": "interrogacion",
    "t": "p64",
    "sobre": "banquero"
   }
  ]
 },
 {
  "plato": "banco",
  "de": "p66",
  "camara": [
   {
    "a": "cacique",
    "plano": "primer",
    "lado": 8,
    "altura": 0,
    "focal": 75,
    "empuje": 0.06
   },
   {
    "a": "cacique",
    "plano": "detalle",
    "lado": -10,
    "focal": 85,
    "empuje": 0.1,
    "t": "p72",
    "mov": "corte"
   }
  ],
  "actores": {
   "cacique": {
    "en": "cliente",
    "mira": "izq",
    "pose": "ofrecer",
    "expresion": "pillo",
    "objeto": "pergamino"
   },
   "banquero": {
    "en": "cajero",
    "mira": "der",
    "pose": "abajo",
    "expresion": "sospecha"
   }
  },
  "luz": "interior_calido",
  "efectos": [
   {
    "tipo": "destello",
    "t": "p72",
    "sobre": "cacique"
   }
  ]
 },
 {
  "plato": "banco",
  "de": "p74",
  "camara": [
   {
    "a": "banquero",
    "plano": "medio",
    "lado": -25,
    "altura": 8,
    "focal": 28,
    "empuje": 0.07,
    "balanceo": 6
   },
   {
    "a": "banquero",
    "plano": "americano",
    "lado": 15,
    "altura": 2,
    "focal": 40,
    "t": "p77",
    "mov": "suave"
   }
  ],
  "actores": {
   "banquero": {
    "en": "cajero",
    "mira": "der",
    "pose": "sostener",
    "expresion": "codicia",
    "objeto": "bolsa"
   },
   "cacique": {
    "en": "cliente",
    "mira": "izq",
    "pose": "ofrecer",
    "expresion": "pillo",
    "objeto": "pergamino"
   }
  },
  "luz": "interior_calido",
  "transicion": "destello",
  "efectos": [
   {
    "tipo": "sudor",
    "t": "p77",
    "sobre": "banquero"
   }
  ]
 },
 {
  "plato": "londres",
  "de": "p88",
  "camara": [
   {
    "a": [
     "colono",
     "colona"
    ],
    "plano": "medio",
    "lado": -18,
    "altura": 3,
    "focal": 40,
    "empuje": 0.045
   },
   {
    "a": "colono",
    "plano": "primer",
    "lado": 10,
    "focal": 65,
    "t": "p98",
    "mov": "suave"
   }
  ],
  "actores": {
   "colono": {
    "en": "centro",
    "mira": "der",
    "pose": "sostener",
    "expresion": "contento",
    "objeto": "maletin"
   },
   "colona": {
    "en": "farola",
    "mira": "der",
    "pose": "celebrar",
    "expresion": "contento",
    "objeto": "saco"
   },
   "cacique": {
    "en": "puesto",
    "mira": "izq",
    "pose": "cruzados",
    "expresion": "pillo"
   }
  },
  "luz": "atardecer",
  "transicion": "fundido",
  "efectos": [
   {
    "tipo": "monedas",
    "t": "p88",
    "sobre": "colona"
   }
  ]
 },
 {
  "plato": "muelle",
  "de": "p101",
  "camara": [
   {
    "a": "barco",
    "plano": "gran_general",
    "lado": 25,
    "altura": 12,
    "focal": 24,
    "empuje": 0.06
   },
   {
    "a": [
     "colono",
     "colona"
    ],
    "plano": "conjunto",
    "lado": -15,
    "focal": 35,
    "t": "p108",
    "mov": "lineal"
   }
  ],
  "actores": {
   "colono": {
    "en": "pasarela",
    "mira": "der",
    "pose": "saludar",
    "expresion": "contento",
    "objeto": "maletin",
    "acciones": [
     {
      "t": "p103",
      "anda": [
       3.5,
       0,
       -2.5
      ],
      "dur": 1.0
     }
    ]
   },
   "colona": {
    "en": "centro",
    "mira": "der",
    "pose": "saludar",
    "expresion": "contento",
    "objeto": "bolsa"
   }
  },
  "luz": "atardecer",
  "efectos": [
   {
    "tipo": "velocidad",
    "t": "p103",
    "sobre": "colono"
   }
  ]
 },
 {
  "plato": "costa",
  "de": "p112",
  "camara": [
   {
    "a": "centro",
    "plano": "gran_general",
    "lado": -10,
    "altura": 15,
    "focal": 24,
    "empuje": 0.05
   },
   {
    "a": [
     "colono",
     "colona"
    ],
    "plano": "medio",
    "lado": 12,
    "focal": 45,
    "t": "p124",
    "mov": "suave"
   }
  ],
  "actores": {
   "colono": {
    "en": "playa",
    "mira": "der",
    "pose": "encoger",
    "expresion": "miedo",
    "objeto": "maletin"
   },
   "colona": {
    "en": "orilla",
    "mira": "der",
    "pose": "taparse",
    "expresion": "sorpresa"
   }
  },
  "luz": "dia",
  "efectos": [
   {
    "tipo": "exclamacion",
    "t": "p122",
    "sobre": "colono"
   }
  ]
 },
 {
  "plato": "mente",
  "de": "p127",
  "camara": [
   {
    "a": "colono",
    "plano": "medio",
    "lado": 10,
    "altura": 3,
    "focal": 40,
    "empuje": 0.045
   },
   {
    "a": [
     "colono",
     "cacique"
    ],
    "plano": "general",
    "lado": -15,
    "altura": 6,
    "focal": 30,
    "t": "p133",
    "mov": "suave"
   },
   {
    "a": "colono",
    "plano": "primer",
    "lado": -8,
    "altura": 0,
    "focal": 75,
    "t": "p132",
    "mov": "rafaga"
   }
  ],
  "actores": {
   "colono": {
    "en": "ruben",
    "mira": "der",
    "pose": "pensar",
    "expresion": "pensativo"
   },
   "cacique": {
    "en": "tito",
    "mira": "izq",
    "pose": "ofrecer",
    "expresion": "pillo",
    "objeto": "pergamino"
   }
  },
  "luz": "noche",
  "transicion": "fundido",
  "efectos": [
   {
    "tipo": "interrogacion",
    "t": "p133",
    "sobre": "colono"
   },
   {
    "tipo": "bombilla",
    "t": "p131",
    "sobre": "colono"
   }
  ]
 },
 {
  "plato": "costa",
  "de": "p171",
  "camara": [
   {
    "a": [
     "colono",
     "colona"
    ],
    "plano": "americano",
    "lado": 20,
    "altura": 4,
    "focal": 32,
    "empuje": 0.05,
    "balanceo": 5
   },
   {
    "a": [
     "colono",
     "colona"
    ],
    "plano": "entero",
    "lado": -26,
    "altura": 4,
    "focal": 65,
    "empuje": 0.05,
    "balanceo": 5,
    "mov": "lineal",
    "t": "p176"
   }
  ],
  "actores": {
   "colono": {
    "en": "pantano",
    "mira": "izq",
    "pose": "abajo",
    "expresion": "dolor",
    "acciones": [
     {
      "t": "p175",
      "cae": true
     }
    ]
   },
   "colona": {
    "en": "playa",
    "mira": "der",
    "pose": "taparse",
    "expresion": "mareado"
   }
  },
  "luz": "noche",
  "transicion": "destello",
  "efectos": [
   {
    "tipo": "zetas",
    "t": "p176",
    "sobre": "colona"
   }
  ]
 },
 {
  "plato": "banco",
  "de": "p182",
  "camara": [
   {
    "a": "banquero",
    "plano": "medio",
    "lado": 12,
    "altura": 2,
    "focal": 45,
    "empuje": 0.04
   },
   {
    "a": "cacique",
    "plano": "primer",
    "lado": -10,
    "focal": 70,
    "t": "p193",
    "mov": "suave"
   }
  ],
  "actores": {
   "banquero": {
    "en": "cajero",
    "mira": "der",
    "pose": "taparse",
    "expresion": "triste"
   },
   "cacique": {
    "en": "cliente",
    "mira": "izq",
    "pose": "alto",
    "expresion": "orgulloso"
   }
  },
  "luz": "interior_frio",
  "efectos": [
   {
    "tipo": "enfado",
    "t": "p187",
    "sobre": "banquero"
   }
  ]
 },
 {
  "plato": "costa",
  "de": "p202",
  "camara": [
   {
    "a": "centro",
    "plano": "gran_general",
    "lado": 0,
    "altura": 18,
    "focal": 24,
    "empuje": 0.05
   },
   {
    "a": "colona",
    "plano": "primer",
    "lado": 8,
    "focal": 70,
    "t": "p223",
    "mov": "suave"
   }
  ],
  "actores": {
   "colona": {
    "en": "orilla",
    "mira": "izq",
    "pose": "abajo",
    "expresion": "triste"
   }
  },
  "luz": "atardecer",
  "transicion": "fundido",
  "efectos": [
   {
    "tipo": "polvo",
    "t": "p207",
    "sobre": "colona"
   }
  ]
 }
];
