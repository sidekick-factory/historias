// Los planos (ficha del motor con perillas, armados por código).
export default [
 {
  "plato": "calle",
  "de": 0,
  "camara": [
   {
    "a": "ponzi",
    "plano": "detalle",
    "lado": 12,
    "altura": 2,
    "focal": 65,
    "empuje": 0.06
   },
   {
    "a": "ponzi",
    "plano": "detalle",
    "lado": -6,
    "altura": 2,
    "focal": 28,
    "empuje": 0.06,
    "mov": "rafaga",
    "t": "p8"
   }
  ],
  "actores": {
   "ponzi": {
    "en": "centro",
    "mira": "izq",
    "pose": "ofrecer",
    "expresion": "pillo",
    "objeto": "billete",
    "habla": [
     "p0",
     "p13f"
    ]
   }
  },
  "luz": "dia",
  "efectos": [
   {
    "tipo": "brillos",
    "t": "p2",
    "sobre": "ponzi"
   }
  ]
 },
 {
  "plato": "calle",
  "de": "p14",
  "camara": [
   {
    "a": "centro",
    "plano": "gran_general",
    "lado": -20,
    "altura": 14,
    "focal": 24,
    "empuje": 0.045
   },
   {
    "a": "ponzi",
    "plano": "medio",
    "lado": 15,
    "altura": 3,
    "focal": 40,
    "sigue": true,
    "t": "p27",
    "mov": "suave"
   }
  ],
  "actores": {
   "ponzi": {
    "en": "centro",
    "mira": "der",
    "pose": "saludar",
    "expresion": "contento",
    "acciones": [
     {
      "t": "p24",
      "pose": "abrir",
      "expresion": "contento",
      "anda": [
       -5.7,
       0,
       -0.3
      ],
      "dur": 1.0
     }
    ]
   }
  },
  "luz": "dia"
 },
 {
  "plato": "oficina",
  "de": "p28",
  "camara": [
   {
    "a": "ponzi",
    "plano": "medio",
    "lado": -10,
    "altura": 4,
    "focal": 35,
    "empuje": 0.045
   },
   {
    "a": "ponzi",
    "plano": "detalle",
    "lado": 10,
    "focal": 70,
    "t": "p30",
    "mov": "suave"
   }
  ],
  "actores": {
   "ponzi": {
    "en": "cajero",
    "mira": "der",
    "pose": "sostener",
    "expresion": "pillo",
    "objeto": "boleto",
    "habla": [
     "p28",
     "p46f"
    ]
   }
  },
  "luz": "interior_calido",
  "efectos": [
   {
    "tipo": "bombilla",
    "t": "p36",
    "sobre": "ponzi"
   }
  ]
 },
 {
  "plato": "redaccion",
  "de": "p47",
  "camara": [
   {
    "a": "barron",
    "plano": "primer",
    "lado": 15,
    "altura": 2,
    "focal": 60,
    "empuje": 0.06
   },
   {
    "a": "barron",
    "plano": "medio",
    "lado": -15,
    "altura": 4,
    "focal": 35,
    "t": "p60",
    "mov": "rafaga"
   }
  ],
  "actores": {
   "barron": {
    "en": "escritorio",
    "mira": "izq",
    "pose": "cruzados",
    "expresion": "risa",
    "habla": [
     "p47",
     "p62f"
    ]
   }
  },
  "luz": "interior_frio"
 },
 {
  "plato": "oficina",
  "de": "p63",
  "camara": [
   {
    "a": [
     "ponzi",
     "cliente1"
    ],
    "plano": "americano",
    "lado": 20,
    "altura": 3,
    "focal": 40,
    "empuje": 0.045
   },
   {
    "a": [
     "ponzi",
     "cliente1"
    ],
    "plano": "medio",
    "lado": -26,
    "altura": 3,
    "focal": 28,
    "empuje": 0.045,
    "mov": "rafaga",
    "t": "p73"
   }
  ],
  "actores": {
   "ponzi": {
    "en": "cajero",
    "mira": "izq",
    "pose": "ofrecer",
    "expresion": "contento",
    "objeto": "billete"
   },
   "cliente1": {
    "en": "cliente",
    "mira": "der",
    "pose": "celebrar",
    "expresion": "contento"
   }
  },
  "luz": "interior_calido",
  "efectos": [
   {
    "tipo": "monedas",
    "t": "p80",
    "sobre": "cliente1"
   }
  ]
 },
 {
  "plato": "calle",
  "de": "p81",
  "camara": [
   {
    "a": "entrada",
    "plano": "general",
    "lado": -25,
    "altura": 8,
    "focal": 28,
    "empuje": 0.045
   },
   {
    "a": "policia",
    "plano": "medio",
    "lado": 20,
    "altura": 2,
    "focal": 50,
    "t": "p92",
    "mov": "suave"
   }
  ],
  "actores": {
   "clienta": {
    "en": "entrada",
    "mira": "der",
    "pose": "llamar",
    "expresion": "contento",
    "habla": [
     "p81",
     "p96f"
    ]
   },
   "cliente1": {
    "en": "centro",
    "mira": "der",
    "pose": "sostener",
    "expresion": "codicia",
    "objeto": "saco"
   },
   "policia": {
    "en": "farola",
    "mira": "izq",
    "pose": "ofrecer",
    "expresion": "codicia",
    "objeto": "bolsa"
   }
  },
  "luz": "dia",
  "efectos": [
   {
    "tipo": "billetes",
    "t": "p96",
    "sobre": "policia"
   }
  ]
 },
 {
  "plato": "redaccion",
  "de": "p97",
  "camara": [
   {
    "a": "barron",
    "plano": "medio",
    "lado": 18,
    "altura": 5,
    "focal": 35,
    "empuje": 0.06
   },
   {
    "a": "barron",
    "plano": "primer",
    "lado": -10,
    "focal": 70,
    "t": "p106",
    "mov": "rafaga"
   }
  ],
  "actores": {
   "barron": {
    "en": "maquina",
    "mira": "izq",
    "pose": "pensar",
    "expresion": "pensativo",
    "objeto": "libro",
    "habla": [
     "p97",
     "p108f"
    ]
   }
  },
  "luz": "interior_frio",
  "efectos": [
   {
    "tipo": "bombilla",
    "t": "p100",
    "sobre": "barron"
   }
  ]
 },
 {
  "plato": "redaccion",
  "de": "p109",
  "camara": [
   {
    "a": "barron",
    "plano": "primer",
    "lado": -12,
    "altura": 1,
    "focal": 75,
    "empuje": 0.1,
    "balanceo": 4
   },
   {
    "a": "barron",
    "plano": "medio",
    "lado": 6,
    "altura": 1,
    "focal": 65,
    "empuje": 0.1,
    "balanceo": 4,
    "mov": "lineal",
    "t": "p114"
   }
  ],
  "actores": {
   "barron": {
    "en": "centro",
    "mira": "der",
    "pose": "alto",
    "expresion": "sorpresa",
    "habla": [
     "p109",
     "p117f"
    ],
    "acciones": [
     {
      "t": "p116",
      "pose": "taparse",
      "expresion": "grito",
      "tiembla": true
     }
    ]
   }
  },
  "luz": "interior_frio",
  "efectos": [
   {
    "tipo": "exclamacion",
    "t": "p109",
    "sobre": "barron"
   }
  ]
 },
 {
  "plato": "oficina",
  "de": "p118",
  "camara": [
   {
    "a": "cajero",
    "plano": "general",
    "lado": 25,
    "altura": 6,
    "focal": 28,
    "empuje": 0.045
   },
   {
    "a": "ponzi",
    "plano": "detalle",
    "lado": -15,
    "altura": 3,
    "focal": 60,
    "t": "p138",
    "mov": "suave"
   }
  ],
  "actores": {
   "ponzi": {
    "en": "cajero",
    "mira": "der",
    "pose": "ofrecer",
    "expresion": "pillo",
    "objeto": "billete",
    "acciones": [
     {
      "t": "p122",
      "pose": "ofrecer",
      "anda": [
       0,
       1.07,
       0.15
      ],
      "dur": 1.0
     }
    ]
   },
   "cliente1": {
    "en": "cliente",
    "mira": "izq",
    "pose": "ofrecer",
    "expresion": "contento",
    "objeto": "billete"
   }
  },
  "luz": "interior_calido",
  "transicion": "fundido",
  "efectos": [
   {
    "tipo": "billetes",
    "t": "p129",
    "sobre": "ponzi"
   }
  ]
 },
 {
  "plato": "oficina",
  "de": "p141",
  "camara": [
   {
    "a": "puerta",
    "plano": "conjunto",
    "lado": -20,
    "altura": 6,
    "focal": 26,
    "empuje": 0.06
   },
   {
    "a": "ponzi",
    "plano": "primer",
    "lado": 10,
    "focal": 65,
    "balanceo": -5,
    "t": "p152",
    "mov": "rafaga"
   }
  ],
  "actores": {
   "ponzi": {
    "en": "cajero",
    "mira": "izq",
    "pose": "taparse",
    "expresion": "miedo"
   },
   "cliente1": {
    "en": "puerta",
    "mira": "der",
    "pose": "empujar",
    "expresion": "enfado",
    "acciones": [
     {
      "t": "p152",
      "pose": "empujar",
      "expresion": "grito",
      "anda": [
       0.6,
       0,
       0.6
      ],
      "dur": 1.0
     }
    ]
   },
   "clienta": {
    "en": "cliente",
    "mira": "der",
    "pose": "alto",
    "expresion": "grito"
   }
  },
  "luz": "interior_calido",
  "transicion": "barrido",
  "efectos": [
   {
    "tipo": "sudor",
    "t": "p159",
    "sobre": "ponzi"
   }
  ]
 },
 {
  "plato": "calle",
  "de": "p160",
  "camara": [
   {
    "a": "centro",
    "plano": "gran_general",
    "lado": 30,
    "altura": 12,
    "focal": 24,
    "empuje": 0.045
   },
   {
    "a": "ponzi",
    "plano": "primer",
    "lado": -10,
    "altura": 1,
    "focal": 70,
    "t": "p166",
    "mov": "suave"
   }
  ],
  "actores": {
   "ponzi": {
    "en": "farola",
    "mira": "izq",
    "pose": "abajo",
    "expresion": "triste"
   },
   "policia": {
    "en": "sheriff",
    "mira": "der",
    "pose": "senalar",
    "expresion": "serio"
   }
  },
  "luz": "noche",
  "efectos": [
   {
    "tipo": "destello",
    "t": "p163",
    "sobre": "ponzi"
   }
  ]
 },
 {
  "plato": "redaccion",
  "de": "p174",
  "camara": [
   {
    "a": "barron",
    "plano": "medio",
    "lado": -15,
    "altura": 3,
    "focal": 40,
    "empuje": 0.045
   },
   {
    "a": "clienta",
    "plano": "primer",
    "lado": 12,
    "focal": 60,
    "t": "p189",
    "mov": "suave"
   }
  ],
  "actores": {
   "barron": {
    "en": "escritorio",
    "mira": "der",
    "pose": "cruzados",
    "expresion": "orgulloso"
   },
   "clienta": {
    "en": "puerta",
    "mira": "izq",
    "pose": "abajo",
    "expresion": "llorando"
   }
  },
  "luz": "dia",
  "transicion": "fundido"
 },
 {
  "plato": "calle",
  "de": "p190",
  "camara": [
   {
    "a": "ponzi",
    "plano": "medio",
    "lado": -10,
    "altura": 4,
    "focal": 40,
    "empuje": 0.06
   },
   {
    "a": "ponzi",
    "plano": "detalle",
    "lado": 8,
    "focal": 80,
    "t": "p202",
    "mov": "lineal"
   }
  ],
  "actores": {
   "ponzi": {
    "en": "centro",
    "mira": "der",
    "pose": "encoger",
    "expresion": "nervioso",
    "objeto": "billete"
   }
  },
  "luz": "atardecer",
  "efectos": [
   {
    "tipo": "brillos",
    "t": "p195",
    "sobre": "ponzi"
   }
  ]
 }
];
