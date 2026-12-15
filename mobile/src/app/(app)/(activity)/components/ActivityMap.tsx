import { useEffect, useRef } from 'react';
import { StyleSheet } from 'react-native';
import WebView from 'react-native-webview';

import { useTheme } from '@/hooks/use-theme';
import { GpsPoint } from '../constants';
import { radius } from '@/theme/radius';

interface Props {
    points: GpsPoint[];
}

export default function ActivityMap({ points }: Props) {
    const colors = useTheme();
    const webViewRef = useRef<any>(null);//any bo MapView rzuca błąd typowania którego nie chce mi się dotykać :)
    
    const isDark = colors.background === '#17252D';

    //mapa przez HTML bo MapLibre z którego chciałem skorzystać nie może być testowany na Expo GO, a nie chce mi się instalować tej apki na tel i budować
    //leaflet w ten sposób przez przekazanie HTML'a się buduje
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
                    box-sizing: border-box;
                    background: ${colors.background};
                }

                .leaflet-container {
                    background: ${colors.background};
                    border-radius: ${radius.md}px;
                    border: ${colors.border} 1px solid;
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

                let route = L.polyline([], {
                    color: '${colors.primary}',
                    weight: 5,
                    opacity: 1,
                    lineCap: 'round',
                    lineJoin: 'round',
                }).addTo(map);

                let currentPosition = null;

                function updateMap(data) {
                    const points = data.points.map(point => [
                        point.latitude,
                        point.longitude
                    ]);

                    route.setLatLngs(points);

                    if (points.length > 0 && data.followRoute) {
                        if (points.length === 1) {
                            map.setView(points[0], 16);
                        } else {
                            map.fitBounds(route.getBounds(), {
                                padding: [30, 30]
                            });
                        }
                    }

                    if (data.currentPosition && !points.length) {
                        currentPosition = data.currentPosition;
                        map.setView([
                            currentPosition.latitude,
                            currentPosition.longitude
                        ], 16);
                    }
                }

                document.addEventListener('message', event => {
                    updateMap(JSON.parse(event.data));
                });

                window.addEventListener('message', event => {
                    updateMap(JSON.parse(event.data));
                });

                window.updateMap = updateMap;
                window.mapReady = true;
            </script>
        </body>
        </html>
    `;

    useEffect(() => {
        webViewRef.current?.postMessage(JSON.stringify({
            points,
            followRoute: false,
        }));
    }, [points]);

    return (
        <WebView
            ref={webViewRef}
            style={styles.map}
            source={{ html }}
            originWhitelist={['*']}
            javaScriptEnabled
            scrollEnabled={false}
            onLoadEnd={() => {
                webViewRef.current?.postMessage(JSON.stringify({
                    points,
                    followRoute: false,
                }));
            }}
        />
    );
}

const styles = StyleSheet.create({
    map: {
        flex: 1,
        minHeight: 250,
        borderRadius: 12,
        overflow: 'hidden',
    },
});
