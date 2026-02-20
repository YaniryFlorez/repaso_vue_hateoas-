import axios from 'axios';
const Base_url='http://localhost:8081/profesor/api/v1.0/profesores';

const guardarProfesor = async(body) =>{
     const resp = await axios.post(Base_url, body);
     return resp.data;
}

const listaProfesores = async() =>{
    const resp = await axios.get(Base_url);
    return resp.data;
}

const buscarId =async(id)=>{
    const resp = await axios.get(`${Base_url}/${id}`);
    return resp.data;
}
const buscarCedula =async(cedula) =>{
    const resp = await axios.get(`${Base_url}/${cedula}`);
    return resp.data;
}

const actualizar= async(id, body) =>{
    const resp = await axios.put(`${Base_url}/${id}`, body);
    return resp.data;
}

const eliminar = async(id) =>{
    const resp = await axios.delete(`${Base_url}/${id}`);
    return resp.data;
}

export const guardarFachada = async(body) =>{
    return await guardarProfesor(body);
}
export const listaFachada = async() =>{
    return await listaProfesores();
}
export const buscarIdFachada = async(id) =>{
    return await buscarId(id);
}
export const buscarCedulaFachada = async(cedula) =>{
    return await buscarCedula(cedula);
}
export const actualizarFachada = async(id, body) =>{
    return await actualizar(id, body);
}
export const eliminarFachada = async(id) =>{
    return await eliminar(id);
}