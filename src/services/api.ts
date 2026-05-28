import {User} from '../types/User'

const BASE_URL = "https://6a1775451878294b597b65d0.mockapi.io"

export async function fetchUsers():Promise<User[]> {
    const response = await fetch(`${BASE_URL}/dados`);
    if(!response.ok) {throw new Error ('Erro ao buscar usuários');}
    const data: User[] = await response.json();
    return data;

}