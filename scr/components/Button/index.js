import { Text, TouchableOpacity } from "react-native";

export const Button = (props) => {
    return (
        <TouchableOpacity 
            style = {{
                backgroundColor: '#05186dff',
                width:'70%',
                height: 40,
                marginVertical: 10,
                borderRadius: 10,
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
            }}
            onPress={props.handleSave}
            activeOpacity={.6}
        >
            <Text 
                style = {{
                    color: '#FFF',
                }}
            >
                Salvar
            </Text>
        </TouchableOpacity>
    );
};