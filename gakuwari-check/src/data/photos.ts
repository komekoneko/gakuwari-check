import type { Photo } from "../types";

// 写真はすべて Wikimedia Commons より（各ライセンスに従って掲載）
export const photos: Record<string, Photo> = {
  colosseum: {
    src: "/images/colosseum.webp",
    author: "FeaturedPics（Wikimedia Commons）",
    license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Colosseo_2020.jpg",
  },
  pantheon: {
    src: "/images/pantheon.webp",
    author: "アプリ制作者",
    license: "撮影",
  },
  "vatican-museums": {
    src: "/images/vatican-museums.webp",
    author: "Colin",
    license: "CC BY-SA 3.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Vatican_Museums_Spiral_Staircase_2012.jpg",
  },
  "castel-santangelo": {
    src: "/images/castel-santangelo.webp",
    author: "Adrian104",
    license: "Public domain",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Castel_Sant%27Angelo_Rome.jpg",
  },
  "st-peters-basilica": {
    src: "/images/st-peters-basilica.webp",
    author: "Alvesgaspar",
    license: "CC BY-SA 4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Basilica_di_San_Pietro_in_Vaticano_September_2015-1a.jpg",
  },
  "trevi-fountain": {
    src: "/images/trevi-fountain.webp",
    author: "Diliff",
    license: "CC BY 3.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Trevi_Fountain,_Rome,_Italy_2_-_May_2007.jpg",
  },
  "bocca-della-verita": {
    src: "/images/bocca-della-verita.webp",
    author: "不明（Wikimedia Commons）",
    license: "CC BY-SA 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Bocca_della_verita.jpg",
  },
  "doges-palace": {
    src: "/images/doges-palace.webp",
    author: "Didier Descouens",
    license: "CC BY-SA 4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:(Venice)_Doge%27s_Palace_facing_the_sea.jpg",
  },
  "gallerie-accademia": {
    src: "/images/gallerie-accademia.webp",
    author: "Didier Descouens",
    license: "Public domain",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:(Venice)_Gallerie_dell%27Accademia_-_Interior_(sala_3).jpg",
  },
  "st-marks-basilica": {
    src: "/images/st-marks-basilica.webp",
    author: "Zairon",
    license: "Public domain",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Venezia_Basilica_di_San_Marco_Fassade_2.jpg",
  },
  "british-museum": {
    src: "/images/british-museum.webp",
    author: "Ham",
    license: "CC BY-SA 3.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:British_Museum_from_NE_2.JPG",
  },
  "tower-of-london": {
    src: "/images/tower-of-london.webp",
    author: "Bob Collowan",
    license: "CC BY-SA 3.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Tower_of_London_viewed_from_the_River_Thames.jpg",
  },
  "st-pauls-cathedral": {
    src: "/images/st-pauls-cathedral.webp",
    author: "Mark Fosh",
    license: "CC BY 2.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:St_Pauls_aerial_(cropped).jpg",
  },
  "westminster-abbey": {
    src: "/images/westminster-abbey.webp",
    author: "Tristan Surtel",
    license: "CC BY-SA 4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Westminster_Abbey_and_St_Margaret%27s.jpg",
  },
  "buckingham-palace": {
    src: "/images/buckingham-palace.webp",
    author: "Diliff",
    license: "CC BY-SA 3.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Buckingham_Palace,_London_-_April_2009.jpg",
  },
  "big-ben": {
    src: "/images/big-ben.webp",
    author: "Colin",
    license: "CC BY-SA 4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Big_Ben_at_sunset_-_2014-10-27_17-30.jpg",
  },
  "national-gallery": {
    src: "/images/national-gallery.webp",
    author: "Adam Bishop",
    license: "CC BY-SA 3.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:National_Gallery_London.jpg",
  },
  "london-eye": {
    src: "/images/london-eye.webp",
    author: "User:Diliff",
    license: "CC BY 2.5",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:London_Eye_Twilight_April_2006.jpg",
  },
  "natural-history-museum": {
    src: "/images/natural-history-museum.webp",
    author: "Diliff",
    license: "CC BY-SA 3.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Natural_History_Museum_London_Jan_2006.jpg",
  },
  louvre: {
    src: "/images/louvre.webp",
    author: "Benh LIEU SONG (Flickr)",
    license: "CC BY-SA 3.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Louvre_Museum_Wikimedia_Commons.jpg",
  },
  "eiffel-tower": {
    src: "/images/eiffel-tower.webp",
    author: "Wladyslaw (Taxiarchos228)",
    license: "CC BY 3.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Paris_-_Eiffelturm_und_Marsfeld2.jpg",
  },
  "musee-dorsay": {
    src: "/images/musee-dorsay.webp",
    author: "DXR",
    license: "CC BY-SA 3.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Mus%C3%A9e_d%27Orsay,_North-West_view,_Paris_7e_140402.jpg",
  },
  "arc-de-triomphe": {
    src: "/images/arc-de-triomphe.webp",
    author: "Wilfredo Rodríguez (Wilfredor)",
    license: "CC0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Arc_de_Triomphe_de_l%27%C3%89toile_at_night_vertical_fix.jpg",
  },
  "notre-dame": {
    src: "/images/notre-dame.webp",
    author: "Ali Sabbagh",
    license: "CC0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Notre-Dame_de_Paris,_4_October_2017.jpg",
  },
  "palais-garnier": {
    src: "/images/palais-garnier.webp",
    author: "Thomas Oboe Lee",
    license: "CC BY-SA 4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Palais_Garnier,_Paris.jpg",
  },
  "la-madeleine": {
    src: "/images/la-madeleine.webp",
    author: "Jebulon",
    license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Madeleine_Paris.jpg",
  },
  versailles: {
    src: "/images/versailles.webp",
    author: "Eric Pouhier",
    license: "CC BY-SA 2.5",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Versailles_Palace.jpg",
  },
  "mont-saint-michel": {
    src: "/images/mont-saint-michel.webp",
    author: "Lynx1211",
    license: "CC BY-SA 4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Mont_St_Michel_at_sunrise.jpg",
  },
  "sacre-coeur": {
    src: "/images/sacre-coeur.webp",
    author: "Fernando Losada Rodríguez",
    license: "CC BY-SA 4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Basilique_du_Sacr%C3%A9-C%C5%93ur.001_-_Montmartre.jpg",
  },
  "sainte-chapelle": {
    src: "/images/sainte-chapelle.webp",
    author: "Didier B (Sam67fr)",
    license: "CC BY-SA 2.5",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Sainte_Chapelle_-_Upper_level_1.jpg",
  },
  "sagrada-familia": {
    src: "/images/sagrada-familia.webp",
    author: "Rolafer",
    license: "CC BY-SA 4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Sagrada_Familia_(Barcelona,_Espa%C3%B1a)_-_2011.JPG",
  },
  "park-guell": {
    src: "/images/park-guell.webp",
    author: "Bernard Gagnon",
    license: "CC BY-SA 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Park_G%C3%BCell_02.jpg",
  },
  "casa-batllo": {
    src: "/images/casa-batllo.webp",
    author: "ബിപിൻ",
    license: "CC BY-SA 4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Casa_Batll%C3%B3_-_Barcelona.jpg",
  },
  "museu-picasso": {
    src: "/images/museu-picasso.webp",
    author: "uayebt",
    license: "CC BY 2.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Museu_Picasso_Barcelona.jpg",
  },
  "casa-mila": {
    src: "/images/casa-mila.webp",
    author: "Thomas Ledl",
    license: "CC BY-SA 4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Casa_Mil%C3%A0,_general_view.jpg",
  },
  "palau-musica": {
    src: "/images/palau-musica.webp",
    author: "Tudoi61",
    license: "CC BY-SA 4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Palau_de_la_M%C3%BAsica_Catalana-Palace_of_Catalan_Music_(Image_2).jpg",
  },
  "sant-pau": {
    src: "/images/sant-pau.webp",
    author: "Ank Kumar",
    license: "CC BY-SA 4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:2014_-_Hospital_Sant_Pau,_Barcelona,_Spain_(_Ank_Kumar_)_01.jpg",
  },
  mnac: {
    src: "/images/mnac.webp",
    author: "Mattmca",
    license: "CC BY-SA 3.0 es",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:MNAC_Barcelona.jpg",
  },
  uffizi: {
    src: "/images/uffizi.webp",
    author: "こねるねこ",
    license: "撮影",
  },
  "santa-maria-del-fiore": {
    src: "/images/santa-maria-del-fiore.webp",
    author: "こねるねこ",
    license: "撮影",
  },
  "galleria-accademia-florence": {
    src: "/images/galleria-accademia-florence.webp",
    author: "Jörg Bittner Unna",
    license: "CC BY 3.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:%27David%27_by_Michelangelo_Fir_JBU004.jpg",
  },
  "palazzo-pitti": {
    src: "/images/palazzo-pitti.webp",
    author: "Yanko Malinov",
    license: "CC BY-SA 4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Southern_facade_of_Palazzo_Pitti.jpg",
  },
  "palazzo-vecchio": {
    src: "/images/palazzo-vecchio-low.webp",
    author: "Francesco Bini",
    license: "CC BY-SA 4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Piazza_della_signoria,_palazzo_vecchio,_veduta_01.jpg",
  },
  "santa-croce": {
    src: "/images/santa-croce.webp",
    author: "Rhododendrites",
    license: "CC BY-SA 4.0",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Basilica_di_Santa_Croce_(12437).jpg",
  },
};
