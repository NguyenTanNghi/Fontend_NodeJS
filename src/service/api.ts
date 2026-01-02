import axios from "axios";

const loginApi = async (username: string, password: string) => {
    const url = "http://localhost:8080/api/login";
    return await axios.post(url, {
        username,
        password,
    });
}
const getAccountApi = async (access_token: string) => {
    const url = "http://localhost:8080/api/account";
    return await axios.get(url, {
        headers: {
            Authorization: `Bearer ${access_token}`
        }
    });
}
export { loginApi, getAccountApi };