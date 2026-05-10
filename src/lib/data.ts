export interface Kit {
  body: string;
  sleeve?: string;
  collar?: 'v' | 'round' | 'polo';
  stripeColor?: string;
  stripeType?: 'vertical' | 'hoops';
}

export interface Player {
  n: number;
  name: string;
  pos: string;
}

export interface Team {
  kit: Kit;
  players: Player[];
}

export interface FormationPosition {
  id: number;
  role: string;
  x: number;
  y: number;
}

const W = 420, H = 645;
const px = (x: number) => x / W * 100;
const py = (y: number) => y / H * 100;

export const TEAMS: Record<string, Team> = {
  'Arsenal': { kit: { body: '#EF0107', sleeve: '#EF0107', collar: 'round' }, players: [
    { n: 1, name: 'Raya', pos: 'GK' }, { n: 13, name: 'Kepa', pos: 'GK' }, { n: 2, name: 'Saliba', pos: 'CB' },
    { n: 3, name: 'Mosquera', pos: 'CB' }, { n: 4, name: 'White', pos: 'RB' }, { n: 6, name: 'Gabriel', pos: 'CB' },
    { n: 7, name: 'Saka', pos: 'RW' }, { n: 8, name: 'Ødegaard', pos: 'AM' }, { n: 9, name: 'Jesus', pos: 'ST' },
    { n: 11, name: 'Martinelli', pos: 'LW' }, { n: 12, name: 'Timber', pos: 'RB' }, { n: 14, name: 'Gyökeres', pos: 'ST' },
    { n: 16, name: 'Nørgaard', pos: 'CM' }, { n: 17, name: 'Zinchenko', pos: 'LB' }, { n: 19, name: 'Trossard', pos: 'LW' },
    { n: 20, name: 'Madueke', pos: 'RW' }, { n: 29, name: 'Havertz', pos: 'CM' }, { n: 36, name: 'Zubimendi', pos: 'DM' },
    { n: 41, name: 'Rice', pos: 'DM' }, { n: 46, name: 'Lewis-Skelly', pos: 'LB' }
  ] },
  'Aston Villa': { kit: { body: '#670E36', sleeve: '#95BFE5', collar: 'v' }, players: [
    { n: 23, name: 'Martínez', pos: 'GK' }, { n: 40, name: 'Bizot', pos: 'GK' }, { n: 2, name: 'Cash', pos: 'RB' },
    { n: 3, name: 'Lindelöf', pos: 'CB' }, { n: 4, name: 'Konsa', pos: 'CB' }, { n: 5, name: 'Mings', pos: 'CB' },
    { n: 6, name: 'Barkley', pos: 'CM' }, { n: 7, name: 'McGinn', pos: 'CM' }, { n: 8, name: 'Tielemans', pos: 'CM' },
    { n: 9, name: 'Elliott', pos: 'AM' }, { n: 10, name: 'Buendía', pos: 'AM' }, { n: 11, name: 'Watkins', pos: 'ST' },
    { n: 12, name: 'Digne', pos: 'LB' }, { n: 14, name: 'Torres', pos: 'CB' }, { n: 18, name: 'Abraham', pos: 'ST' },
    { n: 19, name: 'Sancho', pos: 'LW' }, { n: 22, name: 'Maatsen', pos: 'LB' }, { n: 24, name: 'Onana', pos: 'DM' },
    { n: 27, name: 'Rogers', pos: 'LW' }, { n: 31, name: 'Bailey', pos: 'RW' }
  ] },
  'Brentford': { kit: { body: '#e30613', sleeve: '#e30613', stripeColor: '#ffffff', stripeType: 'vertical', collar: 'round' }, players: [
    { n: 1, name: 'Kelleher', pos: 'GK' }, { n: 12, name: 'Valdimarsson', pos: 'GK' }, { n: 2, name: 'Hickey', pos: 'RB' },
    { n: 3, name: 'Henry', pos: 'LB' }, { n: 4, name: 'van den Berg', pos: 'CB' }, { n: 5, name: 'Pinnock', pos: 'CB' },
    { n: 6, name: 'Henderson', pos: 'CM' }, { n: 7, name: 'Schade', pos: 'RW' }, { n: 8, name: 'Jensen', pos: 'CM' },
    { n: 9, name: 'Thiago', pos: 'ST' }, { n: 10, name: 'Dasilva', pos: 'CM' }, { n: 11, name: 'Nelson', pos: 'LW' },
    { n: 14, name: 'Carvalho', pos: 'AM' }, { n: 17, name: 'Milambo', pos: 'CM' }, { n: 19, name: 'Ouattara', pos: 'RW' },
    { n: 22, name: 'Collins', pos: 'CB' }, { n: 23, name: 'Lewis-Potter', pos: 'LW' }, { n: 24, name: 'Damsgaard', pos: 'CM' },
    { n: 27, name: 'Janelt', pos: 'CM' }, { n: 33, name: 'Kayode', pos: 'RB' }
  ] },
  'Brighton': { kit: { body: '#0057B8', sleeve: '#ffffff', stripeColor: '#ffffff', stripeType: 'vertical', collar: 'v' }, players: [
    { n: 1, name: 'Verbruggen', pos: 'GK' }, { n: 13, name: 'Steele', pos: 'GK' }, { n: 2, name: 'Lamptey', pos: 'RB' },
    { n: 3, name: 'Kadioglu', pos: 'LB' }, { n: 5, name: 'Dunk', pos: 'CB' }, { n: 6, name: 'Igor', pos: 'CB' },
    { n: 7, name: 'March', pos: 'RW' }, { n: 8, name: 'Gross', pos: 'CM' }, { n: 9, name: 'Tzimas', pos: 'ST' },
    { n: 10, name: 'Rutter', pos: 'AM' }, { n: 11, name: 'Mitoma', pos: 'LW' }, { n: 14, name: 'Baleba', pos: 'DM' },
    { n: 20, name: 'Milner', pos: 'CM' }, { n: 22, name: 'Welbeck', pos: 'ST' }, { n: 24, name: 'Gomez', pos: 'DM' },
    { n: 25, name: 'Ayari', pos: 'CM' }, { n: 26, name: 'van Hecke', pos: 'CB' }, { n: 27, name: 'Wieffer', pos: 'DM' },
    { n: 28, name: 'Estupinan', pos: 'LB' }, { n: 40, name: 'Pedro', pos: 'ST' }
  ] },
  'Chelsea': { kit: { body: '#034694', sleeve: '#034694', collar: 'round' }, players: [
    { n: 1, name: 'Sánchez', pos: 'GK' }, { n: 12, name: 'Jörgensen', pos: 'GK' }, { n: 3, name: 'Cucurella', pos: 'LB' },
    { n: 4, name: 'Tosin', pos: 'CB' }, { n: 5, name: 'Badiashile', pos: 'CB' }, { n: 6, name: 'Colwill', pos: 'CB' },
    { n: 7, name: 'Pedro Neto', pos: 'RW' }, { n: 8, name: 'Fernández', pos: 'DM' }, { n: 9, name: 'Delap', pos: 'ST' },
    { n: 10, name: 'Palmer', pos: 'AM' }, { n: 11, name: 'Gittens', pos: 'LW' }, { n: 20, name: 'João Pedro', pos: 'ST' },
    { n: 21, name: 'Hato', pos: 'LB' }, { n: 23, name: 'Chalobah', pos: 'CB' }, { n: 24, name: 'James', pos: 'RB' },
    { n: 25, name: 'Caicedo', pos: 'DM' }, { n: 27, name: 'Gusto', pos: 'RB' }, { n: 29, name: 'Fofana', pos: 'CB' },
    { n: 41, name: 'Estêvão', pos: 'RW' }, { n: 45, name: 'Lavia', pos: 'DM' }
  ] },
  'Crystal Palace': { kit: { body: '#1B458F', sleeve: '#C4122E', stripeColor: '#C4122E', stripeType: 'vertical', collar: 'round' }, players: [
    { n: 1, name: 'Henderson', pos: 'GK' }, { n: 44, name: 'Benítez', pos: 'GK' }, { n: 2, name: 'Muñoz', pos: 'RB' },
    { n: 3, name: 'Mitchell', pos: 'LB' }, { n: 5, name: 'Lacroix', pos: 'CB' }, { n: 7, name: 'Sarr', pos: 'RW' },
    { n: 8, name: 'Lerma', pos: 'DM' }, { n: 9, name: 'Nketiah', pos: 'ST' }, { n: 10, name: 'Pino', pos: 'AM' },
    { n: 11, name: 'B. Johnson', pos: 'LW' }, { n: 14, name: 'Mateta', pos: 'ST' }, { n: 17, name: 'Clyne', pos: 'RB' },
    { n: 18, name: 'Kamada', pos: 'CM' }, { n: 19, name: 'Hughes', pos: 'CM' }, { n: 20, name: 'Wharton', pos: 'DM' },
    { n: 22, name: 'Strand Larsen', pos: 'ST' }, { n: 24, name: 'Sosa', pos: 'LB' }, { n: 26, name: 'Richards', pos: 'CB' },
    { n: 28, name: 'Doucouré', pos: 'CM' }, { n: 34, name: 'Riad', pos: 'CB' }
  ] },
  'Everton': { kit: { body: '#003399', sleeve: '#003399', collar: 'v' }, players: [
    { n: 1, name: 'Pickford', pos: 'GK' }, { n: 12, name: 'Travers', pos: 'GK' }, { n: 2, name: 'Patterson', pos: 'RB' },
    { n: 5, name: 'Keane', pos: 'CB' }, { n: 6, name: 'Tarkowski', pos: 'CB' }, { n: 7, name: 'McNeil', pos: 'LW' },
    { n: 9, name: 'Beto', pos: 'ST' }, { n: 10, name: 'Ndiaye', pos: 'AM' }, { n: 11, name: 'Barry', pos: 'ST' },
    { n: 15, name: "O'Brien", pos: 'CB' }, { n: 18, name: 'Grealish', pos: 'LW' }, { n: 19, name: 'Mykolenko', pos: 'LB' },
    { n: 20, name: 'Dibling', pos: 'RW' }, { n: 22, name: 'Dewsbury-Hall', pos: 'CM' }, { n: 24, name: 'Alcaraz', pos: 'CM' },
    { n: 27, name: 'Gueye', pos: 'DM' }, { n: 32, name: 'Branthwaite', pos: 'CB' }, { n: 34, name: 'Rohl', pos: 'CM' },
    { n: 37, name: 'Garner', pos: 'CM' }, { n: 42, name: 'Iroegbunam', pos: 'CM' }
  ] },
  'Fulham': { kit: { body: '#FFFFFF', sleeve: '#FFFFFF', collar: 'round' }, players: [
    { n: 1, name: 'Leno', pos: 'GK' }, { n: 23, name: 'Lecomte', pos: 'GK' }, { n: 2, name: 'Tete', pos: 'RB' },
    { n: 3, name: 'Bassey', pos: 'CB' }, { n: 5, name: 'Andersen', pos: 'CB' }, { n: 6, name: 'Reed', pos: 'DM' },
    { n: 7, name: 'Jiménez', pos: 'ST' }, { n: 8, name: 'Wilson', pos: 'RW' }, { n: 9, name: 'Muniz', pos: 'ST' },
    { n: 10, name: 'Cairney', pos: 'AM' }, { n: 15, name: 'Cuenca', pos: 'CB' }, { n: 16, name: 'Berge', pos: 'CM' },
    { n: 17, name: 'Iwobi', pos: 'CM' }, { n: 19, name: 'Chukwueze', pos: 'RW' }, { n: 20, name: 'Lukić', pos: 'DM' },
    { n: 21, name: 'Castagne', pos: 'RB' }, { n: 22, name: 'Kevin', pos: 'LW' }, { n: 31, name: 'Sessegnon', pos: 'LB' },
    { n: 32, name: 'Smith Rowe', pos: 'AM' }, { n: 33, name: 'Diop', pos: 'CB' }
  ] },
  'Liverpool': { kit: { body: '#C8102E', sleeve: '#C8102E', collar: 'v' }, players: [
    { n: 1, name: 'Alisson', pos: 'GK' }, { n: 25, name: 'Mamardashvili', pos: 'GK' }, { n: 2, name: 'Gomez', pos: 'CB' },
    { n: 3, name: 'Endo', pos: 'DM' }, { n: 4, name: 'van Dijk', pos: 'CB' }, { n: 5, name: 'Konaté', pos: 'CB' },
    { n: 6, name: 'Kerkez', pos: 'LB' }, { n: 7, name: 'Wirtz', pos: 'CM' }, { n: 8, name: 'Szoboszlai', pos: 'CM' },
    { n: 9, name: 'Isak', pos: 'ST' }, { n: 10, name: 'Mac Allister', pos: 'DM' }, { n: 11, name: 'Salah', pos: 'RW' },
    { n: 12, name: 'Bradley', pos: 'RB' }, { n: 14, name: 'Chiesa', pos: 'RW' }, { n: 17, name: 'Jones', pos: 'CM' },
    { n: 18, name: 'Gakpo', pos: 'LW' }, { n: 22, name: 'Ekitike', pos: 'ST' }, { n: 26, name: 'Robertson', pos: 'LB' },
    { n: 30, name: 'Frimpong', pos: 'RB' }, { n: 38, name: 'Gravenberch', pos: 'DM' }
  ] },
  'Man City': { kit: { body: '#6CABDD', sleeve: '#6CABDD', collar: 'round' }, players: [
    { n: 1, name: 'Trafford', pos: 'GK' }, { n: 25, name: 'Donnarumma', pos: 'GK' }, { n: 3, name: 'Rúben Dias', pos: 'CB' },
    { n: 4, name: 'Reijnders', pos: 'CM' }, { n: 5, name: 'Stones', pos: 'CB' }, { n: 6, name: 'Aké', pos: 'CB' },
    { n: 7, name: 'Marmoush', pos: 'ST' }, { n: 8, name: 'Kovačić', pos: 'CM' }, { n: 9, name: 'Haaland', pos: 'ST' },
    { n: 10, name: 'Cherki', pos: 'AM' }, { n: 11, name: 'Doku', pos: 'LW' }, { n: 14, name: 'N. González', pos: 'CM' },
    { n: 15, name: 'Guéhi', pos: 'CB' }, { n: 16, name: 'Rodri', pos: 'DM' }, { n: 20, name: 'Bernardo', pos: 'CM' },
    { n: 21, name: 'Aït-Nouri', pos: 'LB' }, { n: 24, name: 'Gvardiol', pos: 'LB' }, { n: 26, name: 'Savinho', pos: 'RW' },
    { n: 47, name: 'Foden', pos: 'RW' }, { n: 82, name: 'R. Lewis', pos: 'RB' }
  ] },
  'Man United': { kit: { body: '#DA020E', sleeve: '#DA020E', collar: 'polo' }, players: [
    { n: 1, name: 'Bayındır', pos: 'GK' }, { n: 24, name: 'Onana', pos: 'GK' }, { n: 2, name: 'Dalot', pos: 'RB' },
    { n: 3, name: 'Mazraoui', pos: 'CB' }, { n: 4, name: 'de Ligt', pos: 'CB' }, { n: 5, name: 'Maguire', pos: 'CB' },
    { n: 6, name: 'L. Martínez', pos: 'CB' }, { n: 7, name: 'Mount', pos: 'CM' }, { n: 8, name: 'B. Fernandes', pos: 'AM' },
    { n: 10, name: 'Cunha', pos: 'ST' }, { n: 11, name: 'Zirkzee', pos: 'ST' }, { n: 13, name: 'Dorgu', pos: 'LB' },
    { n: 15, name: 'Yoro', pos: 'CB' }, { n: 16, name: 'Amad', pos: 'RW' }, { n: 18, name: 'Casemiro', pos: 'DM' },
    { n: 19, name: 'Mbeumo', pos: 'RW' }, { n: 23, name: 'Shaw', pos: 'LB' }, { n: 25, name: 'Ugarte', pos: 'DM' },
    { n: 30, name: 'Šeško', pos: 'ST' }, { n: 37, name: 'Mainoo', pos: 'CM' }
  ] },
  'Newcastle': { kit: { body: '#241F20', sleeve: '#ffffff', stripeColor: '#ffffff', stripeType: 'vertical', collar: 'v' }, players: [
    { n: 1, name: 'Pope', pos: 'GK' }, { n: 32, name: 'Ramsdale', pos: 'GK' }, { n: 2, name: 'Trippier', pos: 'RB' },
    { n: 3, name: 'Hall', pos: 'LB' }, { n: 4, name: 'Botman', pos: 'CB' }, { n: 5, name: 'Schär', pos: 'CB' },
    { n: 7, name: 'Joelinton', pos: 'CM' }, { n: 8, name: 'Tonali', pos: 'CM' }, { n: 9, name: 'Wissa', pos: 'ST' },
    { n: 10, name: 'Gordon', pos: 'LW' }, { n: 11, name: 'Barnes', pos: 'LW' }, { n: 12, name: 'Thiaw', pos: 'CB' },
    { n: 18, name: 'Osula', pos: 'ST' }, { n: 20, name: 'Elanga', pos: 'RW' }, { n: 21, name: 'Livramento', pos: 'RB' },
    { n: 23, name: 'Murphy', pos: 'RW' }, { n: 27, name: 'Woltemade', pos: 'ST' }, { n: 28, name: 'Willock', pos: 'CM' },
    { n: 39, name: 'Guimarães', pos: 'DM' }, { n: 41, name: 'Ramsey', pos: 'CM' }
  ] },
  'Nottm Forest': { kit: { body: '#DD0000', sleeve: '#DD0000', collar: 'round' }, players: [
    { n: 26, name: 'Sels', pos: 'GK' }, { n: 18, name: 'Gunn', pos: 'GK' }, { n: 3, name: 'N. Williams', pos: 'LB' },
    { n: 4, name: 'Morato', pos: 'CB' }, { n: 5, name: 'Murillo', pos: 'CB' }, { n: 6, name: 'Sangaré', pos: 'DM' },
    { n: 7, name: 'Hudson-Odoi', pos: 'RW' }, { n: 8, name: 'Anderson', pos: 'CM' }, { n: 9, name: 'Awoniyi', pos: 'ST' },
    { n: 10, name: 'Gibbs-White', pos: 'AM' }, { n: 11, name: 'Wood', pos: 'ST' }, { n: 14, name: 'Ndoye', pos: 'RW' },
    { n: 17, name: 'da Silva', pos: 'RB' }, { n: 19, name: 'I. Jesus', pos: 'ST' }, { n: 20, name: 'Lucca', pos: 'ST' },
    { n: 21, name: 'Hutchinson', pos: 'AM' }, { n: 22, name: 'Yates', pos: 'CM' }, { n: 24, name: 'McAtee', pos: 'CM' },
    { n: 25, name: 'Netz', pos: 'LB' }, { n: 34, name: 'Aina', pos: 'RB' }
  ] },
  'Spurs': { kit: { body: '#FFFFFF', sleeve: '#FFFFFF', collar: 'v' }, players: [
    { n: 1, name: 'Vicario', pos: 'GK' }, { n: 31, name: 'Kinský', pos: 'GK' }, { n: 3, name: 'Drăgușin', pos: 'CB' },
    { n: 4, name: 'Danso', pos: 'CB' }, { n: 6, name: 'Palhinha', pos: 'DM' }, { n: 7, name: 'X. Simons', pos: 'AM' },
    { n: 8, name: 'Bissouma', pos: 'DM' }, { n: 9, name: 'Richarlison', pos: 'ST' }, { n: 10, name: 'Maddison', pos: 'AM' },
    { n: 11, name: 'Tel', pos: 'LW' }, { n: 13, name: 'Udogie', pos: 'LB' }, { n: 14, name: 'Gray', pos: 'CM' },
    { n: 15, name: 'Bergvall', pos: 'CM' }, { n: 17, name: 'Romero', pos: 'CB' }, { n: 19, name: 'Solanke', pos: 'ST' },
    { n: 20, name: 'Kudus', pos: 'RW' }, { n: 21, name: 'Kulusevski', pos: 'RW' }, { n: 22, name: 'Gallagher', pos: 'CM' },
    { n: 23, name: 'Porro', pos: 'RB' }, { n: 29, name: 'Bentancur', pos: 'CM' }
  ] },
  'West Ham': { kit: { body: '#7A263A', sleeve: '#1BB1E7', collar: 'round' }, players: [
    { n: 1, name: 'Hermansen', pos: 'GK' }, { n: 22, name: 'Fabianski', pos: 'GK' }, { n: 2, name: 'Walker-Peters', pos: 'RB' },
    { n: 3, name: 'Kilman', pos: 'CB' }, { n: 4, name: 'Disasi', pos: 'CB' }, { n: 7, name: 'Summerville', pos: 'LW' },
    { n: 9, name: 'C. Wilson', pos: 'ST' }, { n: 11, name: 'Castellanos', pos: 'ST' }, { n: 12, name: 'Diouf', pos: 'LB' },
    { n: 15, name: 'Mavropanos', pos: 'CB' }, { n: 17, name: 'Traore', pos: 'RW' }, { n: 18, name: 'Fernandes', pos: 'CM' },
    { n: 19, name: 'Felipe', pos: 'LW' }, { n: 20, name: 'Bowen', pos: 'RW' }, { n: 25, name: 'Todibo', pos: 'CB' },
    { n: 27, name: 'Magassa', pos: 'DM' }, { n: 28, name: 'Souček', pos: 'CM' }, { n: 29, name: 'Wan-Bissaka', pos: 'RB' },
    { n: 23, name: 'Areola', pos: 'GK' }, { n: 32, name: 'Potts', pos: 'CM' }
  ] },
  'Wolves': { kit: { body: '#FDB913', sleeve: '#231F20', collar: 'v' }, players: [
    { n: 1, name: 'Sá', pos: 'GK' }, { n: 31, name: 'Johnstone', pos: 'GK' }, { n: 2, name: 'Doherty', pos: 'RB' },
    { n: 3, name: 'Bueno', pos: 'LB' }, { n: 4, name: 'S. Bueno', pos: 'CB' }, { n: 6, name: 'Wolfe', pos: 'CB' },
    { n: 7, name: 'André', pos: 'DM' }, { n: 8, name: 'Gomes', pos: 'CM' }, { n: 9, name: 'Armstrong', pos: 'ST' },
    { n: 11, name: 'Hwang', pos: 'ST' }, { n: 14, name: 'Arokodare', pos: 'ST' }, { n: 15, name: 'Mosquera', pos: 'CB' },
    { n: 17, name: 'Lima', pos: 'RB' }, { n: 21, name: 'R. Gomes', pos: 'RW' }, { n: 24, name: 'Toti', pos: 'CB' },
    { n: 27, name: 'Bellegarde', pos: 'CM' }, { n: 30, name: 'González', pos: 'LW' }, { n: 36, name: 'Mané', pos: 'RW' },
    { n: 37, name: 'Krejčí', pos: 'CB' }, { n: 47, name: 'A. Gomes', pos: 'AM' }
  ] },
  'Bournemouth': { kit: { body: '#DA291C', sleeve: '#000000', collar: 'round' }, players: [
    { n: 1, name: 'Neto', pos: 'GK' }, { n: 13, name: 'Travers', pos: 'GK' }, { n: 2, name: 'Smith', pos: 'RB' },
    { n: 3, name: 'Kerkez', pos: 'LB' }, { n: 4, name: 'Christie', pos: 'CM' }, { n: 5, name: 'Senesi', pos: 'CB' },
    { n: 6, name: 'Kelly', pos: 'CB' }, { n: 8, name: 'Cook', pos: 'DM' }, { n: 9, name: 'Evanilson', pos: 'ST' },
    { n: 11, name: 'Dango', pos: 'LW' }, { n: 16, name: 'Scott', pos: 'CM' }, { n: 17, name: 'Sinisterra', pos: 'LW' },
    { n: 19, name: 'Kluivert', pos: 'AM' }, { n: 21, name: 'Jebbison', pos: 'ST' }, { n: 24, name: 'Semenyo', pos: 'RW' },
    { n: 25, name: 'Billing', pos: 'CM' }, { n: 26, name: 'Ünal', pos: 'ST' }, { n: 27, name: 'Brooks', pos: 'AM' },
    { n: 28, name: 'Tavernier', pos: 'RW' }, { n: 30, name: 'Hill', pos: 'CB' }
  ] },
  'Leeds United': { kit: { body: '#FFFFFF', sleeve: '#FFFFFF', collar: 'round' }, players: [
    { n: 1, name: 'Perri', pos: 'GK' }, { n: 26, name: 'Darlow', pos: 'GK' }, { n: 2, name: 'Bogle', pos: 'RB' },
    { n: 3, name: 'Gudmundsson', pos: 'LB' }, { n: 4, name: 'Ampadu', pos: 'DM' }, { n: 5, name: 'Struijk', pos: 'CB' },
    { n: 6, name: 'Rodon', pos: 'CB' }, { n: 7, name: 'James', pos: 'LW' }, { n: 8, name: 'Longstaff', pos: 'CM' },
    { n: 9, name: 'Calvert-Lewin', pos: 'ST' }, { n: 10, name: 'Piroe', pos: 'AM' }, { n: 11, name: 'Aaronson', pos: 'CM' },
    { n: 14, name: 'Nmecha', pos: 'ST' }, { n: 15, name: 'Bijol', pos: 'CB' }, { n: 18, name: 'Stach', pos: 'CM' },
    { n: 19, name: 'Okafor', pos: 'LW' }, { n: 20, name: 'Harrison', pos: 'RW' }, { n: 22, name: 'Tanaka', pos: 'CM' },
    { n: 24, name: 'Justin', pos: 'RB' }, { n: 29, name: 'Gnonto', pos: 'RW' }
  ] },
  'Burnley': { kit: { body: '#6C1D45', sleeve: '#6C1D45', collar: 'v' }, players: [
    { n: 1, name: 'Dúbravka', pos: 'GK' }, { n: 32, name: 'Hladký', pos: 'GK' }, { n: 2, name: 'Walker', pos: 'RB' },
    { n: 3, name: 'Hartman', pos: 'LB' }, { n: 4, name: 'Worrall', pos: 'CB' }, { n: 5, name: 'Estève', pos: 'CB' },
    { n: 6, name: 'Tuanzebe', pos: 'CB' }, { n: 7, name: 'Bruun Larsen', pos: 'RW' }, { n: 8, name: 'Ugochukwu', pos: 'DM' },
    { n: 9, name: 'Foster', pos: 'ST' }, { n: 10, name: 'Edwards', pos: 'LW' }, { n: 14, name: 'Roberts', pos: 'RB' },
    { n: 16, name: 'Florentino', pos: 'DM' }, { n: 17, name: 'Tchaouna', pos: 'LW' }, { n: 19, name: 'Flemming', pos: 'AM' },
    { n: 20, name: 'Ward-Prowse', pos: 'CM' }, { n: 24, name: 'Cullen', pos: 'CM' }, { n: 25, name: 'Amdouni', pos: 'ST' },
    { n: 27, name: 'Broja', pos: 'ST' }, { n: 31, name: 'Trésor', pos: 'LW' }
  ] },
  'Sunderland': { kit: { body: '#EB0A1E', sleeve: '#000000', stripeColor: '#000000', stripeType: 'vertical', collar: 'round' }, players: [
    { n: 1, name: 'Patterson', pos: 'GK' }, { n: 22, name: 'Roefs', pos: 'GK' }, { n: 3, name: 'Cirkin', pos: 'LB' },
    { n: 4, name: 'Neil', pos: 'CM' }, { n: 5, name: 'Ballard', pos: 'CB' }, { n: 6, name: 'Geertruida', pos: 'RB' },
    { n: 7, name: 'Talbi', pos: 'RW' }, { n: 9, name: 'Brobbey', pos: 'ST' }, { n: 11, name: 'Rigg', pos: 'AM' },
    { n: 12, name: 'Mayenda', pos: 'ST' }, { n: 14, name: 'Mundle', pos: 'LW' }, { n: 15, name: 'Alderete', pos: 'CB' },
    { n: 17, name: 'Reinildo', pos: 'LB' }, { n: 18, name: 'Isidor', pos: 'ST' }, { n: 19, name: 'Diarra', pos: 'CM' },
    { n: 20, name: 'Mukiele', pos: 'RB' }, { n: 24, name: 'Adingra', pos: 'LW' }, { n: 25, name: 'Traoré', pos: 'RW' },
    { n: 28, name: 'Le Fée', pos: 'CM' }, { n: 34, name: 'Xhaka', pos: 'DM' }
  ] },
};

