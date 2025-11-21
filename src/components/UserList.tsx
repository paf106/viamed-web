import type {User} from "../types.ts";


interface UserListProps {
    users: User[] | null
    onUserSelected: (id: number) => void
}

export function UserList({users, onUserSelected}: UserListProps) {


    if (!users || users.length === 0) {
        return (
            <div className="max-w-md rounded-lg bg-white p-8 text-center shadow-md">
                <p className="text-gray-500">No se encontraron usuarios.</p>
            </div>
        );
    }

    return (
        <div className="w-full max-w-md rounded-lg bg-white shadow-md overflow-hidden">
            <ul className="divide-y divide-gray-200">
                {users.map((user) => (
                    <li
                        key={user.id}
                        onClick={() => onUserSelected(user.id)}
                        className="cursor-pointer p-4 hover:bg-blue-50 transition-colors duration-200 flex justify-between items-center group">
                        <div className="flex items-center gap-3">
                            <div
                                className="size-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600 group-hover:bg-blue-200 group-hover:text-blue-700 transition-colors">
                                {user.name.charAt(0)}
                            </div>
                            <span
                                className="font-medium text-gray-700 group-hover:text-blue-600 transition-colors">{user.name}
                            </span>
                        </div>

                        <span
                            className="text-gray-400 text-sm group-hover:translate-x-1 transition-transform">Ver →
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
}