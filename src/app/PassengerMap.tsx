import React, { useEffect } from "react";
import { Alert, Button, Dimensions, StyleSheet, View } from "react-native";
import MapView, { Marker } from "react-native-maps";
import socket from "../services/socket";
import { useAuthStore } from "../store/useAuthStore";
import { useLocationStore } from "../store/useLocationStore";

export default function PassengerMap() {
    const { coords, startTracking } = useLocationStore();
    const { user } = useAuthStore();

    useEffect(() => {
        startTracking();
    }, []);

    useEffect(() => {
        if (user?._id) {
            socket.emit("identify", user._id);
        }

        socket.on("ride_accepted", (ride) => {
            if (ride.passengerId === user._id) {
                Alert.alert("🎉 Corrida aceita!", `Motorista: ${ride.driverId}`);
            }
        });

        return () => {
            socket.off("ride_accepted");
        };
    }, [user]);

    const handleRideRequest = () => {
        if (!coords || !user) return;

        const destination = {
            latitude: coords.latitude + 0.003,
            longitude: coords.longitude + 0.003,
        };

        socket.emit("ride_request", {
            passengerId: user._id,
            origin: coords,
            destination,
        });

        Alert.alert("🚕 Corrida solicitada", "Aguardando motorista...");
    };

    return (
        <View style={styles.container}>
            {coords && (
                <>
                    <MapView
                        style={styles.map}
                        initialRegion={{
                            latitude: coords.latitude,
                            longitude: coords.longitude,
                            latitudeDelta: 0.01,
                            longitudeDelta: 0.01,
                        }}
                    >
                        <Marker coordinate={coords} title="Você está aqui" pinColor="blue" />
                    </MapView>

                    <View style={styles.buttonContainer}>
                        <Button title="Pedir Corrida" onPress={handleRideRequest} />
                    </View>
                </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    map: { width: Dimensions.get("window").width, height: Dimensions.get("window").height },
    buttonContainer: {
        position: "absolute",
        bottom: 50,
        left: 0,
        right: 0,
        alignItems: "center",
    },
});