export const FORMATIONS: Record<string, FormationPosition[]> = {
  '4-4-2': [
    { id: 0, role: 'GK', x: px(210), y: py(590) }, { id: 1, role: 'RB', x: px(358), y: py(488) },
    { id: 2, role: 'CB', x: px(268), y: py(468) }, { id: 3, role: 'CB', x: px(152), y: py(468) },
    { id: 4, role: 'LB', x: px(62), y: py(488) }, { id: 5, role: 'RM', x: px(358), y: py(340) },
    { id: 6, role: 'CM', x: px(268), y: py(320) }, { id: 7, role: 'CM', x: px(152), y: py(320) },
    { id: 8, role: 'LM', x: px(62), y: py(340) }, { id: 9, role: 'ST', x: px(268), y: py(185) },
    { id: 10, role: 'ST', x: px(152), y: py(185) },
  ],
  '4-3-3': [
    { id: 0, role: 'GK', x: px(210), y: py(590) }, { id: 1, role: 'RB', x: px(358), y: py(488) },
    { id: 2, role: 'CB', x: px(268), y: py(468) }, { id: 3, role: 'CB', x: px(152), y: py(468) },
    { id: 4, role: 'LB', x: px(62), y: py(488) }, { id: 5, role: 'CM', x: px(318), y: py(330) },
    { id: 6, role: 'CM', x: px(210), y: py(310) }, { id: 7, role: 'CM', x: px(102), y: py(330) },
    { id: 8, role: 'RW', x: px(358), y: py(178) }, { id: 9, role: 'ST', x: px(210), y: py(158) },
    { id: 10, role: 'LW', x: px(62), y: py(178) },
  ],
  '4-2-3-1': [
    { id: 0, role: 'GK', x: px(210), y: py(590) }, { id: 1, role: 'RB', x: px(358), y: py(488) },
    { id: 2, role: 'CB', x: px(268), y: py(468) }, { id: 3, role: 'CB', x: px(152), y: py(468) },
    { id: 4, role: 'LB', x: px(62), y: py(488) }, { id: 5, role: 'DM', x: px(268), y: py(378) },
    { id: 6, role: 'DM', x: px(152), y: py(378) }, { id: 7, role: 'AM', x: px(318), y: py(268) },
    { id: 8, role: 'AM', x: px(210), y: py(252) }, { id: 9, role: 'AM', x: px(102), y: py(268) },
    { id: 10, role: 'ST', x: px(210), y: py(155) },
  ],
  '3-5-2': [
    { id: 0, role: 'GK', x: px(210), y: py(590) }, { id: 1, role: 'CB', x: px(308), y: py(478) },
    { id: 2, role: 'CB', x: px(210), y: py(462) }, { id: 3, role: 'CB', x: px(112), y: py(478) },
    { id: 4, role: 'RWB', x: px(378), y: py(358) }, { id: 5, role: 'CM', x: px(290), y: py(328) },
    { id: 6, role: 'CM', x: px(210), y: py(315) }, { id: 7, role: 'CM', x: px(130), y: py(328) },
    { id: 8, role: 'LWB', x: px(42), y: py(358) }, { id: 9, role: 'ST', x: px(268), y: py(178) },
    { id: 10, role: 'ST', x: px(152), y: py(178) },
  ],
  '5-3-2': [
    { id: 0, role: 'GK', x: px(210), y: py(590) }, { id: 1, role: 'RWB', x: px(375), y: py(480) },
    { id: 2, role: 'CB', x: px(305), y: py(458) }, { id: 3, role: 'CB', x: px(210), y: py(448) },
    { id: 4, role: 'CB', x: px(115), y: py(458) }, { id: 5, role: 'LWB', x: px(45), y: py(480) },
    { id: 6, role: 'CM', x: px(300), y: py(335) }, { id: 7, role: 'CM', x: px(210), y: py(315) },
    { id: 8, role: 'CM', x: px(120), y: py(335) }, { id: 9, role: 'ST', x: px(268), y: py(182) },
    { id: 10, role: 'ST', x: px(152), y: py(182) },
  ],
  '4-1-4-1': [
    { id: 0, role: 'GK', x: px(210), y: py(590) }, { id: 1, role: 'RB', x: px(358), y: py(488) },
    { id: 2, role: 'CB', x: px(268), y: py(468) }, { id: 3, role: 'CB', x: px(152), y: py(468) },
    { id: 4, role: 'LB', x: px(62), y: py(488) }, { id: 5, role: 'DM', x: px(210), y: py(392) },
    { id: 6, role: 'RM', x: px(358), y: py(295) }, { id: 7, role: 'CM', x: px(268), y: py(280) },
    { id: 8, role: 'CM', x: px(152), y: py(280) }, { id: 9, role: 'LM', x: px(62), y: py(295) },
    { id: 10, role: 'ST', x: px(210), y: py(160) },
  ],
  '3-4-3': [
    { id: 0, role: 'GK', x: px(210), y: py(590) }, { id: 1, role: 'CB', x: px(300), y: py(478) },
    { id: 2, role: 'CB', x: px(210), y: py(462) }, { id: 3, role: 'CB', x: px(120), y: py(478) },
    { id: 4, role: 'RM', x: px(370), y: py(338) }, { id: 5, role: 'CM', x: px(268), y: py(314) },
    { id: 6, role: 'CM', x: px(152), y: py(314) }, { id: 7, role: 'LM', x: px(50), y: py(338) },
    { id: 8, role: 'RW', x: px(358), y: py(178) }, { id: 9, role: 'ST', x: px(210), y: py(158) },
    { id: 10, role: 'LW', x: px(62), y: py(178) },
  ],
};
