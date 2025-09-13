import axios from 'axios';

const instance = axios.create({
  baseURL: 'http://localhost:3000/api',
  timeout: 20000,
  headers: {
    'Content-Type': 'application/json',
  }
});

export const registerUser = async (data) => {
    try {
        const response = await instance.post('/auth/register', data, {withCredentials: true})
        return {data: response.data, status: response.status};
    } catch (error) {
        const {response} = error;
        return {data: response.data, status: response.status};
    }

}

export const loginUser = async (data) => {
    try {
        const response = await instance.post('/auth/login', data, {withCredentials: true})
        return {data: response.data, status: response.status};;
    } catch (error) {
        const {response} = error;
        return {data: response.data, status: response.status};
    }

}

export const changePassword = async (data) => {
    try {
        const response = await instance.patch('/auth/changePassword', data, {withCredentials: true}) 
        return {data: response.data, status: response.status};;
    } catch (error) {
        const {response} = error;
        return {data: response.data, status: response.status};
    }
}

export const getCustomFile = async (data) => {
  try {
    const response = await instance.post("/func/download-excel",data, {withCredentials: true, responseType: 'blob'})
    return {data: response.data, status: response.status};
  } catch (error) {
    const {response} = error;
    return {data: response.data, status: response.status};
  }
}

export const uploadForm = async (data) => {
  try {
    const response = await instance.post("/func/submit", data, {withCredentials: true})
    return {data: response.data, status: response.status};
  } catch (error) {
    const {response} = error;
    return {data: response.data, status: response.status};
  }
}

export const getInfoAI = async (data) => {
  
  try {
    const response = await axios.post("http://localhost:3000/api/func/extract", data,
       {
      withCredentials: true,
    });
    return { data: response.data, status: response.status };
  } catch (error) {
    const { response } = error;
    return { data: response?.data, status: response?.status };
  }
};
