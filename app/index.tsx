import { View, Text, Button, StyleSheet } from "react-native"
import { useCameraPermissions, CameraView } from "expo-camera"
import { CameraSideType } from "../type/camera-side-type"
import { useState } from "react"

const Screen = () => {
    const [permission, requestPermission] = useCameraPermissions()
    const [cameraSide, setCameraSide] = useState<CameraSideType>("front")

    const handleCameraSideButton = () => {
        if(cameraSide === "back"){
            setCameraSide("front")
        }else{
            setCameraSide("back")
        }
    }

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
                facing={cameraSide}
            >

            </CameraView>
            <Button 
                title={"Mudar para lado: " + cameraSide === "front" ? "Traseiro" : "Frontal"}
                onPress={handleCameraSideButton}
            />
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