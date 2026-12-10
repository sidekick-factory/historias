// Los planos (ficha del motor con perillas, armados por código).
export default [
 {
  "plato": "calle",
  "de": 0,
  "camara": [
   {
    "a": "entrada",
    "plano": "gran_general",
    "lado": 20,
    "altura": 12,
    "focal": 24,
    "empuje": 0.045
   },
   {
    "a": "ponzi",
    "plano": "medio",
    "lado": -15,
    "altura": 3,
    "focal": 50,
    "t": "p12",
    "mov": "suave"
   }
  ],
  "actores": {
   "ponzi": {
    "en": "puerta",
    "mira": "izq",
    "pose": "saludar",
    "expresion": "contento"
   },
   "inversor1": {
    "en": "entrada",
    "mira": "der",
    "pose": "ofrecer",
    "expresion": "codicia",
    "objeto": "billete",
    "acciones": [
     {
      "t": "p3",
      "pose": "celebrar",
      "expresion": "codicia"
     }
    ]
   },
   "inversor2": {
    "en": "centro",
    "mira": "der",
    "pose": "sostener",
    "expresion": "contento",
    "objeto": "billete"
   }
  },
  "luz": "dia",
  "efectos": [
   {
    "tipo": "billetes",
    "t": "p3",
    "sobre": "inversor1"
   }
  ]
 },
 {
  "plato": "oficina",
  "de": "p16",
  "camara": [
   {
    "a": "cajero",
    "plano": "general",
    "lado": -20,
    "altura": 8,
    "focal": 28,
    "empuje": 0.06
   },
   {
    "a": "ponzi",
    "plano": "medio",
    "lado": 10,
    "altura": 3,
    "focal": 50,
    "t": "p25",
    "mov": "suave"
   }
  ],
  "actores": {
   "ponzi": {
    "en": "cajero",
    "mira": "der",
    "pose": "saludar",
    "expresion": "contento"
   }
  },
  "luz": "atardecer"
 },
 {
  "plato": "oficina",
  "de": "p27",
  "camara": [
   {
    "a": "ponzi",
    "plano": "primer",
    "lado": -12,
    "altura": 2,
    "focal": 65,
    "empuje": 0.05
   },
   {
    "a": "cliente",
    "plano": "detalle",
    "lado": 8,
    "altura": 0,
    "focal": 85,
    "t": "p31",
    "mov": "rafaga"
   }
  ],
  "actores": {
   "ponzi": {
    "en": "cajero",
    "mira": "der",
    "pose": "ofrecer",
    "expresion": "pillo",
    "habla": [
     "p27",
     "p41f"
    ],
    "acciones": [
     {
      "t": "p41",
      "pose": "senalar",
      "expresion": "guino"
     }
    ]
   },
   "inversor1": {
    "en": "cliente",
    "mira": "izq",
    "pose": "sostener",
    "expresion": "codicia",
    "objeto": "billete"
   }
  },
  "luz": "atardecer",
  "efectos": [
   {
    "tipo": "monedas",
    "t": "p41",
    "sobre": "inversor1"
   }
  ]
 },
 {
  "plato": "calle",
  "de": "p42",
  "camara": [
   {
    "a": [
     "banquero",
     "ponzi"
    ],
    "plano": "americano",
    "lado": -25,
    "altura": 4,
    "focal": 35,
    "empuje": 0.045
   },
   {
    "a": "banquero",
    "plano": "primer",
    "lado": 15,
    "focal": 70,
    "t": "p52",
    "mov": "rafaga"
   }
  ],
  "actores": {
   "banquero": {
    "en": "centro",
    "mira": "der",
    "pose": "cruzados",
    "expresion": "risa",
    "habla": [
     "p42",
     "p53f"
    ],
    "acciones": [
     {
      "t": "p52",
      "pose": "cruzados",
      "expresion": "risa"
     }
    ]
   },
   "ponzi": {
    "en": "entrada",
    "mira": "izq",
    "pose": "abajo",
    "expresion": "neutro"
   }
  },
  "luz": "dia",
  "efectos": [
   {
    "tipo": "notas",
    "t": "p42",
    "sobre": "banquero"
   }
  ]
 },
 {
  "plato": "calle",
  "de": "p55",
  "camara": [
   {
    "a": "ponzi",
    "plano": "primer",
    "lado": 18,
    "altura": 1,
    "focal": 75,
    "empuje": 0.03
   },
   {
    "a": "ponzi",
    "plano": "medio",
    "lado": -10,
    "focal": 50,
    "t": "p59",
    "mov": "suave"
   }
  ],
  "actores": {
   "ponzi": {
    "en": "entrada",
    "mira": "izq",
    "pose": "alto",
    "expresion": "serio",
    "habla": [
     "p55",
     "p61f"
    ]
   },
   "banquero": {
    "en": "centro",
    "mira": "der",
    "pose": "cruzados",
    "expresion": "sospecha"
   }
  },
  "luz": "dia",
  "efectos": [
   {
    "tipo": "brillos",
    "t": "p60",
    "sobre": "ponzi"
   }
  ]
 },
 {
  "plato": "oficina",
  "de": "p63",
  "camara": [
   {
    "a": "repisa",
    "plano": "detalle",
    "lado": -15,
    "altura": 4,
    "focal": 70,
    "empuje": 0.06
   },
   {
    "a": "ponzi",
    "plano": "medio",
    "lado": 20,
    "focal": 50,
    "t": "p75",
    "mov": "suave"
   }
  ],
  "actores": {
   "ponzi": {
    "en": "cajero",
    "mira": "der",
    "pose": "senalar",
    "expresion": "pillo",
    "objeto": "moneda",
    "acciones": [
     {
      "t": "p71",
      "pose": "sostener",
      "expresion": "contento",
      "objeto": "moneda"
     }
    ]
   }
  },
  "luz": "amanecer",
  "transicion": "fundido",
  "efectos": [
   {
    "tipo": "monedas",
    "t": "p71",
    "sobre": "ponzi"
   },
   {
    "tipo": "destello",
    "t": "p81",
    "sobre": "ponzi"
   }
  ]
 },
 {
  "plato": "oficina",
  "de": "p86",
  "camara": [
   {
    "a": "cajero",
    "plano": "medio",
    "lado": -20,
    "altura": 2,
    "focal": 40,
    "empuje": 0.06
   },
   {
    "a": "ponzi",
    "plano": "primer",
    "lado": 10,
    "focal": 65,
    "t": "p98",
    "mov": "rafaga"
   }
  ],
  "actores": {
   "ponzi": {
    "en": "cajero",
    "mira": "der",
    "pose": "celebrar",
    "expresion": "orgulloso",
    "acciones": [
     {
      "t": "p89",
      "pose": "abajo",
      "expresion": "triste"
     }
    ]
   }
  },
  "luz": "dia",
  "efectos": [
   {
    "tipo": "billetes",
    "t": "p98",
    "sobre": "ponzi"
   }
  ]
 },
 {
  "plato": "calle",
  "de": "p99",
  "camara": [
   {
    "a": "entrada",
    "plano": "gran_general",
    "lado": -30,
    "altura": 20,
    "focal": 24,
    "empuje": 0.08
   },
   {
    "a": "inversor1",
    "plano": "medio",
    "lado": 15,
    "altura": 2,
    "focal": 35,
    "sigue": true,
    "t": "p107",
    "mov": "lineal"
   }
  ],
  "actores": {
   "inversor1": {
    "en": "derecha",
    "mira": "izq",
    "pose": "sostener",
    "expresion": "codicia",
    "objeto": "billete",
    "acciones": [
     {
      "t": "p104",
      "anda": [
       -5.7,
       0,
       -0.3
      ],
      "dur": 1.0
     }
    ]
   },
   "inversor2": {
    "en": "centro",
    "mira": "izq",
    "pose": "sostener",
    "expresion": "codicia",
    "objeto": "billete"
   }
  },
  "luz": "atardecer",
  "transicion": "barrido",
  "efectos": [
   {
    "tipo": "velocidad",
    "t": "p107",
    "sobre": "inversor1"
   }
  ]
 },
 {
  "plato": "oficina",
  "de": "p108",
  "camara": [
   {
    "a": "cliente",
    "plano": "medio",
    "lado": 25,
    "altura": 3,
    "focal": 35,
    "empuje": 0.045
   },
   {
    "a": "inversor2",
    "plano": "americano",
    "lado": -20,
    "focal": 50,
    "t": "p122",
    "mov": "suave"
   }
  ],
  "actores": {
   "ponzi": {
    "en": "cajero",
    "mira": "der",
    "pose": "ofrecer",
    "expresion": "pillo",
    "objeto": "billete"
   },
   "inversor1": {
    "en": "cliente",
    "mira": "izq",
    "pose": "celebrar",
    "expresion": "contento",
    "objeto": "billete"
   },
   "inversor2": {
    "en": "puerta",
    "mira": "izq",
    "pose": "arriba",
    "expresion": "orgulloso",
    "objeto": "billete",
    "acciones": [
     {
      "t": "p122",
      "pose": "celebrar",
      "salta": 0.3
     }
    ]
   }
  },
  "luz": "atardecer",
  "efectos": [
   {
    "tipo": "corazones",
    "t": "p124",
    "sobre": "inversor1"
   }
  ]
 },
 {
  "plato": "mansion",
  "de": "p125",
  "camara": [
   {
    "a": "ponzi",
    "plano": "general",
    "lado": -20,
    "altura": 6,
    "focal": 26,
    "empuje": 0.06
   },
   {
    "a": "ponzi",
    "plano": "primer",
    "lado": 10,
    "altura": 1,
    "focal": 75,
    "t": "p137",
    "mov": "suave"
   }
  ],
  "actores": {
   "ponzi": {
    "en": "centro",
    "mira": "der",
    "pose": "cruzados",
    "expresion": "codicia",
    "acciones": [
     {
      "t": "p129",
      "pose": "celebrar",
      "expresion": "orgulloso"
     }
    ]
   }
  },
  "luz": "interior_calido",
  "transicion": "destello",
  "efectos": [
   {
    "tipo": "monedas",
    "t": "p129",
    "sobre": "ponzi"
   },
   {
    "tipo": "brillos",
    "t": "p137",
    "sobre": "ponzi"
   }
  ]
 },
 {
  "plato": "redaccion",
  "de": "p139",
  "camara": [
   {
    "a": "periodista",
    "plano": "medio",
    "lado": -15,
    "altura": 3,
    "focal": 35,
    "empuje": 0.05
   },
   {
    "a": "centro",
    "plano": "detalle",
    "lado": 5,
    "focal": 70,
    "t": "p151",
    "mov": "rafaga"
   }
  ],
  "actores": {
   "periodista": {
    "en": "centro",
    "mira": "der",
    "pose": "senalar",
    "expresion": "pensativo",
    "objeto": "lupa",
    "acciones": [
     {
      "t": "p148",
      "pose": "rascar",
      "expresion": "sospecha"
     }
    ]
   }
  },
  "luz": "interior_calido",
  "efectos": [
   {
    "tipo": "interrogacion",
    "t": "p148",
    "sobre": "periodista"
   }
  ]
 },
 {
  "plato": "redaccion",
  "de": "p157",
  "camara": [
   {
    "a": "periodista",
    "plano": "primer",
    "lado": 20,
    "altura": 0,
    "focal": 70,
    "empuje": 0.07,
    "balanceo": 4
   },
   {
    "a": "centro",
    "plano": "general",
    "lado": -10,
    "altura": 10,
    "focal": 24,
    "t": "p176",
    "mov": "suave"
   }
  ],
  "actores": {
   "periodista": {
    "en": "escritorio",
    "mira": "izq",
    "pose": "taparse",
    "expresion": "sorpresa",
    "acciones": [
     {
      "t": "p167",
      "pose": "atras",
      "expresion": "grito"
     }
    ]
   }
  },
  "luz": "interior_frio",
  "efectos": [
   {
    "tipo": "exclamacion",
    "t": "p167",
    "sobre": "periodista"
   },
   {
    "tipo": "sudor",
    "t": "p176",
    "sobre": "periodista"
   }
  ]
 },
 {
  "plato": "redaccion",
  "de": "p177",
  "camara": [
   {
    "a": "centro",
    "plano": "gran_general",
    "lado": -25,
    "altura": 18,
    "focal": 24,
    "empuje": 0.06
   },
   {
    "a": "periodista",
    "plano": "medio",
    "lado": 15,
    "focal": 50,
    "t": "p185",
    "mov": "suave"
   }
  ],
  "actores": {
   "periodista": {
    "en": "centro",
    "mira": "izq",
    "pose": "senalar",
    "expresion": "pensativo",
    "acciones": [
     {
      "t": "p185",
      "pose": "encoger",
      "expresion": "neutro"
     }
    ]
   }
  },
  "luz": "interior_calido",
  "transicion": "fundido",
  "efectos": [
   {
    "tipo": "salpicadura",
    "t": "p191",
    "sobre": "periodista"
   }
  ]
 },
 {
  "plato": "auditoria",
  "de": "p193",
  "camara": [
   {
    "a": "auditor",
    "plano": "medio",
    "lado": 20,
    "altura": 4,
    "focal": 35,
    "empuje": 0.045
   },
   {
    "a": "mesa",
    "plano": "detalle",
    "lado": 0,
    "altura": 8,
    "focal": 85,
    "t": "p198",
    "mov": "rafaga"
   }
  ],
  "actores": {
   "auditor": {
    "en": "auditor1",
    "mira": "der",
    "pose": "sostener",
    "expresion": "serio",
    "objeto": "libro",
    "acciones": [
     {
      "t": "p197",
      "pose": "senalar",
      "expresion": "sorpresa"
     }
    ]
   },
   "ponzi": {
    "en": "centro",
    "mira": "izq",
    "pose": "abajo",
    "expresion": "nervioso"
   }
  },
  "luz": "interior_frio",
  "transicion": "fundido",
  "efectos": [
   {
    "tipo": "exclamacion",
    "t": "p200",
    "sobre": "auditor"
   },
   {
    "tipo": "sudor",
    "t": "p202",
    "sobre": "ponzi"
   }
  ]
 },
 {
  "plato": "calle",
  "de": "p203",
  "camara": [
   {
    "a": [
     "inversor1",
     "inversor2"
    ],
    "plano": "americano",
    "lado": -18,
    "altura": 2,
    "focal": 40,
    "empuje": 0.04,
    "balanceo": -3
   },
   {
    "a": "banquero",
    "plano": "medio",
    "lado": 22,
    "focal": 55,
    "t": "p210",
    "mov": "suave"
   }
  ],
  "actores": {
   "inversor1": {
    "en": "entrada",
    "mira": "der",
    "pose": "taparse",
    "expresion": "llorando"
   },
   "inversor2": {
    "en": "centro",
    "mira": "izq",
    "pose": "abajo",
    "expresion": "triste"
   },
   "banquero": {
    "en": "derecha",
    "mira": "izq",
    "pose": "cruzados",
    "expresion": "orgulloso",
    "acciones": [
     {
      "t": "p215",
      "pose": "senalar",
      "expresion": "guino"
     }
    ]
   }
  },
  "luz": "atardecer",
  "efectos": [
   {
    "tipo": "enfado",
    "t": "p205",
    "sobre": "inversor1"
   }
  ]
 },
 {
  "plato": "calle",
  "de": "p216",
  "camara": [
   {
    "a": "entrada",
    "plano": "gran_general",
    "lado": 30,
    "altura": 22,
    "focal": 24,
    "empuje": 0.09
   },
   {
    "a": "ponzi",
    "plano": "primer",
    "lado": -12,
    "altura": 1,
    "focal": 70,
    "t": "p226",
    "mov": "suave"
   }
  ],
  "actores": {
   "ponzi": {
    "en": "puerta",
    "mira": "izq",
    "pose": "cruzados",
    "expresion": "pillo",
    "acciones": [
     {
      "t": "p226",
      "pose": "senalar",
      "expresion": "guino"
     }
    ]
   },
   "inversor1": {
    "en": "entrada",
    "mira": "der",
    "pose": "sostener",
    "expresion": "codicia",
    "objeto": "billete"
   },
   "inversor2": {
    "en": "centro",
    "mira": "der",
    "pose": "sostener",
    "expresion": "codicia",
    "objeto": "billete"
   }
  },
  "luz": "amanecer",
  "transicion": "fundido",
  "efectos": [
   {
    "tipo": "billetes",
    "t": "p229",
    "sobre": "ponzi"
   }
  ]
 }
];
