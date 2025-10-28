import { Link } from 'expo-router';
import { Text, View } from "react-native";

export default function Root() {
    return (
        <View
          style={{
            flex: 1,
            alignItems: 'center',
            justifyContent:'center',
            backgroundColor: '#000',
          }}
        >
            <Text
              style={{
                color: '#fff',
              }}
            >
                Welcome!
            </Text>
              <Link href={'/home'} style={{
                color: '#9e1c9eff',
                textDecorationLine: 'underline',
               }}>
                    Ir para Pagina Inicial
              </Link>
              <Link href={'/profile'} style={{
                color: '#3db91dff',
                textDecorationLine: 'underline',
               }}>
                    Ir para Pagina de Perfil
              </Link>
        </View>
    )
}