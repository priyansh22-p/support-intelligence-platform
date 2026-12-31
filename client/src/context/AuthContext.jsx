
import {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";

import API from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);

    const [token, setToken] = useState(
        localStorage.getItem("token")
    );

    const [loading, setLoading] = useState(true);

    // Restore authenticated user
    useEffect(() => {

        let active = true;

        const fetchUser = async () => {

            if (!token) {
                setUser(null);
                setLoading(false);
                return;
            }

            localStorage.setItem("token", token);

            try {

                const response = await API.get(
                    "/users/profile"
                );

                if (active) {
                    setUser(response.data.user);
                }

            } catch (error) {

                if (!active) return;

                console.error("Failed to fetch profile:", error);

                setUser(null);

                if (
                    error.response?.status === 401 ||
                    error.response?.status === 403
                ) {
                    localStorage.removeItem("token");
                    setToken(null);
                }

            } finally {

                if (active) {
                    setLoading(false);
                }
            }
        };

        fetchUser();

        return () => {
            active = false;
        };

    }, [token]);


    // Login
    const login = (userData, authToken) => {

        localStorage.setItem("token", authToken);

        setUser(userData);
        setToken(authToken);
        setLoading(false);
    };


    // Logout
    const logout = () => {

        localStorage.removeItem("token");

        setUser(null);
        setToken(null);
        setLoading(false);
    };


    // Role helpers
    const isAdmin = user?.role === "admin";
    const isAgent = user?.role === "agent";
    const isUser = user?.role === "user";


    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                login,
                logout,
                isAdmin,
                isAgent,
                isUser
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
