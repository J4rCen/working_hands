import { SafeAreaProvider } from "react-native-safe-area-context"
import getGeolocation from "./utilities/getGeolocation"
import getShiftList from './api/getShiftList'
import { useEffect, useState } from "react"

const App = () => {

    useEffect(() => {

        const [showAlert, setShowAlert] = useState<boolean>(false)
        const [messageAlert, setMessageAlert] = useState<string>('')

        const initApp = async () => {
            const userPosition = await getGeolocation()
            
            if (userPosition.status === 'ok') {
                
            }
        }

        initApp()
    }, [])

    return (
        <SafeAreaProvider>

        </SafeAreaProvider>
    )
}

export default App