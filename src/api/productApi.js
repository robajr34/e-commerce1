import axios from 'axios'
export async function fetchData() {
    const res = await axios.get('https://dummyjson.com/products')
    return res
}
