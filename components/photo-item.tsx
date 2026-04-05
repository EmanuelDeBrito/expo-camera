import { Image, StyleSheet } from "react-native"

type Props = {
    uri: string
}

export const PhotoItem = ({ uri }: Props) => {
    return(
        <Image 
            style={styles.photo}
            source={{ uri: uri }}
            resizeMode="cover"
        />
    )
}

const styles = StyleSheet.create({
    photo: {
        width: 150,
        height: 150,
        marginTop: 10
    }
})