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
  "de": "p13",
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
    "t": "p20"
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
      "t": "p22",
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
  "de": "p25",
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
    "t": "p33"
   }
  ],
  "actores": {
   "cacique": {
    "en": "centro",
    "mira": "izq",
    "pose": "alto",
    "expresion": "orgulloso",
    "habla": [
     "p25",
     "p38f"
    ]
   }
  },
  "luz": "dia",
  "efectos": [
   {
    "tipo": "brillos",
    "t": "p33",
    "sobre": "cacique"
   }
  ]
 },
 {
  "plato": "londres",
  "de": "p39",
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
    "t": "p47",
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
    "t": "p47",
    "sobre": "cacique"
   }
  ]
 },
 {
  "plato": "banco",
  "de": "p54",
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
    "t": "p62",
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
     "p54",
     "p66f"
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
    "t": "p66",
    "sobre": "banquero"
   }
  ]
 },
 {
  "plato": "banco",
  "de": "p67",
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
    "t": "p73",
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
    "t": "p73",
    "sobre": "cacique"
   }
  ]
 },
 {
  "plato": "banco",
  "de": "p75",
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
    "t": "p79",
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
    "t": "p79",
    "sobre": "banquero"
   }
  ]
 },
 {
  "plato": "londres",
  "de": "p91",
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
    "t": "p101",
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
    "t": "p91",
    "sobre": "colona"
   }
  ]
 },
 {
  "plato": "muelle",
  "de": "p104",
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
    "t": "p111",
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
      "t": "p106",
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
    "t": "p106",
    "sobre": "colono"
   }
  ]
 },
 {
  "plato": "costa",
  "de": "p114",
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
    "t": "p127",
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
    "t": "p125",
    "sobre": "colono"
   }
  ]
 },
 {
  "plato": "mente",
  "de": "p130",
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
    "t": "p135",
    "mov": "suave"
   },
   {
    "a": "colono",
    "plano": "primer",
    "lado": -8,
    "altura": 0,
    "focal": 75,
    "t": "p134",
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
    "t": "p135",
    "sobre": "colono"
   },
   {
    "tipo": "bombilla",
    "t": "p133",
    "sobre": "colono"
   }
  ]
 },
 {
  "plato": "costa",
  "de": "p173",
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
    "t": "p180"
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
      "t": "p178",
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
    "t": "p180",
    "sobre": "colona"
   }
  ]
 },
 {
  "plato": "banco",
  "de": "p186",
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
    "t": "p196",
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
    "t": "p191",
    "sobre": "banquero"
   }
  ]
 },
 {
  "plato": "costa",
  "de": "p203",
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
    "t": "p219",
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
