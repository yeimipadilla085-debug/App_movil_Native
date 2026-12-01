import { ScrollView, StyleSheet } from 'react-native';
import Encabezado from '../../components/Encabezado';
import TarjetaHobby from '../../components/TarjetaHobby';
import { colores } from '../../constants/tema';
import { mostrarAlerta } from '../../constants/alerta';

const hobbies = [
  {
    id: '1',
    nombre: 'Videojuegos',
    descripcion: 'psicologia y novelas visuales',
    nombreIcono: 'game-controller-outline' as const,
    detalle: 'me gusta jugar roblox 😍',
  },
  {
    id: '2',
    nombre: 'Arte',
    descripcion: 'Obras de arte y dibujo',
    nombreIcono: 'brush-outline' as const,
    detalle: 'Me gusta dibujar y pintar cosas profundas  ',
  },
  {
    id: '3',
    nombre: 'patinaje',
    descripcion: 'Ciclo rutas',
    nombreIcono: 'bicycle-outline' as const,
    detalle: 'me llama la atencion, me hace sentir libre',
  },
  {
    id: '4',
    nombre: 'peliculas',
    descripcion: 'Fantasía, terror, psicologia',
    nombreIcono: 'book-outline' as const,
    detalle: 'me encantan las peliculas de Tim Burton',
  },
];

const Hobbies = () => {
  return (
    <ScrollView style={estilos.contenedor} contentContainerStyle={estilos.contenido}>
      <Encabezado subtitulo="Intereses" nombreIcono="heart" />

      {hobbies.map((h) => (
        <TarjetaHobby
          key={h.id}
          nombre={h.nombre}
          descripcion={h.descripcion}
          nombreIcono={h.nombreIcono}
          onPress={() => mostrarAlerta(h.nombre, h.detalle)}
        />
      ))}
    </ScrollView>
  );
};

export default Hobbies;

const estilos = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: colores.fondo },
  contenido: { paddingHorizontal: 16, paddingBottom: 32 },
});
