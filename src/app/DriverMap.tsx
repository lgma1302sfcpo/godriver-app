import React, { useEffect, useState } from "react";
import { Alert, Dimensions, StyleSheet, View } from "react-native";
import MapView, { Marker } from "react-native-maps";
import socket from "../services/socket";
import { useAuthStore } from "../store/useAuthStore";
import { useLocationStore } from "../store/useLocationStore";

export default function DriverMap() {
    const { coords, startTracking } = useLocationStore();
    const { user } = useAuthStore();
    const [currentRide, setCurrentRide] = useState<any>(null);

    useEffect(() => {
        startTracking();
    }, []);

    useEffect(() => {
        if (!user?._id) return;

        // Identifica e marca o motorista como online
        socket.emit("identify", user._id);
        socket.emit("driver_online", user._id);

        // Escuta novas corridas
        socket.on("ride_request", (ride) => {
            console.log("🚗 Nova corrida recebida:", ride);
            Alert.alert(
                "🚗 Nova corrida!",
                "Deseja aceitar?",
                [
                    {
                        text: "Recusar",
                        style: "cancel",
                    },
                    {
                        text: "Aceitar",
                        onPress: () => {
                            setCurrentRide(ride);
                            socket.emit("ride_accept", {
                                rideId: ride._id,
                                driverId: user._id,
                            });
                        },
                    },
                ],
                { cancelable: false }
            );
        });

        // Quando uma corrida é aceita
        socket.on("ride_accepted", (ride) => {
            if (ride.driverId === user._id) {
                Alert.alert("✅ Corrida aceita com sucesso!");
                setCurrentRide(ride);
            }
        });

        return () => {
            socket.off("ride_request");
            socket.off("ride_accepted");
        };
    }, [user]);

    return (
        <View style={styles.container}>
            {coords && (
                <MapView
                    style={styles.map}
                    initialRegion={{
                        latitude: coords.latitude,
                        longitude: coords.longitude,
                        latitudeDelta: 0.01,
                        longitudeDelta: 0.01,
                    }}
                >
                    <Marker coordinate={coords} title="Você (Motorista)" pinColor="red" />

                    {currentRide && (
                        <Marker
                            coordinate={currentRide.origin}
                            title="Ponto de Embarque"
                            pinColor="green"
                        />
                    )}
                </MapView>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    map: { width: Dimensions.get("window").width, height: Dimensions.get("window").height },
});
