
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, Pressable, Text, useColorScheme } from 'react-native';
import WebView from 'react-native-webview';
import * as Location from 'expo-location';

import { useTheme } from '@/hooks/use-theme';
import { GpsPoint } from '../../utils/activity/types';

interface Props {
    points: GpsPoint[];
    currentLocation: Location.LocationObjectCoords | null;
}

export default function ActivityMap({ points, currentLocation }: Props) {
    const colors = useTheme();
    const colorScheme = useColorScheme();
    const isDark = colorScheme === 'dark';

    const webViewRef = useRef<any>(null);
    const [mapReady, setMapReady] = useState(false);

    const html = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0">
            <link
                rel="stylesheet"
                href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
            />
            <style>
                html, body, #map {
                    width: 100%;
                    height: 100%;
                    margin: 0;
                    background: ${colors.background};
                }

                .leaflet-container {
                    background: ${colors.background};
                }

                .leaflet-tile {
                    filter: ${isDark
                        ? 'grayscale(100%) invert(90%) hue-rotate(180deg) brightness(85%) contrast(85%)'
                        : 'grayscale(100%) brightness(105%) contrast(90%)'};
                }

                .leaflet-control-attribution {
                    font-size: 9px;
                }
            </style>
        </head>
        <body>
            <div id="map"></div>

            <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>

            <script>
                const map = L.map('map', {
                    zoomControl: false,
                    scrollWheelZoom: false,
                }).setView([52.1, 19.1451], 6);

                L.tileLayer(
                    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
                    {
                        maxZoom: 19,
                        attribution: '&copy; OpenStreetMap contributors'
                    }
                ).addTo(map);

                const route = L.polyline([], {
                    color: '${colors.primary}',
                    weight: 5,
                    opacity: 1,
                    lineCap: 'round',
                    lineJoin: 'round',
                }).addTo(map);

                let locationMarker = null;
                let hasCenteredInitially = false;

                window.updateMap = function(data) {
                    const points = data.points.map(point => [
                        point.latitude,
                        point.longitude
                    ]);

                    route.setLatLngs(points);

                    if (data.currentLocation) {
                        const position = [
                            data.currentLocation.latitude,
                            data.currentLocation.longitude
                        ];

                        if (!locationMarker) {
                            locationMarker = L.circleMarker(position, {
                                radius: 8,
                                color: '#FFFFFF',
                                weight: 3,
                                fillColor: '#2785E8',
                                fillOpacity: 1,
                            }).addTo(map);
                        } else {
                            locationMarker.setLatLng(position);
                        }

                        if (!hasCenteredInitially) {
                            map.setView(position, 18);
                            hasCenteredInitially = true;
                        } else {
                            map.panTo(position, {
                                animate: true,
                                duration: 0.5,
                            });
                        }
                    } else if (points.length > 0 && !hasCenteredInitially) {
                        map.setView(points[0], 16);
                        hasCenteredInitially = true;
                    }
                };

                window.centerOnLocation = function() {
                    if (locationMarker) {
                        map.setView(locationMarker.getLatLng(), 16, {
                            animate: true
                        });
                    }
                };
            </script>
        </body>
        </html>
    `;

    useEffect(() => {
        if (!mapReady) return;

        const data = JSON.stringify({
            points,
            currentLocation,
        });

        webViewRef.current?.injectJavaScript(`
            window.updateMap(${data});
            true;
        `);
    }, [mapReady, points, currentLocation]);

    const centerOnLocation = () => {
        webViewRef.current?.injectJavaScript(`
            window.centerOnLocation();
            true;
        `);
    };

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            minHeight: 250,
            borderRadius: 12,
            overflow: 'hidden',
        },
        map: {
            flex: 1,
        },
        centerButton: {
            position: 'absolute',
            right: 12,
            bottom: 12,
            width: 44,
            height: 44,
            borderRadius: 22,
            backgroundColor: colors.card,
            justifyContent: 'center',
            alignItems: 'center',
            elevation: 4,
        },
        centerButtonText: {
            color: colors.primary,
            fontSize: 27,
        },
    });

    return (
        <View style={styles.container}>
            <WebView
                ref={webViewRef}
                style={styles.map}
                source={{ html }}
                originWhitelist={['*']}
                javaScriptEnabled
                scrollEnabled={false}
                onLoadEnd={() => setMapReady(true)}
            />

            <Pressable
                style={styles.centerButton}
                onPress={centerOnLocation}
                disabled={!currentLocation}
            >
                <Text style={styles.centerButtonText}>◎</Text>
            </Pressable>
        </View>
    );
}
