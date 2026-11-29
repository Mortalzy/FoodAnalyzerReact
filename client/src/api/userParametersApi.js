import { API } from "../constants"

const createUserParameters = async (formData, token) => {
    const response = await fetch(API.USER_PARAMETERS, {
        method: "POST",
        headers: { 
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData),
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(`${data.message} (${response.status})`)
    }

    return data
}

const getUserParameters = async (token) => {
    const response = fetch(API.USER_PARAMETERS, {
        method: "GET",
        headers: { 
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
        },
    })

    const data = await response.json()

    if (!response.ok) {
        throw new Error(`${data.message} (${response.status})`)
    }

    return data
}

export {
    createUserParameters,
    getUserParameters,
}