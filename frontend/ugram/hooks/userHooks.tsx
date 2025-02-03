import { useEffect, useState} from 'react';
import axios from 'axios';

export const callUserApi = (userId: string) => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchUser = async () => {
        setIsLoading(true);

        axios.get(import.meta.env.BASE_URL + import.meta.env.USERS, {
            params: {
                ID: userId
            }
        })
        .then((response) => {
            setUser(response.data);
            setIsLoading(false);
        })
        .catch((error) => {
            setError(error.message);
            setIsLoading(false)
        })

        setIsLoading(false);
    }

    useEffect(() => {
        fetchUser();
    }, []);

    return { user, isLoading, error};
}
