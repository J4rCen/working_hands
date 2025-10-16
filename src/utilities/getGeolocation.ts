import { PermissionsAndroid, Platform } from "react-native"
import Geolocation from 'react-native-geolocation-service';

const getGeolocation = async () => {

    try {
        let granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
        )

        if (granted === 'granted') {
            const positionRequest: {status: string, data: object} = await new Promise((resolve, reject) => {
                Geolocation.getCurrentPosition(
                    (position) => {
                        const {latitude, longitude} = position.coords;
                        resolve({status: 'ok', data: {latitude, longitude}});
                    },
                    (error) => {
                        reject({status: 'error', data: {message: 'Ошибка при получении геолокации:', error: error.message}})
                    },
                    {
                        enableHighAccuracy: true,
                        timeout: 15000,
                        maximumAge: 10000,
                        forceRequestLocation: true,
                        showLocationDialog: true,
                    },
                );
            })

            return positionRequest
        } else {
            return {status: 'error', data: {message: 'Для работы приложения нужен доступ к геоданным, зайдите в настройки и проверьте разрешения получения геоданных'}}
        }

    } catch (error) {
        console.error(error)
        return {status: 'error', data: {message: 'При запросе геоднных произошла ошибка', error}}
    }

}

export default getGeolocation