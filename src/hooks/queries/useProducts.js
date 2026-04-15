import { fetchData } from "../../api/productApi";
import {useQuery} from '@tanstack/react-query'
export function useProducts(){
    return useQuery({
        queryKey: ['todos'],
        queryFn: fetchData,
        retry: 2,
        staleTime: 1000*60*10
    })
}