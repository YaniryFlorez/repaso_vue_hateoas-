import axios from "axios";
const Base_url = "http://localhost:8081/profesor/api/v1.0/profesores/dto";

const todosDto = async() =>{
    const resp = await axios.get(Base_url);
    return resp.data;
}

const buscarIdDto = async(id) =>{
    const resp = await axios.get(`${Base_url}/${id}`);
    return resp.data;
}

export const todosDtoFachada = async() =>{
    return await todosDto();
}

export const buscarIdDtoFachada = async(id) =>{
    return await buscarIdDto(id);
}