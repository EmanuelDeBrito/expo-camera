import { View, Text, Button, StyleSheet } from "react-native"
import { useCameraPermissions, CameraView, BarcodeScanningResult } from "expo-camera"
import { CameraSideType } from "../type/camera-side-type"
import { CameraFlashType } from "../type/camera-flash-type"
import { useState } from "react"

const Screen = () => {
    const [permission, requestPermission] = useCameraPermissions()
    const [cameraSide, setCameraSide] = useState<CameraSideType>("front")
    const [cameraFlash, setCameraFlash] = useState<CameraFlashType>("off")
    const [qrCodeData, setQrCodeData] = useState("")

    const handleCameraSide = () => {
        if(cameraSide === "back"){
            setCameraSide("front")
        }else{
            setCameraSide("back")
        }
    }

    const handleCameraFlash = () => {
        switch(cameraFlash){
            case "off":
                setCameraFlash("on")
                break
            case "on":
                setCameraFlash("auto")
                break
            case "auto":
                setCameraFlash("off")
                break
        }
    }

    const handleQrCode = (result: BarcodeScanningResult) => {
        setQrCodeData(result.data)
    }

    if(!permission) return <View />

    if(!permission.granted){
        return(
            <View style={styles.container}>
                <Text style={styles.title}>Você precisa conceder permissões</Text>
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
                flash={cameraFlash}
                onBarcodeScanned={handleQrCode}
            >

            </CameraView>
            <Button 
                title={cameraSide === "front" ? "Traseiro" : "Frontal"}
                onPress={handleCameraSide}
            />
            <View>
                <Text style={styles.title}>Estado do FLASH: {cameraFlash}</Text>
                <Button 
                    title="Mudar Flash"
                    onPress={handleCameraFlash}
                />
            </View>
            <View>
                <Text style={styles.title}>Conteúdo QR Code: {qrCodeData}</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 18,
        fontWeight: '500',
        textAlign: 'center'
    },
    camera: {
        width: '100%',
        height: 500
    }
})

export default Screen