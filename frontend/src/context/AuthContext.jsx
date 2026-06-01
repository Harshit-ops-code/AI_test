import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for stored user
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        // Mock login - in a real app, this would hit the backend
        setLoading(true);

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 800));

        if (email && password) {
            const mockUser = {
                id: 'u-' + Math.random().toString(36).substr(2, 9),
                email,
                name: email.split('@')[0],
                avatar: `https://ui-avatars.com/api/?name=${email.split('@')[0]}&background=random`
            };

            localStorage.setItem('user', JSON.stringify(mockUser));
            localStorage.setItem('token', 'mock-jwt-token');
            setUser(mockUser);
            setLoading(false);
            return { success: true };
        }

        setLoading(false);
        return { success: false, error: 'Invalid credentials' };
    };

    const signup = async (name, email) => {
        setLoading(true);
        await new Promise(resolve => setTimeout(resolve, 800));

        const mockUser = {
            id: 'u-' + Math.random().toString(36).substr(2, 9),
            email,
            name: name || email.split('@')[0],
            avatar: `https://ui-avatars.com/api/?name=${name || email.split('@')[0]}&background=random`
        };

        localStorage.setItem('user', JSON.stringify(mockUser));
        localStorage.setItem('token', 'mock-jwt-token');
        setUser(mockUser);
        setLoading(false);
        return { success: true };
    };

    const logout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
