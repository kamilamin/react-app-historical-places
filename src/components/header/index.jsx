import React from 'react'
import { Search, Filter, UserCircle, Landmark } from 'lucide-react'

function Header() {
    return (
        <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo and Title */}
                    <div className="flex items-center space-x-3">
                        <div className="bg-blue-500 p-2 rounded-lg">
                            <Landmark className="text-white text-xl w-6 h-6" />
                        </div>
                        <h1 className="text-xl font-bold text-gray-900 hidden sm:block">HistoryExplorer</h1>
                    </div>

                    {/* Search Bar */}
                    <div className="flex-1 max-w-lg mx-4">
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="text-gray-400 w-5 h-5" />
                            </div>
                            <input
                                type="text"
                                placeholder="Search historical places..."
                                // value={searchQuery}
                                // onChange={(e) => onSearchChange(e.target.value)}
                                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary bg-white text-sm"
                                data-testid="input-search"
                            />
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center space-x-2">
                        <button
                            className="p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
                            data-testid="button-filter"
                        >
                            <Filter className="w-5 h-5" />
                        </button>
                        <button
                            className="p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
                            data-testid="button-profile"
                        >
                            <UserCircle className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header