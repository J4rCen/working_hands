const baseUrl = 'https://mobile.handswork.pro/api/shifts/map-list-unauthorized?'

const getShiftList = async (latitude: number = 0, longitude: number = 0) => {
    try {
        const response = await fetch(baseUrl + `latitude=${latitude}&longitude=${longitude}`)

        if (!response.ok) {

        }

        return response.json()
    } catch (error) {
        
    }
}

export default getShiftList