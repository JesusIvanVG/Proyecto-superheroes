import { Knex } from 'knex';

const superHeroesData = [
  {
    nombre: 'Superman',
    poder: 'Vuelo, Súper Fuerza, Visión de calor',
    fortaleza: 'Sol Amarillo',
    resistencia: 'Extremadamente alta',
    debilidad: 'Kryptonita',
    imagen_url: 'Superman.png'
  },
  {
    nombre: 'Wonder Woman',
    poder: 'Fuerza sobrehumana, Vuelo, Lazo de la Verdad',
    fortaleza: 'Su voluntad y su entrenamiento',
    resistencia: 'Muy alta',
    debilidad: 'Armas punzantes (anteriormente)',
    imagen_url: 'Wonder-Woman.png'
  },
  {
    nombre: 'Batman',
    poder: 'Intelecto de genio, Maestría en combate',
    fortaleza: 'Su preparación y gadgets',
    resistencia: 'Humana máxima',
    debilidad: 'Mortalidad y traumas',
    imagen_url: 'Batman.png'
  },
  {
    nombre: 'Flash (Barry Allen)',
    poder: 'Súper Velocidad, Capacidad de vibrar a través de la materia',
    fortaleza: 'La Speed Force',
    resistencia: 'Acelerada',
    debilidad: 'Frío extremo',
    imagen_url: 'Flash.png'
  },
  {
    nombre: 'Spider-Man (Peter Parker)',
    poder: 'Fuerza y agilidad proporcionales a una araña, Sentido arácnido',
    fortaleza: 'Su sentido arácnido y lanzaredes',
    resistencia: 'Alta',
    debilidad: 'Ciertos sonidos de alta frecuencia',
    imagen_url: 'Spider-Man.png'
  },
  {
    nombre: 'Iron Man (Tony Stark)',
    poder: 'Genio multimillonario, Armadura avanzada',
    fortaleza: 'Su inteligencia y recursos',
    resistencia: 'La de su armadura',
    debilidad: 'Su ego y dependencia de la armadura',
    imagen_url: 'Ironman.png'
  },
  {
    nombre: 'Captain America',
    poder: 'Fuerza y agilidad mejoradas, escudo de vibranium',
    fortaleza: 'Liderazgo y táctica',
    resistencia: 'Alta',
    debilidad: 'Humano sin el suero',
    imagen_url: 'Captain-America.png'
  },
  {
    nombre: 'Thor',
    poder: 'Control del trueno, fuerza divina',
    fortaleza: 'Mjölnir y ascendencia asgardiana',
    resistencia: 'Muy alta',
    debilidad: 'Magia poderosa',
    imagen_url: 'Thor.png'
  },
  {
    nombre: 'Hulk',
    poder: 'Fuerza ilimitada proporcional a su ira',
    fortaleza: 'Regeneración y fuerza bruta',
    resistencia: 'Extremadamente alta',
    debilidad: 'Falta de control',
    imagen_url: 'Hulk.png'
  },
  {
    nombre: 'Black Widow',
    poder: 'Maestría en combate cuerpo a cuerpo y espionaje',
    fortaleza: 'Agilidad y táctica',
    resistencia: 'Humana máxima',
    debilidad: 'Mortalidad humana',
    imagen_url: 'Black-Widow.png'
  },
  {
    nombre: 'Aquaman',
    poder: 'Respiración bajo el agua, telepatía marina',
    fortaleza: 'Tridente y fuerza atlántica',
    resistencia: 'Muy alta',
    debilidad: 'Deshidratación prolongada',
    imagen_url: 'Aquaman.png'
  },
  {
    nombre: 'Wolverine',
    poder: 'Factor de curación acelerado, garras de adamantium',
    fortaleza: 'Sentidos agudos y esqueleto indestructible',
    resistencia: 'Muy alta',
    debilidad: 'Magnetismo y ahogamiento',
    imagen_url: 'Wolverine.png'
  }
];

export async function seed(knex: Knex): Promise<void> {
  const TABLE_NAME = 'catsuperheroe';
  await knex(TABLE_NAME).del();
  await knex(TABLE_NAME).insert(superHeroesData);
  console.log(` ${superHeroesData.length} Superhéroes insertados en la tabla '${TABLE_NAME}'.`);
}
