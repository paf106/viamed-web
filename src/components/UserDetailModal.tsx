import type {User} from "../types.ts";
import {useFetch} from "../hooks/useFetch.ts";
import {Loader} from "./Loader.tsx";


interface UserModalProps {
    userId: number
    onClose: () => void
}

export function UserDetailModal({userId, onClose}: UserModalProps) {
    const {data: user, loading, error} = useFetch<User>(`http://localhost:3000/usuarios/${userId}`);
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={onClose}>
            <div
                className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl"
                onClick={(e) => e.stopPropagation()}>
                <div className="mb-4 pb-2 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-gray-900">Detalles</h2>
                    <button onClick={onClose}
                            className="text-gray-400 hover:text-gray-700 text-2xl cursor-pointer transition-colors">
                        ✕
                    </button>
                </div>

                {loading && <Loader/>}

                {error && (
                    <div className="text-center py-8 text-red-500">
                        <p>Error: No se pudo cargar el usuario.</p>
                    </div>
                )}

                {user && !loading && (
                    <div className="space-y-3 text-gray-600 animate-in fade-in duration-300">
                        <div className="flex items-center gap-3 mb-6">
                            <div
                                className="size-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                                {user.name.charAt(0)}
                            </div>
                            <div>
                                <p className="font-bold text-gray-900">{user.name}</p>
                                <p className="text-sm text-gray-500">ID: {user.id}</p>
                            </div>
                        </div>

                        <p className="flex items-center gap-2">
                            <span className="font-semibold text-gray-800">
                                <img src={"/mail.svg"} alt="Email"/>
                            </span> {user.email}
                        </p>


                        <p className="flex items-center gap-2">
                            <span className="font-semibold text-gray-800 flex items-center gap-1">
                                <img src={"/calendar.svg"} alt="Calendario"/>
                            </span>
                            {user.age} años
                        </p>
                    </div>
                )}
            </div>
        </div>
    )
}