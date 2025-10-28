import { Alert, Text, View } from 'react-native';

import { Button } from '../scr/components/Button';

export default function Profile () {

    const saveOnClick = () => {
        Alert.alert('Salvar2', 'Salvando2');
    }

    return (
        <View style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#000',
        }}
        >
            <Text
                style={{
                    color: '#fff',
                }}
            >
                Bem Vindo à Tela de Perfil
            </Text>
            <Button handleSave={saveOnClick} />
        </View>
    );
}