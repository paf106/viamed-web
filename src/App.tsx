import {UserDetailModal} from "./components/UserDetailModal.tsx";
import type {User} from "./types.ts";
import {useFetch} from "./hooks/useFetch.ts";
import {useState} from "react";
import {Loader} from "./components/Loader.tsx";
import {UserList} from "./components/UserList.tsx";

function App() {

    const [selectedUserId, setSelectedUserId] = useState<number | null>(null)
    const {data: users, loading, error} = useFetch<User[]>('http://localhost:3000/usuarios')


    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <Loader/>
        </div>
    )

    if (error) return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 text-red-600 font-bold">
            Error cargando usuarios: {error}
        </div>
    )

    return (
        <div className="h-screen w-screen bg-gray-100 font-sans flex flex-col items-center justify-center p-4">


            <h1 className="text-4xl font-bold mb-3">Usuarios</h1>
            <UserList users={users} onUserSelected={(id) => setSelectedUserId(id)}/>


            {selectedUserId !== null && (
                <UserDetailModal
                    userId={selectedUserId}
                    onClose={() => setSelectedUserId(null)}
                />
            )}
        </div>
    )
}

export default App
