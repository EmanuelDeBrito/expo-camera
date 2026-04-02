import { View, Text, Button, StyleSheet } from "react-native"
import { useCameraPermissions, CameraView } from "expo-camera"

const Screen = () => {
    const [permission, requestPermission] = useCameraPermissions()

    if(!permission) return <View />

    if(!permission.granted){
        return(
            <View style={styles.container}>
                <Text style={styles.permissionText}>Você precisa conceder permissões</Text>
                <Button 
                    title="Conceder Permissões"
                    onPress={requestPermission}
                />
            </View>
        )
    }

    return(
        <View>
            <CameraView
                style={styles.camera}
            >

            </CameraView>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    permissionText: {
        fontSize: 20,
        fontWeight: '500'
    },
    camera: {
        width: '100%',
        height: 500
    }
})

export default Screen